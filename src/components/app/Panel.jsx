// A web copy of the Cell Powered menu bar panel, built from the same pieces
// as the app (ContentView, the card views and LeftRightRowView) so the site
// shows what people actually get. Sizes are in em so a panel can be scaled.
import { ThemeCtx, usePanelTheme, DEMO, HISTORY_BARS, HISTORY_CHARGING_FROM, HISTORY_CHARGING_TO } from "./panelData";
import {
   IconBolt,
   IconBoltOff,
   IconPlug,
   IconBattery2,
   IconHourglassHigh,
   IconClockFilled,
   IconHash,
   IconHeartbeat,
   IconTemperature,
   IconGauge,
   IconDeviceLaptop,
   IconWaveSine,
   IconBrush,
   IconDotsCircleHorizontal,
   IconSelector,
   IconHeartBroken,
} from "@tabler/icons-react";


export function PanelThemeProvider({ theme, children }) {
   return <ThemeCtx.Provider value={theme}>{children}</ThemeCtx.Provider>;
}

const TRANSITION = "background 0.5s ease, color 0.5s ease, box-shadow 0.5s ease, border-radius 0.4s ease";
const icon = { size: "1.05em", stroke: 2, style: { flexShrink: 0 } };

export function CardShell({ children, style, flush }) {
   const t = usePanelTheme();
   const shadows = [];
   if (t.borderWidth > 0) shadows.push(`inset 0 0 0 ${t.borderWidth}px ${t.border}`);
   if (t.borderGlow && t.borderWidth > 0) shadows.push(`0 0 3px ${t.border}`);
   const bg = t.gradient
      ? `linear-gradient(180deg, color-mix(in srgb, ${t.card} 100%, rgba(255,255,255,0.10)) 0%, ${t.card} 100%)`
      : t.card;
   return (
      <div
         style={{
            position: "relative",
            padding: flush ? "0.55em 0.77em" : "0.77em",
            borderRadius: t.dividers ? 0 : `${t.radius / 13}em`,
            background: t.dividers ? "transparent" : bg,
            boxShadow: shadows.join(", ") || "none",
            transition: TRANSITION,
            ...style,
         }}
      >
         {children}
      </div>
   );
}

export function SectionTitle({ children, right }) {
   const t = usePanelTheme();
   if (!t.headers && !right) return null;
   return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: "0.35em" }}>
         {t.headers ? (
            <span style={{ fontWeight: 700, color: t.header, transition: TRANSITION }}>{children}</span>
         ) : (
            <span />
         )}
         {right}
      </div>
   );
}

export function Row({ label, value, Icon }) {
   const t = usePanelTheme();
   return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5em", padding: "0.12em 0" }}>
         <span style={{ color: t.secondary, whiteSpace: "nowrap", transition: TRANSITION }}>{label}</span>
         <span
            style={{
               display: "flex",
               alignItems: "center",
               gap: "0.35em",
               color: t.secondary,
               fontSize: "0.92em",
               whiteSpace: "nowrap",
               fontVariantNumeric: "tabular-nums",
               transition: TRANSITION,
            }}
         >
            {t.symbols && Icon && <Icon {...icon} />}
            {value}
         </span>
      </div>
   );
}

const STATES = {
   draining: { text: "Draining", Icon: IconBoltOff },
   charging: { text: "Charging", Icon: IconBolt },
   full: { text: "Plugged In", Icon: IconPlug },
};

