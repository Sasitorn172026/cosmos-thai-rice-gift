// ข้อมูลที่ใช้เหมือนกันทั้ง 2 ภาษา: ช่องทางติดต่อ รูป และราคา

export const contact = {
  line: "https://line.me/R/ti/p/%40cosmosandharmony",
  lineId: "@cosmosandharmony",
  phone: "093-636-1692",
  tel: "tel:+66936361692",
  facebook: "https://www.facebook.com/CosmosAndHarmony",
  instagram: "https://www.instagram.com/cosmosandharmony/",
  website: "https://cosmosandharmony.com",
};

export const priceNumber = "1,200";

export const highlightImages = [
  { src: "/images/body-oil-label.webp", tilt: "12deg" },
  { src: "/images/harvest.webp", tilt: "-10deg" },
  { src: "/images/cloth-knot.webp", tilt: "16deg" },
];

export const riceStepImages = [
  { src: "/images/plowing.webp", width: 659, height: 412 },
  { src: "/images/transplant.webp", width: 633, height: 410 },
  { src: "/images/harvest.webp", width: 637, height: 418 },
  { src: "/images/threshing.webp", width: 667, height: 416 },
];

// เรียงลำดับเดียวกับ products ในไฟล์ภาษา
export const productImages = [
  { src: "/images/brown-rice.webp", kind: "photo" },
  { src: "/images/soap.webp", kind: "soap" },
  { src: "/images/hand-cream-box.webp", kind: "cutout" },
  { src: "/images/body-oil-bottle.webp", kind: "cutout" },
] as const;

export const soapColors = ["#cdb566", "#98352c", "#6b3f58", "#75655a"];

export type Content = {
  lang: "th" | "en";
  meta: { title: string; description: string };
  header: { partner: string; line: string; switchTo: string; switchHref: string; switchLabel: string };
  hero: { hand: string; title: string; lead: string[]; more: string; tagline: string; line: string; corporate: string; alt: string };
  highlights: { title: string; body: string; alt: string }[];
  roots: { hand?: string; title: string; paragraphs: string[]; steps: { name: string; body: string }[]; stepAlt: string; credit: string };
  beyond: { hand?: string; title: string; paragraphs: string[]; tagline: string; alt: string };
  inside: {
    hand?: string;
    title: string;
    alt: string;
    setName: string;
    price: string;
    priceNote: string;
    products: { name: string; english?: string; size: string; body: string; alt: string }[];
    rices: string[];
  };
  wrap: { hand?: string; title: string; paragraphs: string[]; alt: string };
  card: {
    title: string;
    intro: string;
    frontLabel: string;
    backLabel: string;
    read: string;
    front: { title: string; paragraphs: string[]; wish: string };
    back: {
      heading: string;
      sub?: string;
      within: { name: string; size: string; body: string };
      soap: { name: string; body?: string; rices: { name: string; sub?: string }[] };
      care: { name: string; size: string; body: string }[];
      wrapped: string;
      discover: string;
      discoverSub?: string;
      share: string;
    };
  };
  faq: { title: string; items: { q: string; a: string }[] };
  closing: { hand?: string; title: string; paragraphs: string[]; order: string; corporate: string };
  contact: {
    title: string;
    phone: string;
    website: string;
    corporateTitle: string;
    corporateBody: string;
    corporateLine: string;
    corporateCall: string;
  };
};
