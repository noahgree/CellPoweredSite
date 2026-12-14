import { Box, Button, Container, Flex, Image, Link, Stack, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useColorMode } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";
import { DOWNLOAD_URL, RELEASES_URL, PRIVACY_URL, TERMS_URL, BUG_REPORT_URL } from "@/lib/links";
import { AppleIcon } from "./Icons";
import { Reveal } from "./Reveal";
import iconDark from "@/assets/iconDark.webp";
import iconLight from "@/assets/iconLight.webp";

const MotionDiv = motion.div;

export function Footer() {
   const s = useSurface();
   const { colorMode } = useColorMode();
   const year = new Date().getFullYear();

   const links = [
      { href: RELEASES_URL, label: "Release notes" },
      { href: BUG_REPORT_URL, label: "Report a bug" },
      { href: PRIVACY_URL, label: "Privacy" },
      { href: TERMS_URL, label: "Terms" },
   ];

   return (
      <Box as="footer" position="relative">
         <Container maxW="5xl" px={{ base: "4", md: "6" }} pt={{ base: "10", md: "16" }}>
            <Reveal>
               <Stack align="center" textAlign="center" gap="6" py={{ base: "14", md: "20" }}>
                  <MotionDiv
                     animate={{ y: [0, -8, 0] }}
                     transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                  >
                     <Image
                        src={colorMode === "dark" ? iconDark : iconLight}
                        alt=""
                        boxSize={{ base: "84px", md: "96px" }}
                        rotate="-4"
                        filter="drop-shadow(0 18px 24px rgba(0,0,0,0.25))"
                     />
                  </MotionDiv>
                  <Text
                     as="h2"
                     fontSize={{ base: "34px", sm: "44px", md: "56px" }}
                     fontWeight="extrabold"
                     fontStretch="extra-expanded"
                     letterSpacing="-0.03em"
                     lineHeight="1.08"
                     color={s.text}
                     maxW="40rem"
                  >
                     Know your battery.
                  </Text>
                  <Text color={s.muted} fontSize={{ base: "md", md: "lg" }} maxW="28rem">
                     Download Cell Powered and try every feature free for 7 days.
                  </Text>
                  <MotionDiv whileHover={{ y: -2 }} whileTap={{ scale: 0.97 }}>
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
               </Stack>
            </Reveal>

            <Flex
               direction={{ base: "column", sm: "row" }}
               justify="space-between"
               align={{ base: "center", sm: "center" }}
               gap="4"
               py="8"
               fontSize="sm"
               color={s.faint}
            >
               <Text>© {year} Cell Powered</Text>
               <Flex gap={{ base: "4", md: "6" }} wrap="wrap" justify="center">
                  {links.map((l) => (
                     <Link key={l.label} href={l.href} target="_blank" rel="noreferrer" color={s.faint} _hover={{ color: s.text }}>
                        {l.label}
                     </Link>
                  ))}
               </Flex>
            </Flex>
         </Container>
      </Box>
   );
}
