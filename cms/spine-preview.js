/* What SPINE's preview needs to know about Phukumhom's website (cms/kit/preview-words.js). */
window.SPINE_SITE = {
  hide: '[class*="Intro-module"], [class*="ConsentBanner-module"]',
  rare: /\.count(\.one|One)$/,
  /* parts of the enquiry form that come with an answer */
  find: function (key) {
    var want = /^contact\.form\.(stayDetails|room|noPreference|guests)$/.test(key) ? 'stay' : /^contact\.form\.groupDetails$/.test(key) ? 'group' : null, pick = document.querySelector('#enquiry select[name="type"]');
    var by = /^contact\.form\.(phone|email)Field$/.exec(key), reply = by && document.querySelector('#enquiry input[value="' + by[1] + '"]');
    if (reply) { reply.click(); return true; }
    if (!want || !pick) return false;
    Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, 'value').set.call(pick, want);
    pick.dispatchEvent(new Event('change', { bubbles: true }));
    return true;
  },
  show: function (el) {
    var one = function (sel) { return document.querySelector(sel); }, click = function (b) { if (b) b.click(); };
    var panel = el.closest('dialog'), open = document.querySelectorAll('dialog[open]'), i;
    for (i = 0; i < open.length; i++) if (open[i] !== panel) click(open[i].querySelector('[class*="__close"], [class*="Lightbox-module"][class*="__round"]'));
    if (panel && !panel.open) click(one(panel.querySelector('#planner-title') ? '[data-open-planner]' : panel.closest('#site-header') ? '#site-header [class*="MobileMenu-module"][class*="__trigger"]' : '[data-open-compare]'));
    var fold = el.closest('details:not([open])'), room = el.closest('[data-panel][inert]'), list = el.closest('[class*="explorePanel"][hidden]');
    if (fold && !el.closest('summary')) fold.open = true;
    if (room) click(room.closest('[data-entry]').querySelector('[data-stage-trigger]'));
    if (list) click(list.parentElement.querySelector('button'));
  },
};
