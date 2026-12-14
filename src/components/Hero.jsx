import { Box, Button, Container, Stack, Text, Image } from "@chakra-ui/react";
import { motion, useMotionValue, useSpring, useTransform, useReducedMotion } from "framer-motion";
import { useEffect } from "react";
import { IconArrowDown } from "@tabler/icons-react";
import { useColorMode, useColorModeValue } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";
import { DOWNLOAD_URL } from "@/lib/links";
import { AppleIcon } from "./Icons";
import iconDark from "@/assets/iconDark.webp";
import iconLight from "@/assets/iconLight.webp";

const MotionDiv = motion.div;
const ease = [0.16, 1, 0.3, 1];

const item = {
   hidden: { opacity: 0, y: 14 },
   show: { opacity: 1, y: 0, transition: { duration: 0.6, ease } },
};
const stagger = {
   hidden: {},
   show: { transition: { staggerChildren: 0.08, delayChildren: 0.1 } },
};

export function Background() {
   const blobA = useColorModeValue("#34c759", "#30d158");
   const blobB = useColorModeValue("#32ade6", "#40c8e0");
   const blobC = useColorModeValue("#bf5af2", "#bf5af2");
   const strength = useColorModeValue(0.3, 0.24);

   // Soft color fields drawn as gradients, so the page never runs a live blur
   // filter while scrolling. Only transform animates.
   const blob = (color, size, pos, anim, dur) => (
      <MotionDiv
         aria-hidden
         animate={anim}
         transition={{ duration: dur, repeat: Infinity, ease: "easeInOut" }}
         style={{
            position: "absolute",
            ...pos,
            width: size,
            height: size,
            background: `radial-gradient(closest-side, ${color}, transparent)`,
            opacity: strength,
            willChange: "transform",
         }}
      />
   );

   return (
      <Box position="fixed" inset="0" pointerEvents="none" overflow="hidden" zIndex="0">
         {blob(blobA, "min(60rem, 150vw)", { top: "-30rem", left: "-26rem" }, { x: [0, 30, 0], y: [0, 24, 0] }, 18)}
         {blob(blobB, "min(58rem, 150vw)", { bottom: "-32rem", right: "-26rem" }, { x: [0, -24, 0], y: [0, -20, 0] }, 20)}
         {blob(blobC, "min(36rem, 100vw)", { top: "35%", right: "-20rem" }, { x: [0, -16, 0], y: [0, 30, 0] }, 24)}
      </Box>
   );
}

// The app icon leans toward the pointer, like it is sitting on a desk under a lamp.
function TiltingIcon() {
   const { colorMode } = useColorMode();
   const reduce = useReducedMotion();
   const mx = useMotionValue(0);
   const my = useMotionValue(0);
   const rx = useSpring(useTransform(my, [-1, 1], [14, -14]), { stiffness: 120, damping: 14 });
   const ry = useSpring(useTransform(mx, [-1, 1], [-18, 18]), { stiffness: 120, damping: 14 });
   const shine = useTransform([mx, my], ([x, y]) => `${50 + x * 30}% ${30 + y * 30}%`);

   useEffect(() => {
      if (reduce) return;
      const onMove = (e) => {
         mx.set((e.clientX / window.innerWidth) * 2 - 1);
         my.set((e.clientY / window.innerHeight) * 2 - 1);
      };
      window.addEventListener("pointermove", onMove);
      return () => window.removeEventListener("pointermove", onMove);
   }, [mx, my, reduce]);

   return (
      <MotionDiv
         initial={{ opacity: 0, y: 24, scale: 0.9, rotate: -6 }}
         animate={{ opacity: 1, y: 0, scale: 1, rotate: 5 }}
         transition={{ duration: 0.9, ease, delay: 0.05 }}
         style={{ perspective: 600 }}
      >
         <MotionDiv style={{ rotateX: rx, rotateY: ry, transformStyle: "preserve-3d", position: "relative" }}>
            <Image
               src={colorMode === "dark" ? iconDark : iconLight}
               alt="Cell Powered app icon"
               boxSize={{ base: "112px", sm: "150px" }}
               draggable={false}
               filter="drop-shadow(0 24px 30px rgba(0,0,0,0.28))"
            />
            <MotionDiv
               aria-hidden
               style={{
                  position: "absolute",
                  inset: "8%",
                  borderRadius: "24%",
                  pointerEvents: "none",
                  mixBlendMode: "overlay",
                  background: "radial-gradient(circle at var(--p), rgba(255,255,255,0.55), transparent 55%)",
                  "--p": shine,
               }}
            />
         </MotionDiv>
      </MotionDiv>
   );
}

export function Hero() {
   const s = useSurface();
   const accentA = useColorModeValue("#28a745", "#30d158");
   const accentB = useColorModeValue("#1a9fd6", "#40c8e0");
   const ghostHover = useColorModeValue("blackAlpha.50", "whiteAlpha.100");

   return (
      <Container id="top" maxW="5xl" position="relative" pt={{ base: "32", md: "40" }} pb={{ base: "10", md: "16" }}>
         <MotionDiv variants={stagger} initial="hidden" animate="show">
            <Stack gap={{ base: "6", md: "7" }} align="center" textAlign="center">
               <TiltingIcon />

               <MotionDiv variants={item}>
                  <Text
                     as="h1"
                     fontSize={{ base: "44px", xs: "52px", sm: "68px", md: "84px" }}
                     fontWeight="extrabold"
                     fontStretch="extra-expanded"
                     lineHeight="1.05"
                     letterSpacing="-0.035em"
                     className="charge-text"
                     css={{
                        "--ink": s.text,
                        "--a": accentA,
                        "--b": accentB,
                     }}
                  >
                     Cell Powered
                  </Text>
               </MotionDiv>

               <MotionDiv variants={item}>
                  <Text
                     maxW="34rem"
                     fontSize={{ base: "lg", md: "xl" }}
                     lineHeight="1.55"
                     color={s.muted}
                     px={{ base: "2", sm: "0" }}
                  >
                     Charge, power draw, health and history, one click away in your
                     menu bar. Styled exactly the way you like it.
                  </Text>
               </MotionDiv>

               <MotionDiv variants={item}>
                  <Stack direction={{ base: "column", sm: "row" }} gap="3" align="center">
                     <MotionDiv
                        whileHover={{ y: -2 }}
                        whileTap={{ scale: 0.97 }}
                        transition={{ type: "spring", stiffness: 300, damping: 20 }}
                     >
                        <Button
                           as="a"
                           href={DOWNLOAD_URL}
                           size="xl"
                           rounded="full"
                           bg={s.text}
                           color={s.page}
                           px="7"
                           boxShadow="0 10px 30px -10px rgba(0,0,0,0.45)"
                           _hover={{ opacity: 0.9 }}
                        >
                           <AppleIcon size={16} />
                           Download for Mac
                        </Button>
                     </MotionDiv>
                     <Button
                        as="a"
                        href="#features"
                        size="xl"
                        rounded="full"
                        variant="ghost"
                        color={s.text}
                        _hover={{ bg: ghostHover }}
                     >
                        See what it does
                        <IconArrowDown size={16} />
                     </Button>
                  </Stack>
               </MotionDiv>

               <MotionDiv variants={item}>
                  <Text fontSize="sm" color={s.faint}>
                     Free for 7 days. Requires macOS 27 or later.
                  </Text>
               </MotionDiv>
            </Stack>
         </MotionDiv>
      </Container>
   );
}
