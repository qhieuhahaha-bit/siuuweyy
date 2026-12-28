// In danh sách [từ, tên tệp trong /giong, câu ví dụ] của kho từ vựng, cho tu-vung.py.
import { readFileSync } from "node:fs";
import { clipName, roleFor, studioVoice, wordText } from "../../lib/voices.ts";
const rows = ["sand", "shallow", "deep"].flatMap((s) => JSON.parse(readFileSync(new URL(`../../public/tu-vung/${s}.json`, import.meta.url), "utf8"))).flatMap((x) => x.words);
console.log(JSON.stringify(rows.map(([en, , , ex]) => { const t = wordText({ en, ex }); return [en, clipName(t, studioVoice(roleFor(t))), ex]; })));
