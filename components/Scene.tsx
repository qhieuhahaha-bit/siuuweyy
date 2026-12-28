type Art = "luyen-tap" | "phat-am" | "shadowing" | "nghe-chep" | "ngu-phap" | "luyen-noi" | "giao-tiep-ai" | "tu-vung" | "lo-trinh" | "on-tap" | "chu-de";
// Dải tranh có hình nổi riêng (<tên>-noi.svg), nhấp nhô trên nền đứng yên
const floating: Art[] = ["tu-vung", "on-tap", "lo-trinh", "chu-de", "luyen-tap", "luyen-noi", "giao-tiep-ai"];

/** Dải tranh biển đầu trang: mây trôi, hải âu, sóng vỗ, và đàn cá ở đáy trang. Tựa đề nằm trên nền trời ở bên trái, hình nằm bên phải. */
export function Scene({ art, small, children }: { art: Art; small?: boolean; children: React.ReactNode }) {
  return (
    <>
      <div className="scene-top" data-small={small || undefined}>
        <img src={`/tranh/luyen/${art}.svg`} alt="" width={1600} height={740} fetchPriority="high" />
        <div className="scene-live" aria-hidden="true">
          <i className="cloud" /><i className="cloud" /><i className="cloud" />
          <i className="gulls" />
          {floating.includes(art) && <img className="scene-float" src={`/tranh/luyen/${art}-noi.svg`} alt="" width={1600} height={740} />}
          <i className="surf" /><i className="surf" />
        </div>
        <div>{children}</div>
      </div>
      <div className="sea-life" aria-hidden="true">
        <i className="fish" /><i className="fish" /><i className="fish" />
        <i className="air" /><i className="air" /><i className="air" /><i className="air" />
      </div>
    </>
  );
}
