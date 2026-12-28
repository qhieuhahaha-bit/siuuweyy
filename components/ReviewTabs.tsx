"use client";
import { useEffect, useState } from "react";
import { Exam } from "./Exam";
import { Review } from "./Review";

const tabs = ["Thẻ ghi nhớ", "Câu hỏi kiểm tra"];
export function ReviewTabs() {
  const [tab, setTab] = useState(0);
  useEffect(() => { if (location.hash === "#kiem-tra") setTab(1); }, []);
  return (
    <>
      <nav className="steps" aria-label="Cách ôn tập">
        {tabs.map((t, i) => <button key={t} aria-current={i === tab ? "step" : undefined} onClick={() => setTab(i)}>{t}</button>)}
      </nav>
      {tab === 0 ? <Review /> : <Exam />}
    </>
  );
}
