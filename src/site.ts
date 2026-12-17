import type { Lang } from "./content";

export const LANGS: { code: Lang; label: string }[] = [
  { code: "en", label: "EN" },
  { code: "fr", label: "FR" },
  { code: "tr", label: "TR" },
  { code: "ar", label: "AR" },
];

export type PageKey = "home" | "about" | "experience" | "projects" | "contact";

export const PAGE_PATHS: Record<PageKey, string> = {
  home: "",
  about: "about/",
  experience: "experience/",
  projects: "projects/",
  contact: "contact/",
};

export type ProjectKey = "btms" | "solar" | "plc" | "appointment";

export const PROJECTS: { slug: string; key: ProjectKey; image: string; tags: string }[] = [
  { slug: "battery-pid", key: "btms", image: "images/btms/comparison-3c.png", tags: "Python · NumPy · Tkinter · MATLAB" },
  { slug: "solar-plant", key: "solar", image: "images/solar/pvsol-3d-layout.jpg", tags: "PV*SOL premium · AutoCAD" },
  { slug: "plc-automation", key: "plc", image: "images/plc/conveyor-cycle.png", tags: "Siemens S7-1200 · TIA Portal · Ladder" },
  { slug: "appointment-system", key: "appointment", image: "images/appointment/home.png", tags: "Next.js · Express.js · PostgreSQL · Stripe" },
];

const base = import.meta.env.BASE_URL.replace(/\/$/, "");

/** Site-relative URL of a static file, e.g. asset("images/x.png"). */
export const asset = (path: string) => `${base}/${path}`;

/** URL of a page in a language, e.g. href("tr", "projects/solar-plant/"). */
export const href = (lang: Lang, path = "") => `${base}/${lang === "en" ? "" : `${lang}/`}${path}`;

/** getStaticPaths entries for the optional language prefix. */
export const langPaths = () =>
  LANGS.map(({ code }) => ({ params: { lang: code === "en" ? undefined : code }, props: { lang: code } }));
