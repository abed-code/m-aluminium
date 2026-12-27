import type { StaticImageData } from "next/image";
import type { Category } from "@/content/en";
import type { Localized } from "@/lib/i18n";
import slidingWallDining from "@/assets/projects/sliding-wall-dining.jpg";
import facadeWindows from "@/assets/projects/facade-windows.jpg";
import louvredPergolaGarden from "@/assets/projects/louvred-pergola-garden.jpg";
import glassBalcony from "@/assets/projects/glass-balcony.jpg";
import darkEntrance from "@/assets/projects/dark-entrance.jpg";
import poolHallGlazing from "@/assets/projects/pool-hall-glazing.jpg";
import slotWindowsDusk from "@/assets/projects/slot-windows-dusk.jpg";
import stoneHouseDoor from "@/assets/projects/stone-house-door.jpg";
import whitePergolaTerrace from "@/assets/projects/white-pergola-terrace.jpg";
import poolsideGlazing from "@/assets/projects/poolside-glazing.jpg";
import villaBalcony from "@/assets/projects/villa-balcony.jpg";
import openingWindows from "@/assets/projects/opening-windows.jpg";
import canopyEntrance from "@/assets/projects/canopy-entrance.jpg";
import stairRailing from "@/assets/projects/stair-railing.jpg";
import pergolaPost from "@/assets/projects/pergola-post.jpg";
import fullHeightGlazing from "@/assets/projects/full-height-glazing.jpg";

/**
 * The portfolio, in display order.
 *
 * To add a project: put the photo in assets/projects, import it above and add an
 * entry here. For a video, also put an MP4 in public/videos and set `video`; the
 * photo becomes its thumbnail. Landscape and portrait photos both work, and the
 * grid arranges itself around their proportions.
 *
 * PLACEHOLDERS: these are stock photos, not M-Aluminium projects.
 */
export type Project = {
  id: string;
  category: Exclude<Category, "all">;
  title: Localized;
  alt: string;
  image: StaticImageData;
  video?: string;
};

export const projects: Project[] = [
  {
    id: "sliding-wall-dining",
    category: "glass",
    title: {
      en: "Sliding glass wall, dining room",
      ar: "جدار زجاجي منزلق، غرفة طعام",
      he: "קיר זכוכית הזזה, פינת אוכל",
    },
    alt: "Dining room opening through tall black-framed sliding glass panels",
    image: slidingWallDining,
  },
  {
    id: "facade-windows",
    category: "windows",
    title: {
      en: "Dark-framed facade windows",
      ar: "نوافذ واجهة بإطار داكن",
      he: "חלונות חזית במסגרת כהה",
    },
    alt: "Facade of dark-framed windows reflecting clouds",
    image: facadeWindows,
  },
  {
    id: "louvred-pergola-garden",
    category: "pergolas",
    title: {
      en: "Louvred garden pergola",
      ar: "مظلة حديقة بشرائح",
      he: "פרגולת רפפות בגינה",
    },
    alt: "Freestanding charcoal louvred pergola over garden seating",
    image: louvredPergolaGarden,
  },
  {
    id: "glass-balcony",
    category: "railings",
    title: {
      en: "Glass balcony railing",
      ar: "درابزين شرفة زجاجي",
      he: "מעקה זכוכית למרפסת",
    },
    alt: "White balcony with a frameless glass railing against a blue sky",
    image: glassBalcony,
  },
  {
    id: "dark-entrance",
    category: "doors",
    title: {
      en: "Dark-clad entrance",
      ar: "مدخل بكسوة داكنة",
      he: "כניסה בחיפוי כהה",
    },
    alt: "House entrance with dark metal cladding above stone steps",
    image: darkEntrance,
  },
  {
    id: "pool-hall-glazing",
    category: "glass",
    title: {
      en: "Full-height pool hall glazing",
      ar: "زجاج كامل الارتفاع لقاعة مسبح",
      he: "זיגוג בגובה מלא באולם בריכה",
    },
    alt: "Indoor pool facing a full-height wall of framed glass",
    image: poolHallGlazing,
    video: "/videos/pool-hall-glazing.mp4",
  },
  {
    id: "slot-windows-dusk",
    category: "windows",
    title: {
      en: "Vertical windows at dusk",
      ar: "نوافذ عمودية عند الغسق",
      he: "חלונות אנכיים בשעת דמדומים",
    },
    alt: "Modern house at dusk with tall vertical windows lit from inside",
    image: slotWindowsDusk,
  },
  {
    id: "stone-house-door",
    category: "doors",
    title: {
      en: "Black door and windows, stone house",
      ar: "باب ونوافذ سوداء، منزل حجري",
      he: "דלת וחלונות שחורים, בית אבן",
    },
    alt: "Stone house with a black front door between black-framed windows",
    image: stoneHouseDoor,
  },
  {
    id: "white-pergola-terrace",
    category: "pergolas",
    title: {
      en: "White terrace pergola",
      ar: "مظلة تراس بيضاء",
      he: "פרגולה לבנה במרפסת",
    },
    alt: "White flat-roof pergola over a paved terrace at sunset",
    image: whitePergolaTerrace,
  },
  {
    id: "poolside-glazing",
    category: "glass",
    title: {
      en: "Poolside glazing",
      ar: "زجاج بجانب المسبح",
      he: "זיגוג לצד הבריכה",
    },
    alt: "Tall glazed facade and glass fencing beside a pool",
    image: poolsideGlazing,
  },
  {
    id: "villa-balcony",
    category: "railings",
    title: {
      en: "Glass railing, poolside villa",
      ar: "درابزين زجاجي، فيلا بمسبح",
      he: "מעקה זכוכית, וילה עם בריכה",
    },
    alt: "White villa with a glass-railed balcony above a pool",
    image: villaBalcony,
  },
  {
    id: "opening-windows",
    category: "windows",
    title: {
      en: "Opening window detail",
      ar: "تفصيل نافذة مفتوحة",
      he: "פרט חלון נפתח",
    },
    alt: "Close view of framed windows standing open in warm light",
    image: openingWindows,
  },
  {
    id: "canopy-entrance",
    category: "doors",
    title: {
      en: "Entrance under a metal canopy",
      ar: "مدخل تحت مظلة معدنية",
      he: "כניסה תחת גגון מתכת",
    },
    alt: "Modern house with a dark front door under a metal canopy",
    image: canopyEntrance,
  },
  {
    id: "stair-railing",
    category: "railings",
    title: {
      en: "Outdoor stair railing",
      ar: "درابزين درج خارجي",
      he: "מעקה למדרגות חוץ",
    },
    alt: "Outdoor wooden stairs with a glass and metal railing",
    image: stairRailing,
  },
  {
    id: "pergola-post",
    category: "pergolas",
    title: {
      en: "Pergola post and louvres",
      ar: "عمود المظلة وشرائحها",
      he: "עמוד ורפפות של פרגולה",
    },
    alt: "Corner post and louvred roof of a charcoal pergola",
    image: pergolaPost,
  },
  {
    id: "full-height-glazing",
    category: "glass",
    title: {
      en: "Full-height living room glazing",
      ar: "زجاج كامل الارتفاع لغرفة معيشة",
      he: "זיגוג בגובה מלא בסלון",
    },
    alt: "Room with full-height framed glass looking onto a pool",
    image: fullHeightGlazing,
  },
];
