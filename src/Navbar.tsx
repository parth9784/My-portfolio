import { motion, useMotionValueEvent, useScroll } from "framer-motion";
import { useState } from "react";
import { FiMenu, FiX } from "react-icons/fi";

export default function Navbar({
    onScrollToAbout,
    onScrollToExperience,
    onScrollToProjects,
    onScrollToConnect,
    onScrollToHero,
}: {
    onScrollToAbout: () => void;
    onScrollToExperience: () => void;
    onScrollToProjects: () => void;
    onScrollToConnect: () => void;
    onScrollToHero: () => void;
}) {
    const { scrollY, scrollYProgress } = useScroll();
    const [active, setActive] = useState("");

    // The active section is the last one whose top has passed 40% of the screen height
    useMotionValueEvent(scrollY, "change", (y) => {
        const atBottom = window.innerHeight + y >= document.documentElement.scrollHeight - 2;
        const passed = ["about", "experience", "projects", "Connect"].filter(
            (id) => (document.getElementById(id)?.getBoundingClientRect().top ?? Infinity) <= window.innerHeight * 0.4
        );
        setActive(atBottom ? "Connect" : passed[passed.length - 1] ?? "");
    });
    const [isOpen, setIsOpen] = useState(false);

    const navLinks = [
        { label: "About", id: "about", onClick: onScrollToAbout },
        { label: "Experience", id: "experience", onClick: onScrollToExperience },
        { label: "Projects", id: "projects", onClick: onScrollToProjects },
        { label: "Connect", id: "Connect", onClick: onScrollToConnect },
    ];

    return (
        <nav className="w-full overflow-hidden fixed top-0 z-50 bg-black/30 backdrop-blur-md">
            <div className="relative w-full max-w-7xl mx-auto px-4 py-3 flex justify-between items-center text-white">

                <div onClick={onScrollToHero}><img src="logo.png" alt="logo" className="w-10 h-10 cursor-pointer" /></div>



                <ul className="hidden md:flex gap-6 text-sm sm:text-base">
                    {navLinks.map(({ label, id, onClick }, idx) => (
                        <li key={idx}>
                            <button
                                onClick={onClick}
                                aria-current={active === id ? "true" : undefined}
                                className={`relative group overflow-hidden cursor-pointer transition ${active === id ? "text-purple-300" : ""}`}
                            >
                                <span>{label}</span>
                                <span className={`absolute left-0 bottom-0 h-[2px] bg-purple-400 transition-all duration-300 group-hover:w-full ${active === id ? "w-full" : "w-0"}`} />
                            </button>
                        </li>
                    ))}


                    <li>
                        <a
                            href="https://www.linkedin.com/in/parthdadhich"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative group overflow-hidden"
                        >
                            <span className=" transition">LinkedIn</span>
                            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-purple-400 transition-all duration-300 group-hover:w-full" />
                        </a>
                    </li>
                    <li>
                        <a
                            href="https://drive.google.com/file/d/1JaNFgeUAmLjq1ZgTQzBnFaY7nqmMIXdl/view"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="relative group overflow-hidden"
                        >
                            <span className=" transition">Resume</span>
                            <span className="absolute left-0 bottom-0 w-0 h-[2px] bg-purple-400 transition-all duration-300 group-hover:w-full" />
                        </a>
                    </li>
                </ul>


                <button
                    className="md:hidden text-white text-2xl"
                    onClick={() => setIsOpen(!isOpen)}
                >
                    {isOpen ? <FiX /> : <FiMenu />}
                </button>
            </div>


            {isOpen && (
                <div className="md:hidden px-4 pb-4 text-white flex flex-col gap-4 bg-black/80 backdrop-blur-md">
                    {navLinks.map(({ label, id, onClick }, idx) => (
                        <button
                            key={idx}
                            onClick={() => {
                                onClick();
                                setIsOpen(false);
                            }}
                            className={`text-left hover:text-purple-400 transition ${active === id ? "text-purple-400" : ""}`}
                        >
                            {label}
                        </button>
                    ))}
                    <a
                        href="https://www.linkedin.com/in/parthdadhich"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-purple-400 transition"
                    >
                        LinkedIn
                    </a>
                    <a
                        href="https://drive.google.com/file/d/1JaNFgeUAmLjq1ZgTQzBnFaY7nqmMIXdl/view"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-purple-400 transition"
                    >
                        Resume
                    </a>
                </div>
            )}


            <motion.div
                style={{ scaleX: scrollYProgress }}
                className="absolute bottom-0 left-0 h-[2px] bg-purple-500 w-full origin-left"
            />
        </nav>
    );
}
