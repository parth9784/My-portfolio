import { motion, useReducedMotion, useSpring } from "framer-motion";
import type { PointerEvent, ReactNode } from "react";

// Pulls its content slightly toward the mouse. Touch input is ignored.
export default function Magnetic({ children }: { children: ReactNode }) {
    const reduceMotion = useReducedMotion();
    const x = useSpring(0, { stiffness: 200, damping: 15 });
    const y = useSpring(0, { stiffness: 200, damping: 15 });

    const move = (e: PointerEvent<HTMLDivElement>) => {
        if (reduceMotion || e.pointerType !== "mouse") return;
        const box = e.currentTarget.getBoundingClientRect();
        x.set((e.clientX - box.left - box.width / 2) * 0.18);
        y.set((e.clientY - box.top - box.height / 2) * 0.18);
    };
    const reset = () => {
        x.set(0);
        y.set(0);
    };

    return (
        // The outer box stays still, so the button can't run away from the pointer
        <div onPointerMove={move} onPointerLeave={reset} className="p-2">
            <motion.div style={{ x, y }} className="flex flex-col">{children}</motion.div>
        </div>
    );
}
