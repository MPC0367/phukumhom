import { reportablePageUrl, type CleanEvent } from "@/lib/analytics";

/**
 * The Google Analytics 4 transport. Browser-only functions, called from <AnalyticsRoot> effects.
 *
 * Nothing in this file runs until the visitor has accepted measurement: `startGtag()` is what first
 * creates `window.dataLayer` and adds the gtag.js <script>. Before that there is no request to
 * Google, no cookie and no global.
 *
 * Settings chosen here and why:
 *   - advertising storage, ad user data and ad personalisation are always "denied" — this site
 *     measures visits, it does not advertise;
 *   - Google signals and ad-personalisation signals are switched off;
 *   - page views carry a cleaned address (path plus campaign parameters only), and that address is set for
 *     every later event as well. Google's tag sends the first view itself and ignores send_page_view: false
 *     (found in testing, 25 December 2026: every arrival was counted twice), so only later pages are sent
 *     by hand;
 *   - the address, the referring site and the cookies' life are given with `set`, before `config`: given
 *     in the config call alone, Google's tag sends the browser's whole address and keeps its cookies for
 *     two years (found on O2's own site, November 2026);
 *   - the two cookies end 180 days after the last visit, as the privacy page says.
 */

type GtagArgs = [command: string, ...rest: unknown[]];

/** The globals gtag.js reads: its queue, its entry point, and the documented per-stream opt-out flag. */
type GtagGlobals = {
  dataLayer?: unknown[];
  gtag?: (...args: GtagArgs) => void;
} & Record<`ga-disable-${string}`, boolean | undefined>;

const SCRIPT_ID = "pkh-gtag";
const SCRIPT_SRC = "https://www.googletagmanager.com/gtag/js";

/** The life of Google's two cookies, in seconds. The privacy page prints it as 180 days. */
const COOKIE_SECONDS = 180 * 86_400;

let started = false;
/** The page the visitor came from inside this site; empty on arrival. */
let previousPage = "";
/** True from loading the tag until its own first page view has been accounted for. */
let tagSendsThisView = false;

function globals(): GtagGlobals {
  return window as unknown as GtagGlobals;
}

function gtag(...args: GtagArgs): void {
  globals().gtag?.(...args);
}

/** The site a visitor came from, never the page or its query. A page of this site is told without its query. */
function reportableReferrer(): string {
  if (previousPage) return previousPage;
  try {
    const from = new URL(document.referrer);
    if (from.origin === window.location.origin) return `${from.origin}${from.pathname}`;
    return /^https?:$/.test(from.protocol) ? `${from.origin}/` : "";
  } catch {
    return "";
  }
}

/**
 * "Google Analytics stops at once" has to be true. Google's tag holds what it has seen for about five
 * seconds before sending it, so something seen just before Reject still left after it (found in testing,
 * 25 December 2026). While the opt-out flag is set, those last sends are dropped. Only requests to Google
 * Analytics' own collection address are looked at; everything else the page sends is untouched.
 */
function dropSendsAfterStop(measurementId: string): void {
  const dropped = (target: unknown): boolean =>
    globals()[`ga-disable-${measurementId}`] === true &&
    /\/g\/collect\b/.test(target instanceof Request ? target.url : String(target));
  const beacon = navigator.sendBeacon?.bind(navigator);
  if (beacon) navigator.sendBeacon = (url, data) => (dropped(url) ? true : beacon(url, data));
  const send = window.fetch.bind(window);
  window.fetch = (input, init) => (dropped(input) ? Promise.resolve(new Response(null, { status: 204 })) : send(input, init));
}

/** Creates the queue, declares consent and loads gtag.js. Safe to call again: it only re-enables. */
export function startGtag(measurementId: string): void {
  const g = globals();
  g[`ga-disable-${measurementId}`] = false;
  if (started) {
    gtag("consent", "update", { analytics_storage: "granted" });
    return;
  }
  started = true;
  tagSendsThisView = true;
  dropSendsAfterStop(measurementId);

  const queue: unknown[] = (g.dataLayer = g.dataLayer ?? []);
  // gtag.js only understands the `arguments` object itself on the queue, not an array copy of it.
  g.gtag = function gtagQueue() {
    // eslint-disable-next-line prefer-rest-params
    queue.push(arguments);
  };

  gtag("consent", "default", {
    ad_storage: "denied",
    ad_user_data: "denied",
    ad_personalization: "denied",
    analytics_storage: "granted",
  });
  const page = { page_location: reportablePageUrl(window.location), page_referrer: reportableReferrer() };
  const cookies = { cookie_domain: "none", cookie_expires: COOKIE_SECONDS, cookie_flags: "SameSite=Lax;Secure" };
  gtag("set", "ads_data_redaction", true);
  gtag("set", cookies);
  gtag("set", page);
  gtag("js", new Date());
  gtag("config", measurementId, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
    ...cookies,
    ...page,
  });

  if (!document.getElementById(SCRIPT_ID)) {
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.async = true;
    script.src = `${SCRIPT_SRC}?id=${encodeURIComponent(measurementId)}`;
    document.head.appendChild(script);
  }
}

/** Expires the analytics cookies (_ga, _ga_<stream>, _gid, _gat…) on this host and its parent domains. */
function clearAnalyticsCookies(): void {
  const names = document.cookie
    .split(";")
    .map((pair) => pair.split("=")[0]?.trim() ?? "")
    .filter((name) => /^_(ga|gid|gat)(_|$)/.test(name));
  if (names.length === 0) return;
  const labels = window.location.hostname.split(".");
  const domains = [""];
  for (let i = 0; i < labels.length - 1; i += 1) domains.push(`.${labels.slice(i).join(".")}`);
  for (const name of names) {
    for (const domain of domains) {
      document.cookie = `${name}=; Max-Age=0; Path=/${domain ? `; Domain=${domain}` : ""}; SameSite=Lax`;
    }
  }
}

/**
 * Stops measurement: used when the visitor rejects, withdraws an earlier acceptance, or has made no
 * choice. Sets the opt-out flag Google documents for a measurement id, withdraws storage consent if
 * the tag was loaded on this page, and removes analytics cookies left by an earlier acceptance.
 */
export function stopGtag(measurementId: string): void {
  globals()[`ga-disable-${measurementId}`] = true;
  if (started) gtag("consent", "update", { analytics_storage: "denied" });
  clearAnalyticsCookies();
}

/** The destination handed to `connectAnalytics()`: one allow-listed event, as built by `sanitizeEvent`. */
export function sendToGtag(event: CleanEvent): void {
  gtag("event", event.name, event.params);
}

/**
 * A page view with the cleaned address. Also pins that address for the events that follow on this page.
 * The view on arrival is the tag's own (see startGtag), so that one is noted here and not sent again.
 */
export function sendPageView(): void {
  const page = { page_location: reportablePageUrl(window.location), page_referrer: reportableReferrer() };
  gtag("set", page);
  if (!tagSendsThisView) gtag("event", "page_view", page);
  tagSendsThisView = false;
  previousPage = page.page_location;
}