export function PercentCard({ pct = DEMO.pct, state = DEMO.state }) {
   const t = usePanelTheme();
   const color = state === "draining" ? t.level : t.levelCharging;
   const S = STATES[state];
   return (
      <CardShell style={{ overflow: "hidden" }}>
         {t.glowLevel && (
            <div
               aria-hidden
               style={{
                  position: "absolute",
                  left: "-1.5em",
                  top: "-3em",
                  width: "7.5em",
                  height: "7.5em",
                  borderRadius: "50%",
                  background: color,
                  opacity: 0.35,
                  filter: "blur(2.6em)",
                  transition: TRANSITION,
               }}
            />
         )}
         <div style={{ position: "relative", display: "flex", alignItems: "center", justifyContent: "space-between", gap: "1.5em" }}>
            <span
               style={{
                  fontFamily: "ui-rounded, 'SF Pro Rounded', system-ui, sans-serif",
                  fontSize: "1.45em",
                  fontWeight: 700,
                  color,
                  fontVariantNumeric: "tabular-nums",
                  transition: TRANSITION,
               }}
            >
               {pct}%
            </span>
            <span style={{ display: "flex", alignItems: "center", gap: "0.35em", fontSize: "0.92em", color: t.secondary, transition: TRANSITION }}>
               {t.symbols && <S.Icon {...icon} />}
               {S.text}
            </span>
         </div>
      </CardShell>
   );
}

export function SourceCard({ state = DEMO.state }) {
   const draining = state === "draining";
   return (
      <CardShell>
         <SectionTitle>Source Details</SectionTitle>
         <Row label="Power Source" value={draining ? "Battery" : "AC"} Icon={draining ? IconBattery2 : IconPlug} />
         {!draining && <Row label="Adapter" value="96 W" Icon={IconPlug} />}
         <Row label={draining ? "Time to Empty" : "Time to Full"} value={draining ? DEMO.timeLeft : "48m"} Icon={IconHourglassHigh} />
         <Row label={draining ? "Time on Battery" : "Time on AC"} value={DEMO.timeOn} Icon={IconClockFilled} />
      </CardShell>
   );
}

// Charge level over time: draining bars use the default graph color, charging
// bars the charging color, with the 100 / 50 / 0 scale on the right like the app.
export function HistoryCard({ timeframe = "3 hrs", onTimeframe, bars = HISTORY_BARS, animateKey }) {
   const t = usePanelTheme();
   const picker = (
      <button
         type="button"
         onClick={onTimeframe}
         style={{
            all: "unset",
            cursor: onTimeframe ? "pointer" : "default",
            display: "flex",
            alignItems: "center",
            gap: "0.15em",
            fontSize: "0.92em",
            color: t.secondary,
            transition: TRANSITION,
         }}
         aria-label={onTimeframe ? `Time frame ${timeframe}, click to change` : undefined}
         tabIndex={onTimeframe ? 0 : -1}
      >
         {timeframe}
         <IconSelector size="1em" />
      </button>
   );
   return (
      <CardShell>
         <SectionTitle right={picker}>Charge History</SectionTitle>
         <div style={{ display: "flex", gap: "0.4em", alignItems: "stretch" }}>
            <div style={{ flex: 1, display: "flex", alignItems: "flex-end", gap: "0.16em", height: "3.6em" }} key={animateKey}>
               {bars.map((v, i) => (
                  <div
                     key={i}
                     className="hist-bar"
                     style={{
                        flex: 1,
                        height: `${v}%`,
                        borderRadius: "0.12em",
                        background: i >= HISTORY_CHARGING_FROM && i <= HISTORY_CHARGING_TO ? t.graphCharging : t.graph,
                        transition: `background 0.5s ease ${i * 18}ms, height 0.6s cubic-bezier(.16,1,.3,1)`,
                        animationDelay: `${i * 22}ms`,
                     }}
                  />
               ))}
            </div>
            <div
               style={{
                  display: "flex",
                  flexDirection: "column",
                  justifyContent: "space-between",
                  fontSize: "0.7em",
                  color: t.secondary,
                  lineHeight: 1,
                  transition: TRANSITION,
               }}
            >
               <span>100</span>
               <span>50</span>
               <span>0</span>
            </div>
         </div>
         <div style={{ fontSize: "0.7em", color: t.secondary, marginTop: "0.4em", transition: TRANSITION }}>9:41 PM</div>
      </CardShell>
   );
}

