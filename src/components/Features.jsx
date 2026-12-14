import { Box, Container, Flex, Grid, Stack, Text } from "@chakra-ui/react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useMemo, useRef, useState } from "react";
import { useColorMode } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";
import { PRESETS } from "@/lib/presetData";
import { resolvePanelTheme } from "@/lib/panelTheme";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import { Segmented } from "./Segmented";
import {
   PanelThemeProvider,
   PanelWindow,
   PercentCard,
   SourceCard,
   PowerCard,
   HistoryCard,
   HealthCard,
   MessagesCard,
} from "./app/Panel";
import { HISTORY_BARS } from "./app/panelData";
import { Popup } from "./app/Popup";
import { MenuBarIcon, ICON_WEIGHTS } from "./app/MenuBarIcon";

const MotionDiv = motion.div;
const ease = [0.16, 1, 0.3, 1];

export function SectionHeading({ title, sub, id }) {
   const s = useSurface();
   return (
      <Reveal>
         <Stack id={id} gap="4" align="center" textAlign="center" mb={{ base: "10", md: "14" }} px="2">
            <Text
               as="h2"
               fontSize={{ base: "34px", sm: "44px", md: "52px" }}
               fontWeight="extrabold"
               fontStretch="extra-expanded"
               lineHeight="1.08"
               letterSpacing="-0.03em"
               color={s.text}
               maxW="44rem"
            >
               {title}
            </Text>
            {sub && (
               <Text fontSize={{ base: "md", md: "lg" }} color={s.muted} maxW="36rem" lineHeight="1.6">
                  {sub}
               </Text>
            )}
         </Stack>
      </Reveal>
   );
}

function CardText({ title, children }) {
   const s = useSurface();
   return (
      <Stack gap="2" position="relative">
         <Text as="h3" fontSize={{ base: "xl", md: "2xl" }} fontWeight="bold" letterSpacing="-0.02em" color={s.text}>
            {title}
         </Text>
         <Text color={s.muted} lineHeight="1.6" maxW="30rem">
            {children}
         </Text>
      </Stack>
   );
}

// A patch of desktop wallpaper for the app's pieces to sit on.
// clip-path, not just overflow: hidden, because Safari and Chrome let
// backdrop-filter children paint past rounded corners.
export function Stage({ children, minH = "240px", align = "center", radius = "20px", ...rest }) {
   return (
      <Flex
         className="wallpaper"
         borderRadius={radius}
         style={{ clipPath: `inset(0 round ${radius})` }}
         align={align}
         justify="center"
         minH={minH}
         p={{ base: "4", md: "6" }}
         position="relative"
         overflow="hidden"
         {...rest}
      >
         {children}
      </Flex>
   );
}

function useDefaultTheme() {
   const { colorMode } = useColorMode();
   return useMemo(() => resolvePanelTheme(PRESETS[0], colorMode === "dark" ? "dark" : "light"), [colorMode]);
}

function useLive(ref) {
   const inView = useInView(ref, { margin: "-15% 0px" });
   const reduce = useReducedMotion();
   return inView && !reduce;
}

function LiveCard() {
   const ref = useRef(null);
   const live = useLive(ref);
   const [watts, setWatts] = useState(-12.4);
   useEffect(() => {
      if (!live) return;
      const id = setInterval(() => setWatts(-12.4 + (Math.random() - 0.5) * 2.4), 1400);
      return () => clearInterval(id);
   }, [live]);

   return (
      <SpotlightCard ref={ref} p={{ base: "5", md: "7" }} h="full">
         <Grid templateColumns={{ base: "minmax(0, 1fr)", lg: "1fr 1.1fr" }} gap={{ base: "5", md: "7" }} alignItems="center" h="full">
            <Box px={{ base: "1", md: "0" }}>
               <CardText title="Live charge and power">
                  Your percentage and whether you're charging, plus wattage, system power,
                  voltage and amperage. Updated as it happens.
               </CardText>
            </Box>
            <Stage minH="300px">
               <PanelWindow style={{ width: 268, maxWidth: "100%", fontSize: "13.5px" }}>
                  <PercentCard />
                  <PowerCard watts={watts} volts={12.3 + (watts + 12.4) * 0.02} />
               </PanelWindow>
            </Stage>
         </Grid>
      </SpotlightCard>
   );
}

const TIMEFRAMES = ["30 min", "1 hr", "3 hrs", "12 hrs", "1 day", "3 days"];

