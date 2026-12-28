import type { NextConfig } from "next";

export default {
  // Tên tệp giọng đọc đổi theo nội dung câu, nên trình duyệt được giữ mãi
  headers: async () => [{ source: "/giong/:file*.mp3", headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }] }],
} satisfies NextConfig;
