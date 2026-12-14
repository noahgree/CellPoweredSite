import { Box, Container, Flex, Grid, Image, Stack, Text } from "@chakra-ui/react";
import { AnimatePresence, motion, useInView, useReducedMotion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import { IconBolt, IconClock, IconTemperature, IconRefresh } from "@tabler/icons-react";
import { useColorMode, useColorModeValue } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";
import { Reveal } from "./Reveal";
import { SpotlightCard } from "./SpotlightCard";
import iconDark from "@/assets/iconDark.webp";
import iconLight from "@/assets/iconLight.webp";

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

// Small rounded panel that echoes the cards inside the real app.
function MiniPanel({ children, ...rest }) {
   const bg = useColorModeValue("#f4f4f6", "#0f1012");
   const s = useSurface();
   return (
      <Box bg={bg} borderRadius="18px" borderWidth="1px" borderColor={s.border} p={{ base: "4", md: "5" }} {...rest}>
         {children}
      </Box>
   );
}

function useTicker(active, base, spread, ms = 1300) {
   const [v, setV] = useState(base);
   useEffect(() => {
      if (!active) return;
      const id = setInterval(() => setV(base + (Math.random() - 0.5) * spread), ms);
      return () => clearInterval(id);
   }, [active, base, spread, ms]);
   return v;
}

function StatRow({ label, value, icon }) {
   const s = useSurface();
   return (
      <Flex justify="space-between" align="center" py="1.5" fontSize={{ base: "sm", md: "md" }}>
         <Flex align="center" gap="2" color={s.muted}>
            {icon}
            {label}
         </Flex>
         <Text fontVariantNumeric="tabular-nums" color={s.text} fontWeight="medium">
            {value}
         </Text>
      </Flex>
   );
}

function LiveCard() {
   const s = useSurface();
   const ref = useRef(null);
   const inView = useInView(ref, { margin: "-20% 0px" });
   const reduce = useReducedMotion();
   const live = inView && !reduce;
   const watts = useTicker(live, -28.4, 3.2);
   const volts = 12.1 + (watts + 28.4) * 0.01;
   const amps = watts / volts;
   const orange = useColorModeValue("#e8890b", "#ff9f0a");
   const track = useColorModeValue("rgba(0,0,0,0.07)", "rgba(255,255,255,0.08)");

   return (
      <SpotlightCard ref={ref} p={{ base: "6", md: "8" }} h="full">
         <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={{ base: "6", md: "8" }} alignItems="center" h="full">
            <CardText title="Live charge and power">
               Percentage, time remaining, wattage in and out, and what your charger is
               really delivering. Updated as it happens.
            </CardText>
            <MiniPanel>
               <Flex justify="space-between" align="baseline" mb="3">
                  <Text fontSize="3xl" fontWeight="bold" color={s.text} fontVariantNumeric="tabular-nums">
                     97%
                  </Text>
                  <Flex align="center" gap="1" fontSize="sm" color={s.muted}>
                     <IconBolt size={14} />
                     Draining
                  </Flex>
               </Flex>
               <Box h="8px" borderRadius="full" bg={track} overflow="hidden" mb="4">
                  <MotionDiv
                     initial={{ width: "0%" }}
                     whileInView={{ width: "97%" }}
                     viewport={{ once: true }}
                     transition={{ duration: 1.4, ease }}
                     style={{ height: "100%", borderRadius: 999, background: orange }}
                  />
               </Box>
               <StatRow label="Time to empty" value="3h 41m" icon={<IconClock size={15} />} />
               <StatRow label="Wattage" value={`${watts.toFixed(1)} W`} />
               <StatRow label="Voltage" value={`${volts.toFixed(1)} V`} />
               <StatRow label="Amperage" value={`${amps.toFixed(1)} A`} />
            </MiniPanel>
         </Grid>
      </SpotlightCard>
   );
}

const HISTORY = [92, 88, 84, 79, 75, 70, 66, 61, 57, 52, 48, 55, 63, 71, 78, 85, 91, 96, 99, 98];
const CHARGING_FROM = 11;

function HistoryCard() {
   const orange = useColorModeValue("#e8890b", "#ff9f0a");
   const green = useColorModeValue("#28a745", "#30d158");
   const s = useSurface();
   return (
      <SpotlightCard p={{ base: "6", md: "8" }} h="full">
         <Stack gap="6" h="full" justify="space-between">
            <CardText title="History at a glance">
               See how your charge and power use have changed over hours or days.
            </CardText>
            <MiniPanel>
               <Flex align="flex-end" gap={{ base: "4px", md: "5px" }} h="110px">
                  {HISTORY.map((v, i) => (
                     <MotionDiv
                        key={i}
                        initial={{ scaleY: 0 }}
                        whileInView={{ scaleY: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, ease, delay: 0.15 + i * 0.035 }}
                        style={{
                           flex: 1,
                           height: `${v}%`,
                           transformOrigin: "bottom",
                           borderRadius: 3,
                           background: i >= CHARGING_FROM ? green : orange,
                        }}
                     />
                  ))}
               </Flex>
               <Flex justify="space-between" mt="2" fontSize="xs" color={s.faint}>
                  <Text>6 PM</Text>
                  <Text>9 PM</Text>
               </Flex>
            </MiniPanel>
         </Stack>
      </SpotlightCard>
   );
}

function HealthCard() {
   const s = useSurface();
   const pink = useColorModeValue("#e0306b", "#ff375f");
   const track = useColorModeValue("rgba(0,0,0,0.07)", "rgba(255,255,255,0.08)");
   const r = 44;
   const c = 2 * Math.PI * r;
   const health = 0.871;

   return (
      <SpotlightCard p={{ base: "6", md: "8" }} h="full">
         <Stack gap="6" h="full" justify="space-between">
            <CardText title="Battery health">
               Capacity, cycle count and temperature, with a heads-up when something looks off.
            </CardText>
            <MiniPanel>
               <Flex align="center" gap="4" mb="4">
                  <Box position="relative" boxSize="88px" flexShrink="0">
                     <svg viewBox="0 0 104 104" width="88" height="88" style={{ transform: "rotate(-90deg)" }}>
                        <circle cx="52" cy="52" r={r} fill="none" stroke={track} strokeWidth="9" />
                        <motion.circle
                           cx="52"
                           cy="52"
                           r={r}
                           fill="none"
                           stroke={pink}
                           strokeWidth="9"
                           strokeLinecap="round"
                           strokeDasharray={c}
                           initial={{ strokeDashoffset: c }}
                           whileInView={{ strokeDashoffset: c * (1 - health) }}
                           viewport={{ once: true }}
                           transition={{ duration: 1.6, ease }}
                        />
                     </svg>
                     <Flex position="absolute" inset="0" align="center" justify="center">
                        <Text fontSize="lg" fontWeight="bold" color={s.text}>
                           87%
                        </Text>
                     </Flex>
                  </Box>
                  <Box minW="0">
                     <Text fontWeight="semibold" color={s.text}>Normal</Text>
                     <Text fontSize="sm" color={s.muted}>of original capacity</Text>
                  </Box>
               </Flex>
               <Grid templateColumns="repeat(2, 1fr)" gap="3" fontSize="sm">
                  <Box>
                     <Flex align="center" gap="1.5" color={s.muted}>
                        <IconRefresh size={14} /> Cycles
                     </Flex>
                     <Text color={s.text} fontWeight="semibold" fontSize="md">412</Text>
                  </Box>
                  <Box>
                     <Flex align="center" gap="1.5" color={s.muted}>
                        <IconTemperature size={14} /> Temp
                     </Flex>
                     <Text color={s.text} fontWeight="semibold" fontSize="md">89.6°F</Text>
                  </Box>
               </Grid>
            </MiniPanel>
         </Stack>
      </SpotlightCard>
   );
}

const ALERTS = [
   { title: "Low Battery", body: "20% left. Time to find a charger." },
   { title: "Threshold: 80%", body: "Your Mac reached 80%. Good time to unplug." },
   { title: "Charge State: Charging", body: "Connected to a 96 W adapter." },
   { title: "Power Mode Status Change", body: "Low Power Mode is now on." },
];

function NotificationsCard() {
   const s = useSurface();
   const { colorMode } = useColorMode();
   const ref = useRef(null);
   const inView = useInView(ref, { margin: "-20% 0px" });
   const reduce = useReducedMotion();
   const [index, setIndex] = useState(0);
   const toastBg = useColorModeValue("rgba(255,255,255,0.96)", "rgba(42,44,48,0.96)");

   useEffect(() => {
      if (!inView || reduce) return;
      const id = setInterval(() => setIndex((i) => (i + 1) % ALERTS.length), 2600);
      return () => clearInterval(id);
   }, [inView, reduce]);

   const visible = [0, 1, 2].map((k) => ({ ...ALERTS[(index + k) % ALERTS.length], key: (index + k) % ALERTS.length, depth: k }));

   return (
      <SpotlightCard ref={ref} p={{ base: "6", md: "8" }} h="full">
         <Grid templateColumns={{ base: "1fr", md: "1fr 1fr" }} gap={{ base: "6", md: "8" }} alignItems="center" h="full">
            <CardText title="Alerts that are worth it">
               Pick the moments you care about: low battery, a charge level you set,
               plugging in, or Low Power Mode switching on. Nothing else.
            </CardText>
            <MiniPanel position="relative" h="190px" overflow="hidden">
               <AnimatePresence initial={false}>
                  {visible
                     .slice()
                     .reverse()
                     .map((a) => (
                        <MotionDiv
                           key={a.key}
                           layout
                           initial={{ opacity: 0, y: -30, scale: 1.04 }}
                           animate={{
                              opacity: a.depth === 0 ? 1 : a.depth === 1 ? 0.75 : 0.45,
                              y: a.depth * 12,
                              scale: 1 - a.depth * 0.05,
                           }}
                           exit={{ opacity: 0, y: 50, scale: 0.85 }}
                           transition={{ duration: 0.55, ease }}
                           style={{ position: "absolute", left: 16, right: 16, top: 56, zIndex: 10 - a.depth }}
                        >
                           <Flex
                              gap="3"
                              align="center"
                              p="3"
                              borderRadius="16px"
                              bg={toastBg}
                              backdropFilter="blur(20px)"
                              borderWidth="1px"
                              borderColor={s.border}
                              boxShadow="0 10px 30px -12px rgba(0,0,0,0.35)"
                           >
                              <Flex gap="3" align="center" minW="0" opacity={a.depth === 0 ? 1 : 0} transition="opacity 0.3s">
                              <Image src={colorMode === "dark" ? iconDark : iconLight} alt="" boxSize="36px" flexShrink="0" />
                              <Box minW="0">
                                 <Text fontSize="sm" fontWeight="semibold" color={s.text} truncate>
                                    {a.title}
                                 </Text>
                                 <Text fontSize="sm" color={s.muted} truncate>
                                    {a.body}
                                 </Text>
                              </Box>
                              </Flex>
                           </Flex>
                        </MotionDiv>
                     ))}
               </AnimatePresence>
            </MiniPanel>
         </Grid>
      </SpotlightCard>
   );
}

export function Features() {
   return (
      <Container maxW="5xl" position="relative" py={{ base: "16", md: "24" }} px={{ base: "4", md: "6" }}>
         <SectionHeading
            id="features"
            title="Everything about your battery."
            sub="Cell Powered lives in your menu bar. Click it any time for a full picture of your Mac's power."
         />
         <Grid templateColumns={{ base: "1fr", md: "repeat(6, 1fr)" }} gap={{ base: "4", md: "5" }}>
            <Reveal className="span-4">
               <LiveCard />
            </Reveal>
            <Reveal delay={0.08} className="span-2">
               <HistoryCard />
            </Reveal>
            <Reveal className="span-2">
               <HealthCard />
            </Reveal>
            <Reveal delay={0.08} className="span-4">
               <NotificationsCard />
            </Reveal>
         </Grid>
      </Container>
   );
}