function barsFor(index) {
   if (index === 2) return HISTORY_BARS;
   // A different but believable curve per time frame.
   return HISTORY_BARS.map((v, i) => {
      const wave = Math.sin((i + index * 3) / (2 + index * 0.6)) * (6 + index * 3);
      return Math.max(14, Math.min(100, Math.round(v - index * 4 + wave)));
   });
}

function HistoryFeature() {
   const [tf, setTf] = useState(2);
   const bars = useMemo(() => barsFor(tf), [tf]);
   return (
      <SpotlightCard p={{ base: "5", md: "7" }} h="full">
         <Stack gap="5" h="full" justify="space-between">
            <Box px={{ base: "1", md: "0" }}>
               <CardText title="History at a glance">
                  See how your charge has changed, from the last 10 minutes to the last 3 days.
                  Tap the time frame to switch it.
               </CardText>
            </Box>
            <Stage minH="210px">
               <PanelWindow style={{ width: "100%", maxWidth: 268, fontSize: "13.5px" }}>
                  <HistoryCard bars={bars} timeframe={TIMEFRAMES[tf]} onTimeframe={() => setTf((tf + 1) % TIMEFRAMES.length)} />
               </PanelWindow>
            </Stage>
         </Stack>
      </SpotlightCard>
   );
}

function HealthFeature() {
   return (
      <SpotlightCard p={{ base: "5", md: "7" }} h="full">
         <Stack gap="5" h="full" justify="space-between">
            <Box px={{ base: "1", md: "0" }}>
               <CardText title="Battery health">
                  Cycle count, health and temperature, with a message when something needs a look.
               </CardText>
            </Box>
            <Stage minH="210px">
               <PanelWindow style={{ width: "100%", maxWidth: 268, fontSize: "13.5px" }}>
                  <HealthCard />
                  <MessagesCard />
               </PanelWindow>
            </Stage>
         </Stack>
      </SpotlightCard>
   );
}

// Real alert titles and lines from the app's NotificationType.
const ALERTS = [
   { title: "Low Battery", message: "Plug in soon.", pct: 20 },
   { title: "Upper Threshold", message: "80% reached.", pct: 80, charging: true },
   { title: "Fully Charged", message: "You're all set.", pct: 100, charging: true },
   { title: "Low Power Mode Enabled", message: "System optimized for energy efficiency.", pct: 18 },
   { title: "Charging Paused", message: "Optimized charging may be on.", pct: 80, charging: true },
];

function AlertsFeature() {
   const ref = useRef(null);
   const live = useLive(ref);
   const [i, setI] = useState(0);
   useEffect(() => {
      if (!live) return;
      const id = setInterval(() => setI((n) => (n + 1) % ALERTS.length), 3000);
      return () => clearInterval(id);
   }, [live]);
   const a = ALERTS[i];

   return (
      <SpotlightCard ref={ref} p={{ base: "5", md: "7" }} h="full">
         <Grid templateColumns={{ base: "minmax(0, 1fr)", lg: "1fr 1.25fr" }} gap={{ base: "5", md: "7" }} alignItems="center" h="full">
            <Box px={{ base: "1", md: "0" }}>
               <CardText title="Alerts you choose">
                  Low battery, a charge level you pick, fully charged, charging paused, Low Power
                  Mode and updates. Each one is a quick glass banner you can dismiss.
               </CardText>
            </Box>
            <Stage minH="190px" align="flex-start" p="0" pt="0" px="0">
               <Box w="full">
                  <FakeMenuBar />
                  <Flex justify="center" px="3" pt="6" pb="8">
                     <AnimatePresence mode="popLayout" initial={false}>
                        <MotionDiv
                           key={i}
                           initial={{ opacity: 0, y: -28, scale: 0.94 }}
                           animate={{ opacity: 1, y: 0, scale: 1 }}
                           exit={{ opacity: 0, y: -18, scale: 0.94 }}
                           transition={{ duration: 0.55, ease }}
                           style={{ maxWidth: "100%" }}
                        >
                           <Popup {...a} style={{ fontSize: "12.5px", maxWidth: "100%" }} />
                        </MotionDiv>
                     </AnimatePresence>
                  </Flex>
               </Box>
            </Stage>
         </Grid>
      </SpotlightCard>
   );
}

function FakeMenuBar({ children, h = "30px", fontSize = "13px" }) {
   return (
      <Flex
         w="full"
         h={h}
         px="4"
         align="center"
         justify="flex-end"
         gap="4"
         color="white"
         fontSize={fontSize}
         fontWeight="medium"
         bg="rgba(20,16,50,0.35)"
         backdropFilter="blur(20px)"
         flexShrink="0"
      >
         {children}
         <Text>9:41 PM</Text>
      </Flex>
   );
}

