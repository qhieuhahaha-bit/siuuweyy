import { pictures, portraits } from "./pictures-index";
import { slugify } from "./lesson-schema";

const faces = new Set(portraits);
export const pictureOf = (slug: string) => (slug in pictures ? { src: `/tranh/${slug}.svg`, item: `/tranh/vat/${slug}.svg`, ...pictures[slug] } : undefined);
/** Người nói lạ (bài do quản trị viên tự soạn) dùng một trong hai gương mặt chung. */
export const portraitOf = (who: string, first: boolean) => `/tranh/nguoi/${faces.has(slugify(who)) ? slugify(who) : first ? "khach-a" : "khach-b"}.svg`;
