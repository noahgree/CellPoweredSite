import { Box, Flex, IconButton, Text } from "@chakra-ui/react";
import { useRef } from "react";
import { IconChevronLeft, IconChevronRight } from "@tabler/icons-react";
import { useColorMode } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";

const shots = import.meta.glob("../assets/background-solo/*.{png,jpg,jpeg,webp}", {
   eager: true,
   import: "default",
});

const all = Object.entries(shots)
   .map(([path, src]) => ({ name: path.split("/").pop(), src }))
   .filter((s) => !s.name.startsWith("Test"))
   .sort((a, b) => a.name.localeCompare(b.name));

// Real screenshots of the panel. Shows the light ones in light mode and the
// dark ones in dark mode, in a strip you can swipe or click through.
export function HeroCarousel() {
   const s = useSurface();
   const { colorMode } = useColorMode();
   const track = useRef(null);
   const prefix = colorMode === "dark" ? "Dark" : "Light";
   const items = all.filter((i) => i.name.startsWith(prefix));

   const step = (dir) => {
      const el = track.current;
      if (!el) return;
      el.scrollBy({ left: dir * Math.max(240, el.clientWidth * 0.6), behavior: "smooth" });
   };

   const btn = {
      size: "sm",
      rounded: "full",
      variant: "outline",
      borderColor: s.border,
      color: s.text,
      bg: s.card,
      _hover: { borderColor: s.borderStrong },
   };

   return (
      <Box bg={s.card} borderRadius="28px" borderWidth="1px" borderColor={s.border} overflow="hidden">
         <Flex justify="space-between" align="center" px={{ base: "5", md: "8" }} pt={{ base: "5", md: "7" }} pb="4" gap="4">
            <Box minW="0">
               <Text fontWeight="bold" fontSize={{ base: "lg", md: "xl" }} color={s.text} letterSpacing="-0.01em">
                  Real screenshots
               </Text>
               <Text fontSize="sm" color={s.muted}>
                  A few looks, captured in the app. Switch this page to {colorMode === "dark" ? "light" : "dark"} mode for more.
               </Text>
            </Box>
            <Flex gap="2" flexShrink="0">
               <IconButton aria-label="Previous screenshots" onClick={() => step(-1)} {...btn}>
                  <IconChevronLeft size={16} />
               </IconButton>
               <IconButton aria-label="Next screenshots" onClick={() => step(1)} {...btn}>
                  <IconChevronRight size={16} />
               </IconButton>
            </Flex>
         </Flex>
         <Flex
            ref={track}
            className="gallery"
            gap={{ base: "3", md: "4" }}
            overflowX="auto"
            px={{ base: "5", md: "8" }}
            pb={{ base: "5", md: "8" }}
            css={{ scrollPaddingInline: "20px" }}
         >
            {items.map((item) => (
               <Box
                  key={item.name}
                  as="img"
                  src={item.src}
                  alt="Cell Powered panel with a custom theme"
                  draggable={false}
                  loading="lazy"
                  h={{ base: "400px", md: "500px" }}
                  w="auto"
                  maxW="none"
                  flexShrink="0"
                  borderRadius="16px"
                  borderWidth="1px"
                  borderColor={s.border}
               />
            ))}
         </Flex>
      </Box>
   );
}
