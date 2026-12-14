import { motion, useInView } from "framer-motion";
import { useCallback, useRef, useState } from "react";
import TypedTag from "./TypedTag";

export default function About() {
    // Order: type <about>, fade in the text, then type </about>
    const ref = useRef<HTMLDivElement>(null);
    const inView = useInView(ref, { once: true, margin: "0px 0px -20% 0px" });
    const [opened, setOpened] = useState(false);
    const open = useCallback(() => setOpened(true), []);

    return (
        <section id="about" className="w-full text-white py-9 sm:mt-3  px-6">

            <div ref={ref} className="max-w-4xl mx-auto text-left font-mono relative z-10">
                <p className="text-purple-500 text-2xl mb-4"><TypedTag text="<about>" start={inView} onDone={open} /></p>

                <motion.p
                    initial={{ opacity: 0, y: 24 }}
                    animate={opened ? { opacity: 1, y: 0 } : undefined}
                    transition={{ duration: 0.6, ease: "easeOut" }}
                    className="text-base sm:text-[17px] text-gray-300 leading-relaxed pl-4 border-l-2 border-purple-700"
                >
                    I'm <span className="text-white font-medium">Parth Dadhich</span>, a committed{" "}
                    <span className="text-purple-300 font-semibold">Full Stack Developer</span> and{" "}
                    <span className="text-purple-300 font-semibold">Data Science enthusiast</span>, currently working as a Software Development Engineer at{" "}
                    <span className="text-white font-medium">Transvolt Mobility</span>. I graduated in 2026 with a B.Tech in Computer Science (Data Science) from Bennett University.
                    <br /><br />
                    I specialize in building scalable, intelligent web applications using the{" "}
                    <span className="text-white font-medium">MERN stack</span>, complemented by modern tools like{" "}
                    <span className="text-white font-medium">Docker</span> and AI frameworks such as{" "}
                    <span className="text-white font-medium">LangChain</span>. I have also developed{" "}
                    <span className="text-white font-medium">Web3-based solutions</span> that integrate{" "}
                    <span className="text-white font-medium">AI capabilities</span> to deliver decentralized, intelligent experiences.
                    <br /><br />
                    My key projects include{" "}
                    <span className="text-white font-medium">BlogBridge</span>, a full-stack blogging platform, and a{" "}
                    <span className="text-white font-medium">LangChain-powered Chrome extension</span> that generates context-aware cover letters and smart tooltips.
                    <br /><br />
                    Beyond development, I served as the{" "}
                    <span className="text-white font-medium">Technical Head of CodeChef Bennett</span>, where I led and organized several technical events and workshops. I am passionate about{" "}
                    <span className="text-white font-medium">mentoring budding developers</span> and fostering a collaborative tech culture.
                </motion.p>




                {/* Closing Tag */}
                <p className="text-purple-500 text-2xl mt-4"><TypedTag text="</about>" start={opened} /></p>
            </div>
        </section>
    );
}
