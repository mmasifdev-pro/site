import { css } from "@/lib/css";
import type { Screenshot } from "@/lib/screens";

/** A real product screenshot inside a simple browser frame. */
export function ScreenshotFrame({ shot, priority = false }: { shot: Screenshot; priority?: boolean }) {
  return (
    <figure style={css("margin:0;")}>
      <div style={css("background:#fff;border:1px solid #D7DEE5;border-radius:12px;overflow:hidden;box-shadow:0 24px 60px rgba(10,31,68,0.18);")}>
        <div style={css("display:flex;align-items:center;gap:6px;padding:9px 12px;background:#F1F4F7;border-bottom:1px solid #E2E8ED;")}>
          <span style={css("width:9px;height:9px;border-radius:50%;background:#E5867A;")} />
          <span style={css("width:9px;height:9px;border-radius:50%;background:#E9C46A;")} />
          <span style={css("width:9px;height:9px;border-radius:50%;background:#7CC59B;")} />
          <span style={css("margin-left:10px;font-size:11.5px;color:#8A97A5;font-family:monospace;")}>{shot.host ?? "login.thecarelinemd.com"}</span>
        </div>
        <img
          src={shot.src}
          alt={shot.alt}
          width={shot.width}
          height={shot.height}
          loading={priority ? "eager" : "lazy"}
          style={css("display:block;width:100%;height:auto;")}
        />
      </div>
    </figure>
  );
}

/** Captioned screenshots, two per row on wide screens. */
export function ScreenshotGallery({ shots, note = true }: { shots: Screenshot[]; note?: boolean }) {
  if (!shots.length) return null;
  return (
    <div style={css("margin-bottom:56px;")}>
      <div className="clmd-3col" style={css("display:grid;grid-template-columns:repeat(2,1fr);gap:28px;")}>
        {shots.map((s) => (
          <div key={s.src}>
            <ScreenshotFrame shot={s} />
            <div style={css("font-size:14px;color:#2B3A49;line-height:1.55;margin-top:12px;")}>{s.caption}</div>
          </div>
        ))}
      </div>
      {note ? (
        <div style={css("font-size:12.5px;color:#8A97A5;margin-top:18px;")}>
          Screenshots from our demo practice. All patients and providers shown are fictional.
        </div>
      ) : null}
    </div>
  );
}
