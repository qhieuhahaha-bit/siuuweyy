/** Dải tranh biển đầu trang của mỗi phần luyện tập. Tựa đề nằm trên nền trời ở bên trái, hình nằm bên phải. */
export function Scene({ art, small, children }: { art: "luyen-tap" | "phat-am" | "shadowing" | "nghe-chep" | "ngu-phap" | "luyen-noi" | "giao-tiep-ai" | "tu-vung"; small?: boolean; children: React.ReactNode }) {
  return (
    <div className="scene-top" data-small={small || undefined}>
      <img src={`/tranh/luyen/${art}.svg`} alt="" width={1600} height={740} fetchPriority="high" />
      <div>{children}</div>
    </div>
  );
}
