import { pictures, portraits } from "./pictures-index";
import { slugify } from "./lesson-schema";

export const pictureOf = (slug: string) => (slug in pictures ? { src: `/tranh/${slug}.svg`, item: `/tranh/vat/${slug}.svg`, ...pictures[slug] } : undefined);
/** Người nói lạ (bài do quản trị viên tự soạn) dùng một trong hai gương mặt chung. */
const face = (who: string, first: boolean) => (slugify(who) in portraits ? slugify(who) : first ? "khach-a" : "khach-b");
export const portraitOf = (who: string, first: boolean) => `/tranh/nguoi/${face(who, first)}.svg`;
export const personGender = (who: string, first: boolean) => portraits[face(who, first)];
