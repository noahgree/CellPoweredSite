import { Box, Flex, Text, Button, Container, Image, IconButton, HStack } from "@chakra-ui/react";
import { useEffect, useState } from "react";
import { IconMoonFilled, IconSunFilled } from "@tabler/icons-react";
import { useColorMode, useColorModeValue } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";
import { DOWNLOAD_URL } from "@/lib/links";
import { AppleIcon } from "./Icons";
import iconDark from "@/assets/iconDark.webp";
import iconLight from "@/assets/iconLight.webp";

const LINKS = [
   { href: "#features", label: "Features" },
   { href: "#themes", label: "Themes" },
   { href: "#faq", label: "FAQ" },
];

export function Island() {
   const s = useSurface();
   const { colorMode, toggleColorMode } = useColorMode();
   const [scrolled, setScrolled] = useState(false);

   useEffect(() => {
      const onScroll = () => setScrolled(window.scrollY > 24);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      return () => window.removeEventListener("scroll", onScroll);
   }, []);

   const bg = useColorModeValue(
      scrolled ? "rgba(255,255,255,0.82)" : "rgba(255,255,255,0.45)",
      scrolled ? "rgba(22,24,26,0.86)" : "rgba(255,255,255,0.05)"
   );
   const pillHover = useColorModeValue("blackAlpha.100", "whiteAlpha.200");

   return (
      <Container
         as="header"
         position="fixed"
         top={{ base: "3", md: "4" }}
         left="0"
         right="0"
         zIndex="1000"
         maxW="5xl"
         m="auto"
         px={{ base: "3", md: "6" }}
      >
         <Box
            borderRadius="full"
            borderWidth="1px"
            borderColor={s.border}
            bg={bg}
            backdropFilter="saturate(1.6) blur(24px)"
            boxShadow={scrolled ? "0 8px 30px rgba(0,0,0,0.12)" : "none"}
            transition="background 0.3s, box-shadow 0.3s"
         >
            <Flex align="center" justify="space-between" ps={{ base: "2", sm: "5" }} pe="2" py="2" gap="2">
               <Flex as="a" href="#top" align="center" gap="2.5" color={s.text} aria-label="Cell Powered home">
                  <Image
                     src={colorMode === "dark" ? iconDark : iconLight}
                     alt=""
                     boxSize={{ base: "34px", sm: "28px" }}
                  />
                  <Text
                     display={{ base: "none", sm: "block" }}
                     fontStretch="extra-expanded"
                     fontSize="md"
                     fontWeight="extrabold"
                     letterSpacing="-0.01em"
                  >
                     Cell Powered
                  </Text>
               </Flex>

               <HStack as="nav" gap="1" display={{ base: "none", md: "flex" }}>
                  {LINKS.map((l) => (
                     <Box
                        as="a"
                        key={l.href}
                        href={l.href}
                        px="3.5"
                        py="1.5"
                        borderRadius="full"
                        fontSize="sm"
                        fontWeight="medium"
                        color={s.muted}
                        transition="color 0.2s, background 0.2s"
                        _hover={{ color: s.text, bg: pillHover }}
                     >
                        {l.label}
                     </Box>
                  ))}
               </HStack>

               <HStack gap="1.5">
                  <IconButton
                     aria-label={colorMode === "dark" ? "Switch to light mode" : "Switch to dark mode"}
                     onClick={toggleColorMode}
                     variant="ghost"
                     size="sm"
                     rounded="full"
                     color={s.muted}
                     _hover={{ color: s.text, bg: pillHover }}
                  >
                     {colorMode === "dark" ? <IconSunFilled size={16} /> : <IconMoonFilled size={16} />}
                  </IconButton>
                  <Button
                     as="a"
                     href={DOWNLOAD_URL}
                     size="sm"
                     rounded="full"
                     bg={s.text}
                     color={s.page}
                     px="4"
                     _hover={{ opacity: 0.85 }}
                  >
                     <AppleIcon />
                     Download
                  </Button>
               </HStack>
            </Flex>
         </Box>
      </Container>
   );
}
