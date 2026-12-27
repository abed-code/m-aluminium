import type { StaticImageData } from "next/image";
import custom from "@/assets/services/custom.jpg";
import doors from "@/assets/services/doors.jpg";
import pergolas from "@/assets/services/pergolas.jpg";
import railings from "@/assets/services/railings.jpg";
import sliding from "@/assets/services/sliding.jpg";
import windows from "@/assets/services/windows.jpg";
import type { ServiceId } from "@/lib/quote-schema";

// PLACEHOLDERS: stock photos. Titles and descriptions are in content/.
export const serviceImages: Record<ServiceId, StaticImageData> = {
  windows,
  doors,
  sliding,
  pergolas,
  railings,
  custom,
};
