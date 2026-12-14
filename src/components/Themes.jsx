import { Box, Container, Flex, Grid, Stack, Text } from "@chakra-ui/react";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useColorMode } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";
import { PRESETS } from "@/lib/presetData";
import { resolvePanelTheme } from "@/lib/panelTheme";
import { downloadTheme } from "@/lib/themeFile";
import { Reveal } from "./Reveal";
import { SectionHeading, Stage } from "./Features";
import { Segmented } from "./Segmented";
import { HeroCarousel } from "./HeroCarousel";
import { PanelThemeProvider, Panel } from "./app/Panel";

const TIMEFRAMES = ["1 hr", "3 hrs", "12 hrs", "1 day"];

function Swatch({ preset, mode }) {
   const t = resolvePanelTheme(preset, mode);
   return (
      <Box
         aria-hidden
         w="16px"
         h="16px"
         borderRadius="5px"
         flexShrink="0"
         style={{
            background: `linear-gradient(135deg, ${t.header} 0 33%, ${t.graph} 33% 66%, ${t.graphCharging} 66%)`,
            boxShadow: "inset 0 0 0 0.5px rgba(0,0,0,0.25)",
         }}
      />
   );
}

function Playground() {
   const s = useSurface();
   const { colorMode } = useColorMode();
   const mode = colorMode === "dark" ? "dark" : "light";
   const ref = useRef(null);
   const inView = useInView(ref, { margin: "-25% 0px" });
   const reduce = useReducedMotion();
   const [index, setIndex] = useState(0);
   const [touched, setTouched] = useState(false);
   const [overrides, setOverrides] = useState({});
   const [tf, setTf] = useState(1);

   useEffect(() => {
      if (!inView || touched || reduce) return;
      const id = setInterval(() => setIndex((i) => (i + 1) % PRESETS.length), 2600);
      return () => clearInterval(id);
   }, [inView, touched, reduce]);

   const preset = useMemo(() => ({ ...PRESETS[index], ...overrides }), [index, overrides]);
   const theme = useMemo(() => resolvePanelTheme(preset, mode), [preset, mode]);

   const pick = (i) => {
      setTouched(true);
      setOverrides({});
      setIndex(i);
   };
   const tweak = (patch) => {
      setTouched(true);
      setOverrides((o) => ({ ...o, ...patch }));
   };

   return (
      <Box ref={ref} bg={s.card} borderRadius="28px" borderWidth="1px" borderColor={s.border} overflow="hidden">
         <Grid
            templateColumns={{ base: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 1fr)" }}
            templateAreas={{ base: '"text" "panel" "controls"', md: '"text panel" "controls panel"' }}
            templateRows={{ md: "auto 1fr" }}
         >
            <Stack gap="2" gridArea="text" p={{ base: "6", md: "9" }} pb={{ base: "6", md: "5" }}>
               <Text as="h3" fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" letterSpacing="-0.02em" color={s.text}>
                  Start from a preset, then tweak it
               </Text>
               <Text color={s.muted} lineHeight="1.6">
                  All fourteen built-in presets, with their real colors. Pick one, then change
                  the layout, headers, symbols and corners like you would in Settings.
               </Text>
            </Stack>

            <Stack gridArea="controls" gap="6" p={{ base: "6", md: "9" }} pt={{ base: "6", md: "2" }}>
               <Flex wrap="wrap" gap="2" role="radiogroup" aria-label="Appearance presets">
                  {PRESETS.map((p, i) => {
                     const active = i === index;
                     return (
                        <Box
                           as="button"
                           type="button"
                           key={p.name}
                           role="radio"
                           aria-checked={active}
                           onClick={() => pick(i)}
                           display="flex"
                           alignItems="center"
                           gap="2"
                           px="3"
                           py="1.5"
                           borderRadius="full"
                           fontSize="sm"
                           fontWeight="medium"
                           cursor="pointer"
                           borderWidth="1px"
                           borderColor={active ? s.text : s.border}
                           bg={active ? s.text : "transparent"}
                           color={active ? s.page : s.text}
                           transition="background 0.25s, color 0.25s, border-color 0.25s"
                           _hover={{ borderColor: active ? s.text : s.borderStrong }}
                        >
                           <Swatch preset={p} mode={mode} />
                           {p.name}
                        </Box>
                     );
                  })}
               </Flex>

               <Stack gap="3">
                  <Segmented
                     label="Layout"
                     value={preset.dividers ? "dividers" : "cards"}
                     onChange={(v) => tweak({ dividers: v === "dividers" })}
                     options={[
                        { value: "cards", label: "Cards" },
                        { value: "dividers", label: "Dividers" },
                     ]}
                  />
                  <Segmented
                     label="Headers"
                     value={preset.headers ? "on" : "off"}
                     onChange={(v) => tweak({ headers: v === "on" })}
                     options={[
                        { value: "on", label: "Show" },
                        { value: "off", label: "Hide" },
                     ]}
                  />
                  <Segmented
                     label="Symbols"
                     value={preset.symbols ? "on" : "off"}
                     onChange={(v) => tweak({ symbols: v === "on" })}
                     options={[
                        { value: "on", label: "Show" },
                        { value: "off", label: "Hide" },
                     ]}
                  />
                  <Flex align="center" gap="3">
                     <Text fontSize="sm" color={s.muted} w="60px" flexShrink="0">
                        Corners
                     </Text>
                     <input
                        type="range"
                        min="0"
                        max="20"
                        value={preset.radius}
                        onChange={(e) => tweak({ radius: +e.target.value })}
                        aria-label="Card corner radius"
                        className="range"
                        style={{ flex: 1, minWidth: 0 }}
                        disabled={preset.dividers}
                     />
                     <Text fontSize="sm" color={s.text} w="40px" textAlign="end" fontVariantNumeric="tabular-nums">
                        {Math.round(preset.radius)}
                     </Text>
                  </Flex>
               </Stack>

               <Flex align="center" gap="4" wrap="wrap">
                  <Box
                     as="button"
                     type="button"
                     onClick={() => {
                        const tweaked = Object.keys(overrides).length > 0;
                        const base = PRESETS[index].name;
                        downloadTheme(preset, tweaked ? `${base.slice(0, 9)} Custom` : base);
                     }}
                     px="4"
                     py="2"
                     borderRadius="full"
                     fontSize="sm"
                     fontWeight="semibold"
                     cursor="pointer"
                     bg={s.text}
                     color={s.page}
                     transition="opacity 0.2s"
                     _hover={{ opacity: 0.85 }}
                  >
                     Download this theme
                  </Box>
                  <Text fontSize="sm" color={s.muted} flex="1" minW="180px">
                     Open the file on your Mac to add it to Cell Powered, tweaks included.
                  </Text>
               </Flex>
            </Stack>

            <Stage
               gridArea="panel"
               borderRadius="0"
               minH={{ base: "560px", md: "100%" }}
               py={{ base: "8", md: "12" }}
            >
               <PanelThemeProvider theme={theme}>
                  <Panel
                     timeframe={TIMEFRAMES[tf]}
                     onTimeframe={() => setTf((tf + 1) % TIMEFRAMES.length)}
                     data={{ state: "charging", pct: 74, watts: 24.6, volts: 12.9 }}
                     style={{ width: 272, maxWidth: "100%" }}
                  />
               </PanelThemeProvider>
            </Stage>
         </Grid>
      </Box>
   );
}

export function Themes() {
   return (
      <Container maxW="5xl" position="relative" py={{ base: "16", md: "24" }} px={{ base: "4", md: "6" }}>
         <SectionHeading
            id="themes"
            title="Make it yours."
            sub="Window tint, card colors, borders, glow, chart colors and more. Save your own looks as presets and switch any time."
         />
         <Reveal>
            <Playground />
         </Reveal>
         <Reveal delay={0.05}>
            <Box mt={{ base: "4", md: "5" }}>
               <HeroCarousel />
            </Box>
         </Reveal>
      </Container>
   );
}
