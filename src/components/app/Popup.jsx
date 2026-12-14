// The capsule alert from PopupNotificationView: a charge ring on the left,
// the alert title and a short line under it, and a close button.
import { IconX } from "@tabler/icons-react";
import { usePanelTheme } from "./panelData";

export function ChargeRing({ pct, color, size = 2.8 }) {
   const t = usePanelTheme();
   const r = 16;
   const c = 2 * Math.PI * r;
   return (
      <div style={{ position: "relative", width: `${size}em`, height: `${size}em`, flexShrink: 0 }}>
         <svg viewBox="0 0 40 40" width="100%" height="100%" style={{ transform: "rotate(-90deg)", overflow: "visible" }}>
            <circle cx="20" cy="20" r={r} fill="none" stroke={t.track} strokeWidth="4" />
            <circle
               cx="20"
               cy="20"
               r={r}
               fill="none"
               stroke={color}
               strokeWidth="4"
               strokeLinecap="round"
               strokeDasharray={c}
               strokeDashoffset={c * (1 - pct / 100)}
               style={{ transition: "stroke-dashoffset 0.9s cubic-bezier(.16,1,.3,1), stroke 0.5s", filter: `drop-shadow(0 0 3px ${color})` }}
            />
         </svg>
         <span
            style={{
               position: "absolute",
               inset: 0,
               display: "flex",
               alignItems: "center",
               justifyContent: "center",
               fontSize: "0.95em",
               fontWeight: 600,
               fontVariantNumeric: "tabular-nums",
               color: t.ink,
            }}
         >
            {pct}
         </span>
      </div>
   );
}

export function Popup({ title, message, pct, charging, style }) {
   const t = usePanelTheme();
   return (
      <div
         style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "1.05em",
            padding: "0.75em 0.75em 0.75em 0.75em",
            borderRadius: 999,
            background: t.glass,
            backdropFilter: "blur(30px) saturate(1.5)",
            WebkitBackdropFilter: "blur(30px) saturate(1.5)",
            boxShadow: "0 0 0 0.5px rgba(0,0,0,0.2), inset 0 0 0 0.5px rgba(255,255,255,0.18), 0 1em 2.4em -0.8em rgba(0,0,0,0.45)",
            color: t.ink,
            fontSize: "13px",
            lineHeight: 1.25,
            ...style,
         }}
      >
         <ChargeRing pct={pct} color={charging ? t.levelCharging : t.level} />
         <div style={{ minWidth: 0 }}>
            <div style={{ fontSize: "1.3em", fontWeight: 600, color: t.header, whiteSpace: "nowrap" }}>{title}</div>
            <div style={{ fontSize: "0.92em", color: t.secondary, whiteSpace: "nowrap" }}>{message}</div>
         </div>
         <span
            aria-hidden
            style={{
               marginLeft: "0.4em",
               width: "1.7em",
               height: "1.7em",
               borderRadius: "50%",
               display: "flex",
               alignItems: "center",
               justifyContent: "center",
               background: t.track,
               color: t.secondary,
               flexShrink: 0,
            }}
         >
            <IconX size="0.9em" stroke={2.5} />
         </span>
      </div>
   );
}