export function HealthCard() {
   return (
      <CardShell>
         <SectionTitle>Battery Health</SectionTitle>
         <Row label="Cycle Count" value={DEMO.cycles} Icon={IconHash} />
         <Row label="Health" value={DEMO.health} Icon={IconHeartbeat} />
         <Row label="Temperature" value={DEMO.temp} Icon={IconTemperature} />
      </CardShell>
   );
}

export function PowerCard({ watts = DEMO.watts, volts = DEMO.volts }) {
   return (
      <CardShell>
         <SectionTitle>Power Metrics</SectionTitle>
         <Row label="Wattage" value={`${watts.toFixed(1)} W`} Icon={IconGauge} />
         <Row label="System Power" value={`${DEMO.systemWatts.toFixed(1)} W`} Icon={IconDeviceLaptop} />
         <Row label="Voltage" value={`${volts.toFixed(1)} V`} Icon={IconGauge} />
         <Row label="Amperage" value={`${(watts / volts).toFixed(1)} A`} Icon={IconWaveSine} />
      </CardShell>
   );
}

export function MessagesCard() {
   return (
      <CardShell>
         <SectionTitle>Messages</SectionTitle>
         <Row label="Service Recommended" value="" Icon={IconHeartBroken} />
      </CardShell>
   );
}

export function PanelFooter() {
   const t = usePanelTheme();
   return (
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "0.2em 0.77em 0.1em" }}>
         <span style={{ fontWeight: 700, fontStretch: "expanded", color: t.tertiary, transition: TRANSITION }}>Cell Powered</span>
         <span style={{ display: "flex", gap: "0.6em", color: t.secondary, transition: TRANSITION }}>
            <IconBrush size="1.1em" />
            <IconDotsCircleHorizontal size="1.1em" />
         </span>
      </div>
   );
}

function Divider() {
   const t = usePanelTheme();
   return <div style={{ height: 1, margin: "0 0.77em", background: t.divider }} />;
}

// The glass window the cards sit in.
export function PanelWindow({ children, style }) {
   const t = usePanelTheme();
   return (
      <div
         style={{
            position: "relative",
            borderRadius: "1.25em",
            padding: "0.62em",
            background: t.glass,
            backdropFilter: "blur(30px) saturate(1.5)",
            WebkitBackdropFilter: "blur(30px) saturate(1.5)",
            boxShadow:
               "0 0 0 0.5px rgba(0,0,0,0.25), inset 0 0 0 0.5px rgba(255,255,255,0.18), 0 1.6em 3.2em -1em rgba(0,0,0,0.55)",
            color: t.ink,
            fontSize: "13px",
            lineHeight: 1.3,
            textAlign: "left",
            transition: TRANSITION,
            ...style,
         }}
      >
         <div
            aria-hidden
            style={{ position: "absolute", inset: 0, borderRadius: "inherit", background: t.window, transition: TRANSITION }}
         />
         <div style={{ position: "relative", display: "flex", flexDirection: "column", gap: t.dividers ? "0.08em" : "0.62em" }}>
            {children}
         </div>
      </div>
   );
}

export function Panel({ cards = ["percent", "source", "history", "health", "power", "messages"], data = {}, timeframe, onTimeframe, style }) {
   const t = usePanelTheme();
   const map = {
      percent: <PercentCard {...data} />,
      source: <SourceCard {...data} />,
      history: <HistoryCard timeframe={timeframe} onTimeframe={onTimeframe} />,
      health: <HealthCard />,
      power: <PowerCard {...data} />,
      messages: <MessagesCard />,
   };
   return (
      <PanelWindow style={style}>
         {cards.map((c) => (
            <div key={c} style={{ display: "contents" }}>
               {map[c]}
               {t.dividers && <Divider />}
            </div>
         ))}
         <PanelFooter />
      </PanelWindow>
   );
}
