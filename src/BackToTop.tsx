import { AnimatePresence, motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { FiArrowUp } from "react-icons/fi";

export default function BackToTop() {
    const { scrollY, scrollYProgress } = useScroll();
    const [visible, setVisible] = useState(false);

    useMotionValueEvent(scrollY, "change", (y) => setVisible(y > window.innerHeight * 0.8));

    return (
        <AnimatePresence>
            {visible && (
                <motion.button
                    aria-label="Back to top"
                    onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
                    initial={{ opacity: 0, scale: 0.6 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.6 }}
                    className="fixed bottom-5 right-5 z-40 w-12 h-12 rounded-full bg-black/70 text-white flex items-center justify-center cursor-pointer backdrop-blur-md"
                >
                    <svg viewBox="0 0 48 48" className="absolute inset-0 -rotate-90">
                        <circle cx="24" cy="24" r="22" fill="none" strokeWidth="3" className="stroke-white/10" />
                        <motion.circle cx="24" cy="24" r="22" fill="none" strokeWidth="3" className="stroke-purple-500" style={{ pathLength: scrollYProgress }} />
                    </svg>
                    <FiArrowUp />
                </motion.button>
            )}
        </AnimatePresence>
    );
}
