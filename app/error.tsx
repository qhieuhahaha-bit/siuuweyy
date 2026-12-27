"use client";
export default function ErrorPage({ reset }: { error: Error; reset: () => void }) {
  return (
    <div className="wrap page">
      <h1>Chưa mở được trang này</h1>
      <p className="lead">Máy chủ đang gặp sự cố tạm thời. Tiến độ học của bạn vẫn còn.</p>
      <button className="btn" onClick={reset}>Thử lại</button>
    </div>
  );
}
