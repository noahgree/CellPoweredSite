// Turns an app preset into the colors the web copy of the panel draws with.
// It resolves the app's named colors the way macOS does for each appearance,
// then makes sure every text and chart color stays readable on the panel it
// ends up on, nudging it toward black or white when a preset would not.

const SYSTEM = {
   dark: {
      label: "#ffffff",
      orange: "#ff9f0a",
      green: "#30d158",
      mint: "#63e6e2",
      blue: "#0a84ff",
      pink: "#ff375f",
      gray: "#8e8e93",
      windowBackground: "#1e1e20",
      separator: "rgba(255,255,255,0.12)",
      glass: "rgba(30,30,33,0.58)",
   },
   light: {
      label: "#1d1d1f",
      orange: "#d9700a",
      green: "#248a3d",
      mint: "#00c7be",
      blue: "#007aff",
      pink: "#ff2d55",
      gray: "#6e6e73",
      windowBackground: "#ececec",
      separator: "rgba(0,0,0,0.1)",
      glass: "rgba(246,246,248,0.62)",
   },
};

export function parse(c) {
   if (!c) return { r: 0, g: 0, b: 0, a: 0 };
   if (typeof c === "object") return c;
   if (c.startsWith("rgba") || c.startsWith("rgb")) {
      const [r, g, b, a = 1] = c.match(/[\d.]+/g).map(Number);
      return { r, g, b, a };
   }
   let h = c.replace("#", "");
   if (h.length === 6) h = "FF" + h; // app hex is ARGB; plain hex is opaque
   const a = parseInt(h.slice(0, 2), 16) / 255;
   return {
      r: parseInt(h.slice(2, 4), 16),
      g: parseInt(h.slice(4, 6), 16),
      b: parseInt(h.slice(6, 8), 16),
      a,
   };
}

export const css = ({ r, g, b, a }) => `rgba(${Math.round(r)},${Math.round(g)},${Math.round(b)},${+a.toFixed(3)})`;

// Paints `top` over an opaque `bottom`.
function over(top, bottom) {
   const t = parse(top);
   const b = parse(bottom);
   return {
      r: t.r * t.a + b.r * (1 - t.a),
      g: t.g * t.a + b.g * (1 - t.a),
      b: t.b * t.a + b.b * (1 - t.a),
      a: 1,
   };
}

function mix(a, b, t) {
   const x = parse(a);
   const y = parse(b);
   return { r: x.r + (y.r - x.r) * t, g: x.g + (y.g - x.g) * t, b: x.b + (y.b - x.b) * t, a: 1 };
}

function luminance(c) {
   const { r, g, b } = parse(c);
   const lin = (v) => {
      v /= 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
   };
   return 0.2126 * lin(r) + 0.7152 * lin(g) + 0.0722 * lin(b);
}

export function contrast(a, b) {
   const l1 = luminance(a);
   const l2 = luminance(b);
   return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
}

// Moves a color toward `ink` until it reaches `min` contrast on `bg`.
function readable(color, bg, ink, min) {
   const base = over(color, bg);
   if (contrast(base, bg) >= min) return css(base);
   for (let t = 0.1; t <= 1; t += 0.1) {
      const c = mix(base, ink, t);
      if (contrast(c, bg) >= min) return css(c);
   }
   return css(parse(ink));
}

function named(value, scheme, role) {
   const s = SYSTEM[scheme];
   switch (value) {
      case "primaryColorDefault":
      case "primaryColor":
         return s.label;
      case "primaryColorDim":
         return s.gray;
      case "orangeColor":
      case "orangeColorDefault":
         return s.orange;
      case "greenColor":
         return s.green;
      case "mintColor":
         return s.mint;
      case "accent":
         return s.blue;
      case "transparentWindow":
      case "clear":
         return "rgba(0,0,0,0)";
      case "windowBackground":
         return s.windowBackground;
      case "separatorColor":
         return s.separator;
      case "blueTint":
         return css({ ...parse(s.blue), a: 0.2 });
      case "pinkTint":
         return css({ ...parse(s.pink), a: 0.2 });
      case "primaryInverseTint":
         return scheme === "light" ? "rgba(255,255,255,0.4)" : "rgba(0,0,0,0.1)";
      default:
         return role === "raw" ? value : css(parse(value));
   }
}

// `backdrop` is roughly the average color behind the panel (the wallpaper).
export function resolvePanelTheme(preset, siteMode, backdrop = "#5b47c4") {
   const scheme = preset.scheme === "auto" ? siteMode : preset.scheme;
   const s = SYSTEM[scheme];

   const glassBg = over(s.glass, backdrop);
   const windowColor = named(preset.window, scheme);
   const windowBg = over(windowColor, glassBg);
   const cardColor = preset.dividers ? "rgba(0,0,0,0)" : named(preset.card, scheme);
   const cardBg = over(cardColor, windowBg);

   // Text uses the preset's own appearance unless that would be hard to read,
   // which is how a few presets used to end up unreadable on some backdrops.
   const preferred = parse(s.label);
   const other = parse(scheme === "dark" ? SYSTEM.light.label : SYSTEM.dark.label);
   const ink = contrast(preferred, cardBg) >= 3.6 || contrast(preferred, cardBg) >= contrast(other, cardBg) ? preferred : other;
   const inkIsLight = luminance(ink) > 0.5;

   const secondaryAlpha = [0.62, 0.72, 0.85].find((a) => contrast(over({ ...ink, a }, cardBg), cardBg) >= 4) ?? 0.9;
   const fade = (a) => css({ ...ink, a });

   const pick = (value, min) => readable(named(value, scheme), cardBg, ink, min);

   const border = parse(named(preset.border, scheme));

   return {
      scheme,
      inkIsLight,
      window: css(parse(windowColor)),
      glass: s.glass,
      card: css(parse(cardColor)),
      cardBg: css(cardBg),
      ink: css(ink),
      secondary: fade(secondaryAlpha),
      tertiary: fade(Math.max(0.38, secondaryAlpha - 0.25)),
      header: pick(preset.header, 4.5),
      level: pick(preset.level, 3.5),
      levelCharging: pick(preset.levelCharging, 3.5),
      graph: pick(preset.graph, 2),
      graphCharging: pick(preset.graphCharging, 2),
      track: fade(0.12),
      border: css(border),
      borderWidth: preset.dividers ? 0 : preset.borderWidth,
      borderGlow: preset.borderGlow,
      radius: preset.radius,
      gradient: preset.gradient,
      dividers: preset.dividers,
      divider: s.separator,
      headers: preset.headers,
      symbols: preset.symbols,
      glowLevel: preset.glowLevel,
   };
}
