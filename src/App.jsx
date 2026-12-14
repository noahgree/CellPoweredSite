import { Box } from "@chakra-ui/react";
import { Island } from "@/components/Island";
import { Hero, Background } from "@/components/Hero";
import { Showcase } from "@/components/Showcase";
import { Features } from "@/components/Features";
import { Themes } from "@/components/Themes";
import { Faq } from "@/components/Faq";
import { Footer } from "@/components/Footer";
import { useSurface } from "@/lib/useTheme";

function App() {
   const s = useSurface();
   return (
      <Box bg={s.page} color={s.text} minH="100svh" position="relative" transition="background 0.3s">
         <Background />
         <Island />
         <Box as="main" position="relative" zIndex="1">
            <Hero />
            <Showcase />
            <Features />
            <Themes />
            <Faq />
         </Box>
         <Box position="relative" zIndex="1">
            <Footer />
         </Box>
      </Box>
   );
}

export default App;
