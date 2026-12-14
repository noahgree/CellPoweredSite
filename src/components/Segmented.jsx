import { Box, Flex, Text } from "@chakra-ui/react";
import { motion } from "framer-motion";
import { useId } from "react";

const MotionSpan = motion.span;
import { useColorModeValue } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";

// A segmented control with one knob that slides to the selection, the same
// idea as the app's own sliding picker.
export function Segmented({ label, value, onChange, options, size = "sm" }) {
   const s = useSurface();
   const id = useId();
   const track = useColorModeValue("rgba(0,0,0,0.05)", "rgba(255,255,255,0.06)");
   const knob = useColorModeValue("white", "rgba(255,255,255,0.14)");
   return (
      <Flex align="center" gap="3" minW="0">
         {label && (
            <Text fontSize="sm" color={s.muted} w="60px" flexShrink="0">
               {label}
            </Text>
         )}
         <Flex
            role="radiogroup"
            aria-label={label}
            bg={track}
            borderRadius="full"
            p="3px"
            gap="0"
            flex="1"
            minW="0"
            overflowX="auto"
            className="no-scrollbar"
         >
            {options.map((o) => {
               const active = o.value === value;
               return (
                  <Box
                     as="button"
                     type="button"
                     key={o.value}
                     role="radio"
                     aria-checked={active}
                     onClick={() => onChange(o.value)}
                     position="relative"
                     flex="1"
                     px={size === "sm" ? "3" : "4"}
                     py={size === "sm" ? "1.5" : "2"}
                     borderRadius="full"
                     fontSize="sm"
                     fontWeight="medium"
                     whiteSpace="nowrap"
                     cursor="pointer"
                     color={active ? s.text : s.muted}
                     transition="color 0.2s"
                     _hover={{ color: s.text }}
                  >
                     {active && (
                        <MotionSpan
                           layoutId={`knob-${id}`}
                           transition={{ type: "spring", stiffness: 420, damping: 34 }}
                           style={{
                              position: "absolute",
                              inset: 0,
                              borderRadius: 999,
                              background: knob,
                              boxShadow: "0 1px 3px rgba(0,0,0,0.12), 0 0 0 0.5px rgba(0,0,0,0.06)",
                           }}
                        />
                     )}
                     <span style={{ position: "relative" }}>{o.label}</span>
                  </Box>
               );
            })}
         </Flex>
      </Flex>
   );
}
