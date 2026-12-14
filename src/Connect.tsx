import { FaLinkedin, FaEnvelope, FaGithub } from "react-icons/fa";
import { motion } from "framer-motion";
import Reveal from "./Reveal";

export default function Connect() {
    return (
        <section
            id="Connect"
            className="relative z-10 w-full bg-transparent text-white py-20 px-6 font-sans"
        >
            <div className="max-w-6xl mx-auto flex flex-col items-center text-center gap-4">

                <Reveal>
                <h2 className="text-4xl sm:text-5xl font-semibold text-gray-300">
                    Have <span className="text-white">something</span> in mind?
                </h2>
                <h3 className="text-4xl sm:text-5xl font-semibold text-white">
                    Let’s connect.
                </h3>
                </Reveal>


                <Reveal delay={0.15}>
                <p className="text-gray-400 mt-4 max-w-xl">
                    Your ideas deserve to be heard. Let’s connect and create something extraordinary.
                </p>
                </Reveal>


                <div className="w-full h-px bg-white/10 my-10"></div>


                <Reveal delay={0.3} className="w-full">
                <div className="w-full flex flex-col sm:flex-row justify-between items-center gap-6">

                    <div className="flex flex-col items-center sm:items-start gap-3">
                        <div className="flex items-center gap-3 text-white font-medium text-base">
                            <FaEnvelope className="text-lg" />
                            <span>parthdadhich458@gmail.com</span>
                        </div>
                    </div>


                    <div className="flex justify-center gap-6">
                        {[
                            {
                                icon: <FaLinkedin className="text-2xl" />,
                                href: "https://www.linkedin.com/in/parthdadhich",
                                label: "LinkedIn",
                            },
                            {
                                icon: <FaGithub className="text-2xl" />,
                                href: "https://github.com/parth9784",
                                label: "GitHub",
                            },
                            {
                                icon: <FaEnvelope className="text-2xl" />,
                                href: "mailto:parthdadhich458@gmail.com",
                                label: "Email",
                            },
                        ].map((item, index) => (
                            <motion.a
                                key={index}
                                href={item.href}
                                target="_blank"
                                rel="noopener noreferrer"
                                title={item.label}
                                whileHover={{ scale: 1.15 }}
                                transition={{ type: "spring", stiffness: 300 }}
                                className="cursor-pointer bg-gray-700 hover:bg-white hover:text-black transition p-3 rounded-full border border-white/10"
                            >
                                {item.icon}
                            </motion.a>
                        ))}
                    </div>
                </div>
                </Reveal>
            </div>
        </section>
    );
}
