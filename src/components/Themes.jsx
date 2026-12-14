import { Box, Container, Flex, Grid, Stack, Text } from "@chakra-ui/react";
import { useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { IconBolt } from "@tabler/icons-react";
import { useColorMode } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Features";
import { HeroCarousel } from "./HeroCarousel";

// A handful of the app's built-in presets, with colors taken from the app.
// window: panel tint, header: section titles, graph/charge: chart colors.
// scheme "auto" follows this page's light or dark mode, like the app does.
const PRESETS = [
   { name: "Default", scheme: "auto", window: null, header: null, graph: "#ff9f0a", charge: "#30d158" },
   { name: "Calm Blue", scheme: "dark", window: "rgba(18,52,110,0.55)", header: "#7da0c9", graph: "#839ec5", charge: "#56be38" },
   { name: "Hot Pink", scheme: "dark", window: "rgba(255,4,111,0.92)", header: null, graph: "#ab2651", charge: "#8dfb77" },
   { name: "Minty", scheme: "light", window: "rgba(0,255,195,0.41)", header: "#004f3d", graph: "#395b47", charge: "#55c38e" },
   { name: "Orchid", scheme: "light", window: "rgba(255,136,202,0.67)", header: "#5c2b4b", graph: "#64284d", charge: "#6aaa3c" },
   { name: "Dracula", scheme: "dark", window: "rgba(33,32,42,0.79)", header: "#8476df", graph: "#eeee8a", charge: "#9be986" },
   { name: "Sour Candy", scheme: "dark", window: "rgba(21,23,27,0.59)", header: "#bb7cd7", graph: "#dfc184", charge: "#d27278" },
   { name: "RWB", scheme: "dark", window: "rgba(0,105,255,0.35)", header: null, graph: "#ec6f6b", charge: "#ffffff" },
   { name: "Futuristic Dark", scheme: "dark", window: "rgba(10,10,24,0.49)", header: "#4f79e5", graph: "#ecad4f", charge: "#8bda5c" },
];

const BARS = [64, 60, 57, 53, 50, 46, 43, 40, 52, 63, 72, 80, 87, 93];
const CHARGE_FROM = 8;

function PanelCard({ title, right, children, c }) {
   return (
      <Box bg={c.card} borderRadius="12px" borderWidth="1px" borderColor={c.edge} p="3" transition={c.t}>
         <Flex justify="space-between" align="center" mb={children ? "2" : 0}>
            <Text fontSize="13px" fontWeight="bold" color={c.header} transition={c.t}>
               {title}
            </Text>
            {right}
         </Flex>
         {children}
      </Box>
   );
}

function PanelRow({ k, v, c }) {
   return (
      <Flex justify="space-between" fontSize="12px" py="0.5">
         <Text color={c.dim} transition={c.t}>{k}</Text>
         <Text color={c.ink} fontVariantNumeric="tabular-nums" transition={c.t}>{v}</Text>
      </Flex>
   );
}

function AppPanel({ preset }) {
   const { colorMode } = useColorMode();
   const dark = preset.scheme === "auto" ? colorMode === "dark" : preset.scheme === "dark";
   const ink = dark ? "#f5f5f7" : "#1d1d1f";
   const dim = dark ? "rgba(245,245,247,0.62)" : "rgba(29,29,31,0.6)";
   const header = preset.header ?? ink;
   const windowTint = preset.window ?? (dark ? "rgba(30,30,32,0.5)" : "rgba(246,246,248,0.55)");
   const card = dark ? "rgba(255,255,255,0.07)" : "rgba(255,255,255,0.5)";
   const edge = dark ? "rgba(255,255,255,0.12)" : "rgba(0,0,0,0.08)";
   const t = "background 0.6s ease, color 0.6s ease, border-color 0.6s ease";
   const c = { ink, dim, header, card, edge, t };

   return (
      <Box
         w={{ base: "250px", sm: "270px" }}
         borderRadius="20px"
         p="2.5"
         bg={windowTint}
         backdropFilter="blur(28px) saturate(1.4)"
         borderWidth="1px"
         borderColor={edge}
         boxShadow="0 30px 60px -20px rgba(0,0,0,0.5)"
         transition={t}
      >
         <Stack gap="2">
            <PanelCard c={c}
               title={<Text as="span" fontSize="20px" color={ink} transition={t}>98%</Text>}
               right={
                  <Flex align="center" gap="1" fontSize="12px" color={dim}>
                     <IconBolt size={12} /> Charging
                  </Flex>
               }
            />
            <PanelCard c={c} title="Charge History" right={<Text fontSize="11px" color={dim}>3 Hours</Text>}>
               <Flex align="flex-end" gap="3px" h="54px">
                  {BARS.map((v, i) => (
                     <Box
                        key={i}
                        flex="1"
                        h={`${v}%`}
                        borderRadius="2px"
                        bg={i >= CHARGE_FROM ? preset.charge : preset.graph}
                        transition={`background 0.6s ease ${i * 25}ms`}
                     />
                  ))}
               </Flex>
            </PanelCard>
            <PanelCard c={c} title="Power Metrics">
               <PanelRow c={c} k="Wattage" v="25.2 W" />
               <PanelRow c={c} k="Voltage" v="12.8 V" />
               <PanelRow c={c} k="Amperage" v="2.0 A" />
            </PanelCard>
            <PanelCard c={c} title="Battery Health">
               <PanelRow c={c} k="Cycle Count" v="412" />
               <PanelRow c={c} k="Health" v="87.1%" />
            </PanelCard>
         </Stack>
      </Box>
   );
}

function Playground() {
   const s = useSurface();
   const ref = useRef(null);
   const inView = useInView(ref, { margin: "-25% 0px" });
   const reduce = useReducedMotion();
   const [index, setIndex] = useState(0);
   const [touched, setTouched] = useState(false);

   useEffect(() => {
      if (!inView || touched || reduce) return;
      const id = setInterval(() => setIndex((i) => (i + 1) % PRESETS.length), 2400);
      return () => clearInterval(id);
   }, [inView, touched, reduce]);

   const pick = (i) => {
      setTouched(true);
      setIndex(i);
   };

   return (
      <Box
         ref={ref}
         bg={s.card}
         borderRadius="28px"
         borderWidth="1px"
         borderColor={s.border}
         overflow="hidden"
      >
         <Grid
            templateColumns={{ base: "1fr", md: "1fr 1.1fr" }}
            templateAreas={{ base: '"text" "panel" "chips"', md: '"text panel" "chips panel"' }}
            templateRows={{ md: "1fr 1fr" }}
         >
               <Stack gap="2" gridArea="text" p={{ base: "6", md: "10" }} pb={{ base: "6", md: "3" }} justifyContent={{ md: "flex-end" }}>
                  <Text as="h3" fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" letterSpacing="-0.02em" color={s.text}>
                     Try a few presets
                  </Text>
                  <Text color={s.muted} lineHeight="1.6">
                     These come straight from the app. Tap one to see the panel change. From
                     there you can tweak everything: window tint, card corners, borders, glow,
                     chart colors and the menu bar icon down to its font weight.
                  </Text>
               </Stack>
               <Flex gridArea="chips" alignContent="flex-start" wrap="wrap" gap="2" p={{ base: "6", md: "10" }} pt={{ base: "6", md: "3" }} role="radiogroup" aria-label="Appearance presets">
                  {PRESETS.map((p, i) => {
                     const active = i === index;
                     return (
                        <Box
                           as="button"
                           key={p.name}
                           role="radio"
                           aria-checked={active}
                           onClick={() => pick(i)}
                           display="flex"
                           alignItems="center"
                           gap="2"
                           px="3.5"
                           py="2"
                           borderRadius="full"
                           fontSize="sm"
                           fontWeight="medium"
                           cursor="pointer"
                           borderWidth="1px"
                           borderColor={active ? s.text : s.border}
                           bg={active ? s.text : "transparent"}
                           color={active ? s.page : s.text}
                           transition="all 0.25s"
                           _hover={{ borderColor: active ? s.text : s.borderStrong }}
                        >
                           <Box
                              aria-hidden
                              w="14px"
                              h="14px"
                              borderRadius="4px"
                              flexShrink="0"
                              style={{ background: `linear-gradient(135deg, ${p.graph} 50%, ${p.charge} 50%)` }}
                           />
                           {p.name}
                        </Box>
                     );
                  })}
               </Flex>

            <Flex
               gridArea="panel"
               align="center"
               justify="center"
               py={{ base: "10", md: "14" }}
               px="4"
               minH={{ base: "460px", md: "540px" }}
               className="wallpaper"
               position="relative"
            >
               <AppPanel preset={PRESETS[index]} />
            </Flex>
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
            sub="Fourteen presets to start from, and every color, corner and border is yours to change. Save your own looks and switch any time."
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