function MenuBarFeature() {
   const s = useSurface();
   const [metric, setMetric] = useState("percent");
   const [weight, setWeight] = useState("Bold");
   const [colors, setColors] = useState("dynamic");
   const [charging, setCharging] = useState(false);
   const [pct, setPct] = useState(82);

   return (
      <SpotlightCard p={{ base: "5", md: "7" }} h="full">
         <Grid templateColumns={{ base: "minmax(0, 1fr)", lg: "1fr 1.2fr" }} gap={{ base: "6", md: "8" }} alignItems="center">
            <Stack gap="5" px={{ base: "1", md: "0" }}>
               <CardText title="A menu bar icon that's yours">
                  Show the percentage or time left, pick the font weight, and choose colors that
                  react to your charge or stay put. Try it.
               </CardText>
               <Stack gap="3">
                  <Segmented
                     label="Shows"
                     value={metric}
                     onChange={setMetric}
                     options={[
                        { value: "percent", label: "Percent" },
                        { value: "time", label: "Time left" },
                     ]}
                  />
                  <Segmented
                     label="Weight"
                     value={weight}
                     onChange={setWeight}
                     options={ICON_WEIGHTS.filter((w) => ["Regular", "Bold", "Heavy"].includes(w)).map((w) => ({ value: w, label: w }))}
                  />
                  <Segmented
                     label="Colors"
                     value={colors}
                     onChange={setColors}
                     options={[
                        { value: "dynamic", label: "Dynamic" },
                        { value: "static", label: "Static" },
                     ]}
                  />
                  <Segmented
                     label="Power"
                     value={charging ? "on" : "off"}
                     onChange={(v) => setCharging(v === "on")}
                     options={[
                        { value: "off", label: "Battery" },
                        { value: "on", label: "Charging" },
                     ]}
                  />
                  <Flex align="center" gap="3">
                     <Text fontSize="sm" color={s.muted} w="60px" flexShrink="0">
                        Charge
                     </Text>
                     <input
                        type="range"
                        min="5"
                        max="100"
                        value={pct}
                        onChange={(e) => setPct(+e.target.value)}
                        aria-label="Charge level"
                        className="range"
                        style={{ flex: 1, minWidth: 0 }}
                     />
                     <Text fontSize="sm" color={s.text} w="40px" textAlign="end" fontVariantNumeric="tabular-nums">
                        {pct}%
                     </Text>
                  </Flex>
               </Stack>
            </Stack>
            <Stage minH={{ base: "190px", md: "260px" }} align="flex-start" p="0">
               <Box w="full">
                  <FakeMenuBar h="52px" fontSize="18px">
                     <MenuBarIcon pct={pct} height={22} charging={charging} weight={weight} metric={metric} colors={colors} cutout="#3b2f8a" />
                  </FakeMenuBar>
                  <Flex justify="flex-end" px={{ base: "3", md: "5" }} pt="2" pb="5">
                     <PanelWindow style={{ width: 250, maxWidth: "100%", fontSize: "13px" }}>
                        <PercentCard pct={pct} state={charging ? "charging" : "draining"} />
                        <SourceCard state={charging ? "charging" : "draining"} />
                     </PanelWindow>
                  </Flex>
               </Box>
            </Stage>
         </Grid>
      </SpotlightCard>
   );
}

export function Features() {
   const theme = useDefaultTheme();
   return (
      <Container maxW="5xl" position="relative" py={{ base: "16", md: "24" }} px={{ base: "4", md: "6" }}>
         <SectionHeading
            id="features"
            title="Everything about your battery."
            sub="Cell Powered lives in your menu bar. Click it any time for a full picture of your Mac's power. These are the app's real cards, rebuilt for the web."
         />
         <PanelThemeProvider theme={theme}>
            <Grid templateColumns={{ base: "minmax(0, 1fr)", md: "repeat(6, minmax(0, 1fr))" }} gap={{ base: "4", md: "5" }}>
               <Reveal className="span-6">
                  <LiveCard />
               </Reveal>
               <Reveal className="span-3">
                  <HistoryFeature />
               </Reveal>
               <Reveal delay={0.08} className="span-3">
                  <HealthFeature />
               </Reveal>
               <Reveal className="span-6">
                  <AlertsFeature />
               </Reveal>
               <Reveal className="span-6">
                  <MenuBarFeature />
               </Reveal>
            </Grid>
         </PanelThemeProvider>
      </Container>
   );
}
