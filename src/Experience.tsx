import { motion, useInView, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef, type ReactNode } from "react";
import Reveal from "./Reveal";
import { FileText } from 'lucide-react';
// A job on the route. It lights up once the line, drawn to 70% of the screen height, reaches it.
function Stop({ children }: { children: ReactNode }) {
    const ref = useRef<HTMLDivElement>(null);
    const reached = useInView(ref, { margin: "100000px 0px -30% 0px" });
    const lit = useReducedMotion() || reached;

    return (
        <div ref={ref} className="mb-12 relative">
            <div
                className={`absolute -left-[29px] top-2 w-3 h-3 rounded-full border-2 transition duration-500 ${lit
                    ? "bg-purple-400 border-white scale-125 shadow-[0_0_14px_4px_rgba(168,85,247,0.7)]"
                    : "bg-black border-purple-900"}`}
            />
            <div className={`transition-opacity duration-500 ${lit ? "opacity-100" : "opacity-40"}`}>{children}</div>
        </div>
    );
}

export default function Experience() {
    const routeRef = useRef<HTMLDivElement>(null);
    const reduceMotion = useReducedMotion();
    const { scrollYProgress } = useScroll({ target: routeRef, offset: ["start 70%", "end 70%"] });
    const headTop = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
    const timeline = [
        {
            title: "Devslane Training",
            date: "June 2024 – Oct 2024",
            link: "https://drive.google.com/file/d/1fhizgu4fO0eQvOa254cnWA9BG1lUU6st/view",
            description:
                "Completed full-stack training covering React.js, Git, UI design, and backend fundamentals under the Devslane Developer Training Program.",
        },
        {
            title: "Software Engineer Intern – CodeYogi",
            date: "Jan 2025 – June 2025",
            link: "https://drive.google.com/file/d/1GDYBR_NHz3i-h7UjISgSGRLem1x2NRQu/view",
            description:
                "Engineered a Rune-based Bitcoin Testnet app using Bitcoin Core and TypeScript, enabling secure token issuance and Taproot-compliant wallet interactions. Also developed a full-stack Solana AI app with React, Tailwind, Node.js, and Solana Web3.js for real-time decentralized insights.",
        },
        {
            title: "SDE Intern – Transvolt Mobility",
            date: "Sept 2025 – May 2026",
        },
        {
            title: "Software Development Engineer – Transvolt Mobility",
            date: "June 2026 – Present",
        },
    ];

    return (
        <section id="experience" className="w-full py-16 px-6 text-white bg-black font-mono">
            <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.6, ease: "easeOut" }}
                viewport={{ once: true }}
                className="max-w-4xl mx-auto"
            >
                {/* Opening Tag */}
                <p className="text-purple-400 text-2xl mb-4">&lt;experience&gt;</p>

                <div ref={routeRef} className="relative pl-6">
                    {/* Faint track, with the travelled part drawn over it */}
                    <div className="absolute left-0 top-0 h-full w-[2px] bg-purple-950" />
                    <motion.div
                        style={{ scaleY: reduceMotion ? 1 : scrollYProgress }}
                        className="absolute left-0 top-0 h-full w-[2px] origin-top bg-purple-500"
                    />
                    {!reduceMotion && (
                        <motion.div
                            style={{ top: headTop }}
                            className="absolute -left-[3px] w-2 h-2 rounded-full bg-white shadow-[0_0_12px_4px_rgba(168,85,247,0.9)]"
                        />
                    )}

                    {[...timeline].reverse().map((item, index) => (
                        <Stop key={item.title}>
                        <Reveal delay={index * 0.1}>
                            <h3 className="text-lg text-white font-semibold ml-2">{item.title}</h3>
                            <span className="text-xs text-purple-300">{item.date} {item.link && <span><FileText onClick={() => {
                                window.open(item.link, "_blank", "noopener,noreferrer");
                            }} size={16} className="inline-block ml-1 cursor-pointer" /></span>}</span>
                            {item.description && <p className="mt-2 text-sm text-gray-400 leading-relaxed">{item.description}</p>}
                        </Reveal>
                        </Stop>
                    ))}
                </div>

                {/* Closing Tag */}
                <p className="text-purple-400 text-2xl mt-6">&lt;/experience&gt;</p>
            </motion.div>
        </section>
    );
}
