import type { StaticImageData } from "next/image";
import type { Category } from "@/content/en";
import type { Localized } from "@/lib/i18n";
import rooftopLouvredRoom from "@/assets/projects/rooftop-louvred-room.jpg";
import kitchenWindow from "@/assets/projects/kitchen-window.jpg";
import kitchenTerraceDoors from "@/assets/projects/kitchen-terrace-doors.jpg";
import litTerracePergola from "@/assets/projects/lit-terrace-pergola.jpg";
import sunsetBalconyGlazing from "@/assets/projects/sunset-balcony-glazing.jpg";
import archedWindow from "@/assets/projects/arched-window.jpg";
import frostedGlassDoor from "@/assets/projects/frosted-glass-door.jpg";
import greenDoubleDoors from "@/assets/projects/green-double-doors.jpg";
import cornerBalcony from "@/assets/projects/corner-balcony.jpg";
import loadedVan from "@/assets/projects/loaded-van.jpg";
import slidingDoorOpen from "@/assets/projects/sliding-door-open.jpg";
import darkTerracePergola from "@/assets/projects/dark-terrace-pergola.jpg";
import cornerShower from "@/assets/projects/corner-shower.jpg";
import outdoorKitchenCanopy from "@/assets/projects/outdoor-kitchen-canopy.jpg";
import blackGlazedRoom from "@/assets/projects/black-glazed-room.jpg";
import highRiseLift from "@/assets/projects/high-rise-lift.jpg";
import rooftopRoom from "@/assets/projects/rooftop-room.jpg";
import highRiseCrane from "@/assets/projects/high-rise-crane.jpg";
import whiteRooftopEnclosure from "@/assets/projects/white-rooftop-enclosure.jpg";
import frostedTwinWindow from "@/assets/projects/frosted-twin-window.jpg";
import slidingDoorClosed from "@/assets/projects/sliding-door-closed.jpg";
import rooftopRoomStreet from "@/assets/projects/rooftop-room-street.jpg";

/**
 * The portfolio, in display order.
 *
 * To add a project: put the photo in assets/projects, import it above and add an
 * entry here. Landscape and portrait photos both work, and the grid arranges
 * itself around their proportions. A category without projects gets no filter.
 */
export type Project = {
  id: string;
  category: Exclude<Category, "all">;
  /** Also read out by screen readers, so describe what the photo shows. */
  title: Localized;
  image: StaticImageData;
};

