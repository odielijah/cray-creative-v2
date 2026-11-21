"use client";

import { useEffect, useState } from "react";
import {
  motion,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from "framer-motion";

// Things the cursor grows over, to show they can be clicked.
// Add data-cursor="hover" to any other element to get the same effect.
// Form fields (and the labels wrapping them) are left out on purpose, so the
// dot stays small and out of the way while someone is typing.
const INTERACTIVE = 'a, button, [role="button"], [data-cursor="hover"]';

/**
 * Replaces the normal mouse pointer with a small dot that trails the mouse,
 * grows over links and buttons, and shrinks while the mouse is pressed.
 * Only runs on devices with a real mouse; phones and tablets are untouched.
 */
const CustomCursor = () => {
  const reduceMotion = useReducedMotion();
  const [enabled, setEnabled] = useState(false);
  const [visible, setVisible] = useState(false);
  const [hovering, setHovering] = useState(false);
  const [pressed, setPressed] = useState(false);

  // Mouse position, smoothed so the dot glides slightly behind the pointer.
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const spring = { stiffness: 500, damping: 40, mass: 0.4 };
  const smoothX = useSpring(x, spring);
  const smoothY = useSpring(y, spring);

  // Turn on only where there is a mouse (not touch screens).
  useEffect(() => {
    const mouse = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setEnabled(mouse.matches);
    update();
    mouse.addEventListener("change", update);
    return () => mouse.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    if (!enabled) return;

    // This class hides the normal pointer (see globals.css). It is added here
    // rather than in CSS alone so the pointer is never hidden without a dot.
    document.documentElement.classList.add("has-custom-cursor");

    const onMove = (event: PointerEvent) => {
      if (event.pointerType !== "mouse") return;
      x.set(event.clientX);
      y.set(event.clientY);
      setVisible(true);
      setHovering(
        event.target instanceof Element &&
          event.target.closest(INTERACTIVE) !== null,
      );
    };
    const onDown = () => setPressed(true);
    const onUp = () => setPressed(false);
    // The mouse left the browser window.
    const onLeave = () => setVisible(false);

    window.addEventListener("pointermove", onMove);
    window.addEventListener("pointerdown", onDown);
    window.addEventListener("pointerup", onUp);
    document.documentElement.addEventListener("mouseleave", onLeave);

    return () => {
      document.documentElement.classList.remove("has-custom-cursor");
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onDown);
      window.removeEventListener("pointerup", onUp);
      document.documentElement.removeEventListener("mouseleave", onLeave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  const scale = pressed ? 0.7 : hovering ? 3.5 : 1;

  return (
    // Outer layer follows the mouse. mix-blend-difference inverts whatever is
    // underneath, so the dot shows as black on white and white on black.
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-10000 mix-blend-difference"
      style={{
        x: reduceMotion ? x : smoothX,
        y: reduceMotion ? y : smoothY,
      }}
    >
      {/* Inner layer is the dot itself: centred on the mouse, and scaled. */}
      <motion.div
        className="-mt-2 -ml-2 size-4 rounded-full bg-white"
        initial={false}
        animate={{ scale, opacity: visible ? 1 : 0 }}
        transition={{ duration: reduceMotion ? 0 : 0.2, ease: "easeOut" }}
      />
    </motion.div>
  );
};

export default CustomCursor;
