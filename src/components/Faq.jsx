import { Box, Container, Flex, Link, Stack, Text } from "@chakra-ui/react";
import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import { IconPlus } from "@tabler/icons-react";
import { useSurface } from "@/lib/useTheme";
import { BUG_REPORT_URL, FEATURE_REQUEST_URL, PRIVACY_URL } from "@/lib/links";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Features";

const MotionDiv = motion.div;

function A({ href, children }) {
   const s = useSurface();
   return (
      <Link href={href} target="_blank" rel="noreferrer" color={s.text} textDecoration="underline" textUnderlineOffset="3px">
         {children}
      </Link>
   );
}

const QUESTIONS = [
   {
      q: "What do I need to run it?",
      a: "A Mac laptop running macOS 27 or later. Cell Powered is built for the latest macOS and its Liquid Glass design.",
   },
   {
      q: "How much does it cost?",
      a: "Every feature is free for 7 days, no account needed. After that, a one-time lifetime license keeps it unlocked. You can buy one right from the app.",
   },
   {
      q: "Can I move my license to a new Mac?",
      a: "Yes. Deactivate it in Settings under License to free up an activation, then enter the same key on your new Mac.",
   },
   {
      q: "How do updates work?",
      a: "The app checks for new versions on its own and lets you know when one is ready. Installing takes one click.",
   },
   {
      q: "Does it work with widgets and Shortcuts?",
      a: "Yes. Add the Battery widget to your desktop or Notification Center, or put the battery control in Control Center or the menu bar. Shortcuts gets actions for battery level, charging state, time remaining, health and Bluetooth device batteries, and any notification can run a shortcut of your choosing.",
   },
   {
      q: "Does it show my AirPods and keyboard batteries?",
      a: "Turn on Bluetooth Devices in General settings to see connected AirPods, Beats, Magic Keyboard, Mouse and Trackpad in the window, and optionally as their own menu bar items.",
   },
   {
      q: "Does it collect my data?",
      a: (
         <>
            Your battery history is stored on your Mac and stays there. The app only goes online to
            check for updates and to verify your license. Read the <A href={PRIVACY_URL}>privacy policy</A>.
         </>
      ),
   },
   {
      q: "I found a bug, or I have an idea.",
      a: (
         <>
            Please share it. You can <A href={BUG_REPORT_URL}>report a bug</A> or{" "}
            <A href={FEATURE_REQUEST_URL}>request a feature</A> on GitHub, or use the links in the app's
            About settings.
         </>
      ),
   },
];

function Item({ q, a, open, onToggle, id }) {
   const s = useSurface();
   return (
      <Box bg={s.card} borderRadius="20px" borderWidth="1px" borderColor={open ? s.borderStrong : s.border} transition="border-color 0.2s">
         <Flex
            as="button"
            w="full"
            textAlign="start"
            align="center"
            justify="space-between"
            gap="4"
            px={{ base: "5", md: "6" }}
            py="5"
            cursor="pointer"
            onClick={onToggle}
            aria-expanded={open}
            aria-controls={id}
         >
            <Text fontWeight="semibold" fontSize={{ base: "md", md: "lg" }} color={s.text}>
               {q}
            </Text>
            <MotionDiv animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.25 }} style={{ display: "flex", flexShrink: 0 }}>
               <IconPlus size={18} color="currentColor" />
            </MotionDiv>
         </Flex>
         <AnimatePresence initial={false}>
            {open && (
               <MotionDiv
                  id={id}
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ overflow: "hidden" }}
               >
                  <Text px={{ base: "5", md: "6" }} pb="5" color={s.muted} lineHeight="1.65" maxW="42rem">
                     {a}
                  </Text>
               </MotionDiv>
            )}
         </AnimatePresence>
      </Box>
   );
}

export function Faq() {
   const [open, setOpen] = useState(0);
   return (
      <Container maxW="3xl" position="relative" py={{ base: "16", md: "24" }} px={{ base: "4", md: "6" }}>
         <SectionHeading id="faq" title="Questions." />
         <Reveal>
            <Stack gap="3">
               {QUESTIONS.map((item, i) => (
                  <Item
                     key={item.q}
                     id={`faq-${i}`}
                     {...item}
                     open={open === i}
                     onToggle={() => setOpen(open === i ? -1 : i)}
                  />
               ))}
            </Stack>
         </Reveal>
      </Container>
   );
}
