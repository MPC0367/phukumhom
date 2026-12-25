import type { AssetId, L } from "@/content/schema";
import { withSpine } from "@/content/website-texts";

/**
 * The Stay page (brief section 9): the wording around the room facts.
 *
 * No fact is typed here. Room names, glosses, distinctions, outdoor and bathing facts, amenities and
 * notes come from src/content/rooms.ts; times come from src/content/site.ts through pub(); the
 * comparison's own words live in src/content/pages/home/stay.ts, which this page reuses.
 *
 * Glossary sentences used word for word: phrases.rooftopsAllRooms (the band), phrases.breakfast,
 * phrases.childrenOnBookingPage, phrases.occupancyOnBookingPage, phrases.bookingPartnerNotice,
 * phrases.bookingLanguageNote, phrases.accessConversation, phrases.roomChosenOnBookingPage.
 *
 * Rules kept (BUILD-CONTRACT sections 2, 3, 8 and 9): "three room types", never "three rooms"; no
 * room count, size, bed or occupancy figure; no price, saving or scarcity; the spa tub is a tub; third
 * person; no middle dots and no dashes.
 */

/** Legacy 04_20: a rooftop terrace with a parasol and a table, the hills beyond. Catalogued for hero use. */
export const STAY_HERO: AssetId = "rooftop-terrace-parasol-table-hill-view";
/** Legacy 01_12: the forecourt at blue hour, the buildings and their rooftop pergolas lit. */
export const STAY_BAND: AssetId = "topiary-forecourt-pergola-buildings-blue-hour";

export interface StayPageCopy {
  heroKicker: string;
  statement: string;
  /** The one italic word of the statement (English only). */
  accent: string;
  body: string[];
  glance: {
    types: string;
    /** Glossary phrases.rooftopsAllRooms. */
    rooftops: string;
    /** `{checkIn}` and `{checkOut}` are filled from site settings; the bullet is dropped if either is withheld. */
    times: string;
    chosen: string;
  };
  rooms: { kicker: string; title: string; intro: string };
  /** The line over the band. */
  band: string;
  compare: { kicker: string; title: string; intro: string };
  practical: {
    kicker: string;
    title: string;
    intro: string;
    checkIn: string;
    checkOut: string;
    listed: string;
    tilesLabel: string;
    notes: string[];
    ask: string;
  };
  closingSecondary: string;
}

