"use client";
import { useState } from "react";

/** Ảnh đại diện, hoặc chữ cái đầu khi chưa có ảnh hay ảnh không tải được. */
export function Face({ name, photo }: { name: string; photo: string }) {
  const [bad, setBad] = useState("");
  return (
    <span className="user-face" aria-hidden>
      {photo && bad !== photo ? <img src={photo} alt="" width={160} height={160} referrerPolicy="no-referrer" onError={() => setBad(photo)} /> : [...name][0]?.toUpperCase()}
    </span>
  );
}
