import { Box, Container, Image } from "@chakra-ui/react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { useSurface } from "@/lib/useTheme";
import fullScreen from "@/assets/fullScreen.webp";

const MotionDiv = motion.div;

// The desktop screenshot starts leaning back and settles flat as you scroll to it.
export function Showcase() {
   const s = useSurface();
   const ref = useRef(null);
   const reduce = useReducedMotion();
   const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "center center"] });
   const rotateX = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [24, 0]);
   const scale = useTransform(scrollYProgress, [0, 1], reduce ? [1, 1] : [0.9, 1]);
   const y = useTransform(scrollYProgress, [0, 1], reduce ? [0, 0] : [40, 0]);

   return (
      <Container maxW="5xl" position="relative" px={{ base: "4", md: "6" }} pb={{ base: "16", md: "24" }}>
         <Box ref={ref} style={{ perspective: "1400px" }}>
            <MotionDiv
               initial={{ opacity: 0 }}
               animate={{ opacity: 1 }}
               transition={{ duration: 1, delay: 0.5 }}
               style={{ rotateX, scale, y, transformOrigin: "50% 100%" }}
            >
               <Box
                  borderRadius={{ base: "22px", md: "28px" }}
                  p={{ base: "6px", md: "10px" }}
                  bg={s.card}
                  borderWidth="1px"
                  borderColor={s.border}
                  boxShadow="0 40px 100px -30px rgba(0,0,0,0.45)"
               >
                  <Box
                     borderRadius={{ base: "16px", md: "20px" }}
                     overflow="hidden"
                     aspectRatio={{ base: "4 / 5", sm: "4 / 3", md: "3456 / 2234" }}
                  >
                     <Image
                        src={fullScreen}
                        alt="Cell Powered open from the menu bar on a Mac desktop, showing charge, history, health and power metrics"
                        w="full"
                        h="full"
                        objectFit="cover"
                        objectPosition="100% 0%"
                        draggable={false}
                     />
                  </Box>
               </Box>
            </MotionDiv>
         </Box>
      </Container>
   );
}