export const copy = /* @__PURE__ */ withSpine("stay", {
  en: {
    heroKicker: "Rooms",
    statement: "Three kinds of room, each with a balcony and a rooftop of its own.",
    accent: "rooftop",
    body: [
      "What separates them is size and how you would like to bathe. Deluxe Balcony has a private bathroom, Deluxe Bathtub a bathtub, and Executive Pool Spa a circular spa tub on its rooftop.",
      "Rates depend on your dates. Choose them, and the booking page shows the rooms and rates.",
    ],
    glance: {
      types: "There are three room types: Deluxe Balcony, Deluxe Bathtub and Executive Pool Spa.",
      rooftops: "All three room types have a private rooftop; the rooftop spa tub belongs to Executive Pool Spa.",
      times: "Check-in is from {checkIn} and check-out is until {checkOut}.",
      chosen: "You choose the room on the booking page.",
    },
    rooms: {
      kicker: "The three room types",
      title: "Rooms",
      intro: "Choose a room type to see it. Each one has a page of its own, with more photographs.",
    },
    band: "All three room types have a private rooftop; the rooftop spa tub belongs to Executive Pool Spa.",
    compare: {
      kicker: "Side by side",
      title: "Compare",
      intro: "Find the room that suits your stay. Compare the size, the number of guests and the bathing features below.",
    },
    practical: {
      kicker: "Before you book",
      title: "Details",
      intro: "The few things worth knowing before choosing dates.",
      checkIn: "Check-in from",
      checkOut: "Check-out until",
      listed: "Your booking confirmation has the times for your stay.",
      tilesLabel: "Arrival and departure times",
      notes: [
        "Whether breakfast is included depends on the rate you choose; each rate on the booking page says so.",
        "Children are added on the booking page.",
        "The booking page shows how many guests each room takes for your dates.",
        "Booking is completed on the page of the resort’s booking partner. Your browser’s back button brings you back here.",
        "If steps, distances or getting around matter for your stay, contact the resort to talk it through privately before you book.",
      ],
      ask: "Ask about beds, occupancy and connecting rooms",
    },
    closingSecondary: "Contact the resort",
  },
  th: {
    heroKicker: "ห้องพัก",
    statement: "ห้องพักสามแบบ ทุกแบบมีระเบียง และดาดฟ้าส่วนตัว",
    accent: "",
    body: [
      "สิ่งที่ต่างกันคือขนาดห้องและเรื่องอาบน้ำแช่ตัว ห้อง Deluxe Balcony มีห้องน้ำในตัว ห้อง Deluxe Bathtub มีอ่างอาบน้ำ ส่วนห้อง Executive Pool Spa มีอ่างแช่ตัวทรงกลมบนดาดฟ้า",
      "ราคาห้องพักขึ้นอยู่กับวันที่เข้าพัก เลือกวันที่ แล้วหน้าจองจะแสดงห้องพักและราคา",
    ],
    glance: {
      types: "ห้องพักมีสามแบบ คือห้อง Deluxe Balcony ห้อง Deluxe Bathtub และห้อง Executive Pool Spa",
      rooftops: "ห้องพักทั้งสามแบบมีดาดฟ้าส่วนตัว ส่วนอ่างแช่ตัวบนดาดฟ้ามีเฉพาะห้อง Executive Pool Spa",
      times: "เช็กอินได้ตั้งแต่ {checkIn} น. และเช็กเอาต์ภายใน {checkOut} น.",
      chosen: "เลือกประเภทห้องพักได้ในหน้าจอง",
    },
    rooms: {
      kicker: "ห้องพักสามแบบ",
      title: "ห้องพัก",
      intro: "เลือกห้องพักที่สนใจเพื่อดูภาพ แต่ละแบบมีหน้าของตัวเอง พร้อมภาพเพิ่มเติม",
    },
    band: "ห้องพักทั้งสามแบบมีดาดฟ้าส่วนตัว ส่วนอ่างแช่ตัวบนดาดฟ้ามีเฉพาะห้อง Executive Pool Spa",
    compare: {
      kicker: "เทียบกันทีละข้อ",
      title: "เปรียบเทียบ",
      intro: "เลือกห้องที่เหมาะกับการเข้าพักของคุณ เทียบขนาดห้อง จำนวนผู้เข้าพัก และเรื่องอาบน้ำแช่ตัวได้ด้านล่าง",
    },
    practical: {
      kicker: "ก่อนจองห้องพัก",
      title: "ข้อควรทราบ",
      intro: "เรื่องที่ควรรู้ก่อนเลือกวันที่เข้าพัก",
      checkIn: "เช็กอินได้ตั้งแต่",
      checkOut: "เช็กเอาต์ภายใน",
      listed: "เวลาของการเข้าพักแต่ละครั้งระบุไว้ในใบยืนยันการจอง",
      tilesLabel: "เวลาเช็กอินและเช็กเอาต์",
      notes: [
        "อาหารเช้าจะรวมอยู่ในค่าห้องหรือไม่ ขึ้นอยู่กับราคาที่เลือก โดยหน้าจองระบุไว้ในแต่ละราคา",
        "เพิ่มจำนวนเด็กได้ในหน้าจอง",
        "หน้าจองจะแสดงจำนวนผู้เข้าพักของแต่ละห้องตามวันที่เลือก",
        "การจองจะทำต่อในหน้าจองของผู้ให้บริการระบบจองของรีสอร์ท กดย้อนกลับเมื่อต้องการกลับมาหน้านี้",
        "หากมีข้อจำกัดเรื่องขั้นบันได ระยะทางเดิน หรือการเคลื่อนไหว ติดต่อรีสอร์ทเพื่อพูดคุยเป็นการส่วนตัวก่อนจองได้",
      ],
      ask: "สอบถามเรื่องเตียง จำนวนผู้เข้าพัก และห้องที่เชื่อมถึงกัน",
    },
    closingSecondary: "ติดต่อรีสอร์ท",
  },
} satisfies L<StayPageCopy>);
