import { useColorModeValue } from "@/components/ui/color-mode";

// One place for the handful of surface colors every section shares, so light
// and dark stay in step.
export function useSurface() {
   return {
      page: useColorModeValue("#f5f5f7", "#0e0f10"),
      card: useColorModeValue("white", "#16181a"),
      cardRaised: useColorModeValue("white", "#1b1d20"),
      border: useColorModeValue("rgba(0,0,0,0.08)", "rgba(255,255,255,0.08)"),
      borderStrong: useColorModeValue("rgba(0,0,0,0.14)", "rgba(255,255,255,0.14)"),
      text: useColorModeValue("#111214", "#f4f5f6"),
      muted: useColorModeValue("#5d6168", "#a1a6ad"),
      faint: useColorModeValue("#8b9097", "#6f747b"),
      glow: useColorModeValue("rgba(0,0,0,0.06)", "rgba(255,255,255,0.07)"),
   };
}
