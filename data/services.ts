import type { StaticImageData } from "next/image";
import custom from "@/assets/projects/arched-window.jpg";
import doors from "@/assets/projects/frosted-glass-door.jpg";
import pergolas from "@/assets/projects/lit-terrace-pergola.jpg";
import railings from "@/assets/projects/sunset-balcony-glazing.jpg";
import windows from "@/assets/projects/kitchen-window.jpg";
import sliding from "@/assets/services/sliding.jpg";

export const serviceIds = [
  "windows",
  "doors",
  "sliding",
  "pergolas",
  "railings",
  "custom",
] as const;

export type ServiceId = (typeof serviceIds)[number];

// Titles and descriptions are in content/.
export const serviceImages: Record<ServiceId, StaticImageData> = {
  windows,
  doors,
  sliding,
  pergolas,
  railings,
  custom,
};
