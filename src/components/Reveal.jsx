import { motion, useReducedMotion } from "framer-motion";

const MotionDiv = motion.div;

// Fades content up the first time it scrolls into view.
export function Reveal({ children, delay = 0, y = 18, style, ...rest }) {
   const reduce = useReducedMotion();
   return (
      <MotionDiv
         initial={reduce ? false : { opacity: 0, y, filter: "blur(6px)" }}
         whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
         viewport={{ once: true, margin: "0px 0px -12% 0px" }}
         transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1], delay }}
         style={{ minWidth: 0, ...style }}
         {...rest}
      >
         {children}
      </MotionDiv>
   );
}
