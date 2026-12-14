// The menu bar battery from MenuBarIconView: a battery body that fills with
// the charge, a nub, and the number set in a monospaced face on top.
import { IconBolt } from "@tabler/icons-react";

const WEIGHTS = { Regular: 400, Medium: 500, Semibold: 600, Bold: 700, Heavy: 800, Black: 900 };

export function MenuBarIcon({ pct, height = 14, charging, weight = "Bold", metric = "percent", colors = "dynamic", symbols = true, cutout = "#2a2550" }) {
   const w = height * 2.5;
   const bodyW = w * 0.86;
   const nubW = w - bodyW - 1;
   const corner = height * 0.3;
   let fill = "#ffffff";
   if (colors === "dynamic") fill = charging ? "#30d158" : pct <= 20 ? "#ff453a" : "#ffffff";
   const back = colors === "dynamic" && charging ? "rgba(48,209,88,0.35)" : "rgba(255,255,255,0.35)";
   // The app punches the label out of the fill so the menu bar shows through.
   const text = cutout;
   const label = metric === "percent" ? String(pct) : charging ? "0:48" : "4:12";
   return (
      <span style={{ position: "relative", display: "inline-flex", alignItems: "center", width: w, height }}>
         <span style={{ position: "absolute", left: 0, top: 0, width: bodyW, height, borderRadius: corner, background: back, overflow: "hidden" }}>
            <span
               style={{
                  position: "absolute",
                  left: 0,
                  top: 0,
                  bottom: 0,
                  width: `${pct}%`,
                  background: fill,
                  transition: "width 0.6s cubic-bezier(.16,1,.3,1), background 0.4s",
               }}
            />
         </span>
         <span
            style={{
               position: "absolute",
               left: bodyW + 0.5,
               top: (height - height * 0.42) / 2,
               width: nubW / 2,
               height: height * 0.42,
               borderRadius: `0 ${corner * 0.45}px ${corner * 0.45}px 0`,
               background: pct === 100 ? fill : back,
            }}
         />
         <span
            style={{
               position: "absolute",
               left: 0,
               width: bodyW,
               height,
               display: "flex",
               alignItems: "center",
               justifyContent: "center",
               gap: 1,
               fontFamily: "ui-monospace, SFMono-Regular, Menlo, monospace",
               fontSize: height * 0.9,
               fontWeight: WEIGHTS[weight],
               letterSpacing: metric === "time" ? -0.5 : 0,
               color: text,
               mixBlendMode: "normal",
               lineHeight: 1,
               transition: "font-weight 0.2s",
            }}
         >
            {symbols && charging && <IconBolt size={height * 0.8} stroke={3} />}
            {label}
         </span>
      </span>
   );
}

export const ICON_WEIGHTS = Object.keys(WEIGHTS);
