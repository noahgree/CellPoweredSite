// Builds a .cptheme file the app can import (double-click it, or use
// Settings > Window > Share Themes > Import). The shape mirrors
// ThemeFile / AppearancePreset in the app's ThemeSharing.swift and Presets.swift.

const CLEAR = "#00000000";

function color(value) {
   return value.startsWith("#") ? { preset: "customHex", hex: value } : { preset: value, hex: CLEAR };
}

export function themeFileFor(preset, name = preset.name) {
   return {
      format: "cellpowered.theme",
      version: 1,
      preset: {
         name: name.slice(0, 16),
         colorSchemeChoice: preset.scheme,
         windowColor: color(preset.window),
         cardColor: color(preset.card),
         useSubtleGradient: preset.gradient,
         showCardSymbols: preset.symbols,
         useDividers: preset.dividers,
         showSectionHeaders: preset.headers,
         sectionHeaderColor: color(preset.header),
         batteryLevelDefaultColor: color(preset.level),
         batteryLevelChargingColor: color(preset.levelCharging),
         chargingGraphColor: color(preset.graphCharging),
         defaultGraphColor: color(preset.graph),
         chargeLevelBlurEffect: preset.glowLevel,
         cardCornerRadius: preset.radius,
         cardBorderWidth: preset.borderWidth,
         cardBorderColor: color(preset.border),
         cardBorderGlow: preset.borderGlow,
      },
   };
}

export function downloadTheme(preset, name) {
   const file = themeFileFor(preset, name);
   const blob = new Blob([JSON.stringify(file, null, 2)], { type: "application/vnd.cellpowered.theme+json" });
   const url = URL.createObjectURL(blob);
   const a = document.createElement("a");
   a.href = url;
   a.download = `${file.preset.name}.cptheme`;
   document.body.appendChild(a);
   a.click();
   a.remove();
   setTimeout(() => URL.revokeObjectURL(url), 1000);
}