export const projects: Project[] = [
  {
    id: "rooftop-louvred-room",
    category: "pergolas",
    title: {
      en: "Louvred roof over a glazed rooftop room",
      ar: "سقف بشرائح فوق غرفة سطح مزجّجة",
      he: "גג רפפות מעל חדר גג מזוגג",
    },
    image: rooftopLouvredRoom,
  },
  {
    id: "kitchen-window",
    category: "windows",
    title: {
      en: "Black-framed kitchen window",
      ar: "نافذة مطبخ بإطار أسود",
      he: "חלון מטבח במסגרת שחורה",
    },
    image: kitchenWindow,
  },
  {
    id: "kitchen-terrace-doors",
    category: "doors",
    title: {
      en: "Glazed kitchen doors to the terrace",
      ar: "أبواب زجاجية من المطبخ إلى التراس",
      he: "דלתות זכוכית מהמטבח למרפסת",
    },
    image: kitchenTerraceDoors,
  },
  {
    id: "lit-terrace-pergola",
    category: "pergolas",
    title: {
      en: "Terrace pergola with built-in lighting",
      ar: "مظلة تراس بإضاءة مدمجة",
      he: "פרגולה למרפסת עם תאורה משולבת",
    },
    image: litTerracePergola,
  },
  {
    id: "sunset-balcony-glazing",
    category: "glass",
    title: {
      en: "Balcony glazing at sunset",
      ar: "تزجيج شرفة عند الغروب",
      he: "זיגוג מרפסת בשקיעה",
    },
    image: sunsetBalconyGlazing,
  },
  {
    id: "arched-window",
    category: "windows",
    title: {
      en: "Arched window with patterned glass, stone house",
      ar: "نافذة مقوّسة بزجاج مزخرف، منزل حجري",
      he: "חלון מקושת עם זכוכית מעוטרת, בית אבן",
    },
    image: archedWindow,
  },
  {
    id: "frosted-glass-door",
    category: "doors",
    title: {
      en: "Black door with frosted glass",
      ar: "باب أسود بزجاج غير شفاف",
      he: "דלת שחורה עם זכוכית חלבית",
    },
    image: frostedGlassDoor,
  },
  {
    id: "green-double-doors",
    category: "doors",
    title: {
      en: "Green double doors with glazed side panels",
      ar: "باب مزدوج أخضر بألواح جانبية زجاجية",
      he: "דלת כפולה ירוקה עם אגפים מזוגגים",
    },
    image: greenDoubleDoors,
  },
  {
    id: "corner-balcony",
    category: "glass",
    title: {
      en: "Glazed corner balcony",
      ar: "شرفة زاوية مزجّجة",
      he: "מרפסת פינתית מזוגגת",
    },
    image: cornerBalcony,
  },
  {
    id: "loaded-van",
    category: "windows",
    title: {
      en: "M-Aluminium van loaded with frames",
      ar: "شاحنة M-Aluminium محمّلة بالإطارات",
      he: "רכב M-Aluminium עמוס במסגרות",
    },
    image: loadedVan,
  },
  {
    id: "sliding-door-open",
    category: "doors",
    title: {
      en: "Sliding door with frosted panels, open",
      ar: "باب منزلق بألواح غير شفافة، مفتوح",
      he: "דלת הזזה עם לוחות חלביים, פתוחה",
    },
    image: slidingDoorOpen,
  },
  {
    id: "dark-terrace-pergola",
    category: "pergolas",
    title: {
      en: "Dark terrace pergola and sliding doors",
      ar: "مظلة تراس داكنة وأبواب منزلقة",
      he: "פרגולה כהה למרפסת ודלתות הזזה",
    },
    image: darkTerracePergola,
  },
  {
    id: "corner-shower",
    category: "glass",
    title: {
      en: "Corner shower enclosure",
      ar: "كابينة دش زاوية",
      he: "מקלחון פינתי",
    },
    image: cornerShower,
  },
  {
    id: "outdoor-kitchen-canopy",
    category: "pergolas",
    title: {
      en: "Canopy and slatted screen, outdoor kitchen",
      ar: "مظلة وحاجز بشرائح، مطبخ خارجي",
      he: "גגון ומחיצת רפפות, מטבח חוץ",
    },
    image: outdoorKitchenCanopy,
  },
  {
    id: "black-glazed-room",
    category: "glass",
    title: {
      en: "Black-framed glazed room",
      ar: "غرفة مزجّجة بإطار أسود",
      he: "חדר מזוגג במסגרת שחורה",
    },
    image: blackGlazedRoom,
  },
  {
    id: "high-rise-lift",
    category: "windows",
    title: {
      en: "Lift reaching a high-rise balcony",
      ar: "رافعة تصل إلى شرفة في برج سكني",
      he: "מנוף מגיע למרפסת בבניין גבוה",
    },
    image: highRiseLift,
  },
  {
    id: "rooftop-room",
    category: "windows",
    title: {
      en: "Rooftop room with sliding windows",
      ar: "غرفة سطح بنوافذ منزلقة",
      he: "חדר גג עם חלונות הזזה",
    },
    image: rooftopRoom,
  },
  {
    id: "high-rise-crane",
    category: "windows",
    title: {
      en: "Crane and window frame at a high-rise",
      ar: "رافعة وإطار نافذة أمام برج سكني",
      he: "מנוף ומסגרת חלון ליד בניין גבוה",
    },
    image: highRiseCrane,
  },
  {
    id: "white-rooftop-enclosure",
    category: "glass",
    title: {
      en: "White-framed rooftop enclosure",
      ar: "تراس سطح مغلق بإطار أبيض",
      he: "סגירת גג במסגרת לבנה",
    },
    image: whiteRooftopEnclosure,
  },
  {
    id: "frosted-twin-window",
    category: "windows",
    title: {
      en: "Frosted twin window under a slatted roof",
      ar: "نافذة مزدوجة بزجاج غير شفاف تحت سقف بشرائح",
      he: "חלון כפול חלבי מתחת לגג רפפות",
    },
    image: frostedTwinWindow,
  },
  {
    id: "sliding-door-closed",
    category: "doors",
    title: {
      en: "Sliding door with frosted panels, closed",
      ar: "باب منزلق بألواح غير شفافة، مغلق",
      he: "דלת הזזה עם לוחות חלביים, סגורה",
    },
    image: slidingDoorClosed,
  },
  {
    id: "rooftop-room-street",
    category: "windows",
    title: {
      en: "Rooftop room seen from the street",
      ar: "غرفة سطح كما تظهر من الشارع",
      he: "חדר גג במבט מהרחוב",
    },
    image: rooftopRoomStreet,
  },
];
