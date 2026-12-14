import { Container } from "@chakra-ui/react";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./Features";
import { HeroCarousel } from "./HeroCarousel";

export function Themes() {
   return (
      <Container maxW="5xl" position="relative" py={{ base: "16", md: "24" }} px={{ base: "4", md: "6" }}>
         <SectionHeading
            id="themes"
            title="Make it yours."
            sub="Start from a built-in preset, then change window tint, card colors, borders, glow, chart colors and more. Save your own looks and switch any time."
         />
         <Reveal>
            <HeroCarousel />
         </Reveal>
      </Container>
   );
}
