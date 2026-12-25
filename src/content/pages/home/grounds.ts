import type { L } from "@/content/schema";
import { withSpine } from "@/content/website-texts";

/**
 * Homepage chapter 05, "Around the resort": the wording around four tiles.
 *
 * The tiles themselves are four entries in src/content/experiences.ts (since 22 Nov 2026 stargazing,
 * which the resort named itself, takes the kitchen garden's place; that garden stays on Experiences and
 * Dining): their names,
 * photographs and facts are read from there. What is here is the frame around them, and for each tile
 * the ONE sentence the tile prints.
 *
 * Each `excerpts` string began as a sentence of the entry's description in experiences.ts. Both can be
 * changed in SPINE (cms/README.md), so they no longer have to match; the one about the night sky is
 * locked there. When you change one by hand, read the other: they must not contradict each other.
 *
 * Truth notes:
 * - Stargazing is the one activity named (the resort's own message, S-40). No timetable or charge is named.
 * - The pool is always "shared" and is never placed beside the rooms: the sentence chosen for it is the
 *   glossary's own ("set apart from the rooms").
 * - "By arrangement" is printed on a tile only when experiences.ts publishes `bookingRequired: true` for
 *   it. Today no entry does, so the line is not on the page.
 * - No middle dots and no dashes in any string.
 */

export const TILE_IDS = ["gardens-and-pond", "private-rooftop", "shared-pool", "stargazing"] as const;
export type TileId = (typeof TILE_IDS)[number];

/**
 * Tiles that show a drawn night sky (components/motion NightSky) instead of their photograph. The
 * resort's photographs hold no real starry sky (01_11, the lane at dusk with a few stars, is the closest),
 * so stargazing is drawn, plainly as an illustration, until the owner sends night photographs of their
 * own (asked 22 Nov 2026). Remove the id from this list when a real photograph is in the manifest.
 */
// Empty since the resort's own Milky Way photographs were found (Instagram, 8 Sep 2026; IG_02 in the manifest).
export const DRAWN_TILES: readonly TileId[] = [];

export interface GroundsCopy {
  /** Rail kicker: glossary home.sections.time.label. */
  kicker: string;
  /** Rail title. */
  title: string;
  /** Rail intro. */
  intro: string;
  /** One sentence per tile, quoted from the entry's description. */
  excerpts: Record<TileId, string>;
  /** Glossary phrases.byArrangementAsk, rewritten without its dash. */
  byArrangement: string;
  /** Glossary phrases.activitiesAsk: the one pointer this chapter gives. */
  ask: string;
}

export const copy = /* @__PURE__ */ withSpine("home.grounds", {
  en: {
    kicker: "Time around the resort",
    title: "Grounds",
    intro: "Unhurried hours in the grounds: a garden to walk, water to sit beside and a dark sky for the stars.",
    excerpts: {
      "gardens-and-pond": "Clipped hedges, lawns and mature trees run between the clay-coloured buildings, and there is a pond on the grounds.",
      "private-rooftop": "It is the room’s own piece of open sky, for a first coffee or the last light of the day.",
      "shared-pool": "The resort has a shared outdoor pool, set apart from the rooms.",
      stargazing: "Phukumhom is a dark sky protection area, and there is stargazing at the resort all year round.",
    },
    byArrangement: "By arrangement. Ask the team.",
    ask: "Ask the team what is running for your dates.",
  },
  th: {
    kicker: "ใช้เวลาในรีสอร์ท",
    title: "รอบรีสอร์ท",
    intro: "เดินเล่นในสวน นั่งริมน้ำ ดูดาวใต้ท้องฟ้ามืด ใช้เวลาในรีสอร์ทได้โดยไม่ต้องรีบ",
    excerpts: {
      "gardens-and-pond": "แนวพุ่มไม้ตัดแต่ง สนามหญ้า และต้นไม้ใหญ่แทรกอยู่ระหว่างอาคารสีดินเผา ในบริเวณรีสอร์ทมีสระน้ำด้วย",
      "private-rooftop": "ดาดฟ้าเป็นพื้นที่กลางแจ้งของห้องเอง จะนั่งจิบกาแฟยามเช้าหรือรอดูแสงสุดท้ายของวันก็ได้",
      "shared-pool": "รีสอร์ทมีสระว่ายน้ำกลางแจ้งส่วนกลาง อยู่แยกจากห้องพัก",
      stargazing: "ภูคำหอมเป็นเขตอนุรักษ์ท้องฟ้ามืด และมีกิจกรรมดูดาวตลอดทั้งปี",
    },
    byArrangement: "ต้องนัดล่วงหน้า สอบถามทีมงานได้",
    ask: "สอบถามทีมงานได้ว่าช่วงที่เข้าพักมีอะไรเปิดให้บริการบ้าง",
  },
} satisfies L<GroundsCopy>);
