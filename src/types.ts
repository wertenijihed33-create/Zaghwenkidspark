export interface MenuItem {
  id: string;
  name: { ar: string; fr: string; en: string };
  category: "hot" | "cold" | "special";
  price: number; // in TND (e.g. 2.700)
  icon?: string;
  isPopular?: boolean;
}

export interface Attraction {
  id: string;
  title: { ar: string; fr: string; en: string };
  description: { ar: string; fr: string; en: string };
  image: string;
  tag?: { ar: string; fr: string; en: string };
  colSpan?: string; // for bento layout grid
  rowSpan?: string;
}

export interface Review {
  id: string;
  name: string;
  rating: number;
  comment: string;
  date: string;
}

export type Language = "ar" | "fr" | "en";

export type PageId = "home" | "attractions" | "cafe" | "contact";
