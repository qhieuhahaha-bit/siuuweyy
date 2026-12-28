export const C = { teal: "#0195af", sand: "#d4b0a0", shell: "#eeedeb", sky: "#67d3f0", paper: "#fefefe", deep: "#00677c", ink: "#0b3640", leaf: "#2f7d6b", leaf2: "#62a48c", wood: "#b98a72", wood2: "#9d705b", pale: "#c9eef8", blush: "#ecdad2", coral: "#d9806a", sun: "#f2c879" };
export const g = (x, y, s, body) => `<g transform="translate(${x} ${y}) scale(${s})">${body}</g>`;
export const r = (x, y, w, h, fill, rx = 0, extra = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}"${rx ? ` rx="${rx}"` : ""} ${extra}/>`;
export const p = (d, fill, extra = "") => `<path d="${d}" fill="${fill}" ${extra}/>`;
export const l = (d, stroke, w, extra = "") => `<path d="${d}" fill="none" stroke="${stroke}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round" ${extra}/>`;
export const c = (x, y, rr, fill) => `<circle cx="${x}" cy="${y}" r="${rr}" fill="${fill}"/>`;
export const e = (x, y, a, b, fill) => `<ellipse cx="${x}" cy="${y}" rx="${a}" ry="${b}" fill="${fill}"/>`;
export const slug = (s) => s.toLowerCase().replace(/đ/g, "d").normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");
