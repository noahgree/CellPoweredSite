import { createContext, useContext } from "react";

export const ThemeCtx = createContext(null);
export const usePanelTheme = () => useContext(ThemeCtx);

export const DEMO = {
   pct: 82,
   state: "draining",
   watts: -12.4,
   volts: 12.3,
   systemWatts: 11.8,
   timeLeft: "4h 12m",
   timeOn: "1h 08m",
   cycles: 412,
   health: "87.1%",
   temp: "89.6°F",
};

export const HISTORY_BARS = [96, 94, 91, 89, 86, 84, 81, 78, 76, 73, 70, 74, 79, 84, 88, 92, 95, 97, 99, 98, 95, 93, 90, 88, 85, 82];
export const HISTORY_CHARGING_FROM = 11;
export const HISTORY_CHARGING_TO = 19;
