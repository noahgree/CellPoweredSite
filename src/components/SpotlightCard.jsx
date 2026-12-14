import { Box } from "@chakra-ui/react";
import { useRef } from "react";
import { useColorModeValue } from "@/components/ui/color-mode";
import { useSurface } from "@/lib/useTheme";

// A card with a soft light that follows the pointer, plus a brighter rim
// around the whole edge near the cursor. Touch devices just get the card.
export function SpotlightCard({ children, ref: outerRef, ...rest }) {
   const ref = useRef(null);
   const setRef = (el) => {
      ref.current = el;
      if (typeof outerRef === "function") outerRef(el);
      else if (outerRef) outerRef.current = el;
   };
   const s = useSurface();
   const light = useColorModeValue("rgba(0,0,0,0.035)", "rgba(255,255,255,0.06)");
   const rim = useColorModeValue("rgba(0,0,0,0.22)", "rgba(255,255,255,0.28)");

   const onMove = (e) => {
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      el.style.setProperty("--x", `${e.clientX - r.left}px`);
      el.style.setProperty("--y", `${e.clientY - r.top}px`);
   };

   return (
      <Box
         ref={setRef}
         onPointerMove={onMove}
         position="relative"
         bg={s.card}
         borderRadius="28px"
         borderWidth="1px"
         borderColor={s.border}
         overflow="hidden"
         className="spotlight"
         css={{
            "--x": "50%",
            "--y": "-200px",
            "&::before": {
               content: '""',
               position: "absolute",
               inset: 0,
               pointerEvents: "none",
               background: `radial-gradient(420px circle at var(--x) var(--y), ${light}, transparent 60%)`,
               opacity: 0,
               transition: "opacity 0.3s",
            },
            "&::after": {
               content: '""',
               position: "absolute",
               inset: 0,
               borderRadius: "inherit",
               padding: "1px",
               pointerEvents: "none",
               background: `radial-gradient(260px circle at var(--x) var(--y), ${rim}, transparent 70%)`,
               WebkitMask:
                  "linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)",
               WebkitMaskComposite: "xor",
               maskComposite: "exclude",
               opacity: 0,
               transition: "opacity 0.3s",
            },
            "@media (hover: hover)": {
               "&:hover::before, &:hover::after": { opacity: 1 },
            },
         }}
         {...rest}
      >
         {children}
      </Box>
   );
}
