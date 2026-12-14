import { useState, type PointerEvent } from "react";
import { motion, useReducedMotion, useSpring } from "framer-motion";
import Reveal from "./Reveal";

const projects = [
  {
    title: "LeetAssist",
    image: "leet.webp",
    description:
      "Developed a Chrome extension for LeetCode that provides AI-powered hints, solutions, and complexity analysis to enhance the coding experience.",
    link: "https://github.com/parth9784/LeetExtension",
  },
  {
    title: "BlogBridge",
    image: "bbl.webp",
    description:
      "Developed a full-stack blogging platform using the MERN stack, integrating intuitive UI with robust backend functionalities. Improved user engagement by 20% through enhanced navigation and responsive design.",
    link: "https://blogbridge-sand.vercel.app/",
  },
   {
    title: "News Classification Pipelines",
    image: "newscla.webp",
    description:
      "Developed NLP pipelines to classify 50K+ news articles with up to 99% accuracy using ML and Word2Vec.",
    link: "https://github.com/parth9784/News_Classification_Pipelines",
  },
  {
    title: "Cover Letter Extension",
    image: "covv.webp",
    description:
      "Built a React + LangChain Chrome extension that auto-generates personalized cover letters using LLMs.",
    link: "https://github.com/parth9784/Cover-Letter-Extension",
  },
 
  {
    title: "NewsPulse",
    image: "new.webp",
    description:
      "Built a dynamic web application in React that fetches real-time news via REST APIs. Focused on delivering a clean, immersive UI to improve the overall reading experience and demonstrate efficient API integration.",
    link: "https://news-web-app-navy-gamma.vercel.app/",
  }
];

function ProjectCard({ project, index }: { project: (typeof projects)[number]; index: number }) {
  const reduceMotion = useReducedMotion();
  const rotateX = useSpring(0, { stiffness: 200, damping: 20 });
  const rotateY = useSpring(0, { stiffness: 200, damping: 20 });

  // Mouse only: track the pointer for the glow and tilt the card toward it
  const move = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== "mouse") return;
    const box = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - box.left;
    const y = e.clientY - box.top;
    e.currentTarget.style.setProperty("--x", `${x}px`);
    e.currentTarget.style.setProperty("--y", `${y}px`);
    if (reduceMotion) return;
    rotateX.set((0.5 - y / box.height) * 8);
    rotateY.set((x / box.width - 0.5) * 8);
  };
  const reset = () => {
    rotateX.set(0);
    rotateY.set(0);
  };

  return (
            <motion.div
              onClick={() => window.open(project.link, "_blank", "noopener,noreferrer")}
              onPointerMove={move}
              onPointerLeave={reset}
              style={{ rotateX, rotateY, transformPerspective: 800 }}
              whileHover={{ scale: 1.02 }}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0, transition: { duration: 0.5, delay: (index % 4) * 0.15 } }}
              viewport={{ once: true }}
              className="group relative rounded-xl overflow-hidden backdrop-blur-md bg-white/5 border border-white/10 shadow-lg"
            >
              <img src={project.image} alt={project.title} className="w-full h-40 object-center" />

              <div className="p-4">
                <h3 className="text-base font-semibold text-purple-300">{project.title}</h3>
                {/* Touch screens can't hover, so the description is shown on the card */}
                <p className="text-xs text-gray-400 mt-2 [@media(hover:hover)]:hidden">{project.description}</p>
                <p className="text-xs text-purple-400 mt-2 [@media(hover:hover)]:hidden">Tap to explore</p>
                <p className="text-xs text-gray-400 hidden [@media(hover:hover)]:block">Hover to explore</p>
              </div>

              <div
                className="absolute inset-0 bg-black/80 hidden [@media(hover:hover)]:flex flex-col justify-center items-center text-center px-6 opacity-0 transition duration-300 group-hover:opacity-100 group-focus-within:opacity-100"
              >
                <h3 className="text-lg font-bold text-white mb-2">{project.title}</h3>
                <p className="text-sm text-gray-300">{project.description}</p>

                <a
                  href={project.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={(e) => e.stopPropagation()}
                  className="mt-4 inline-block px-4 py-2 text-sm font-semibold text-black bg-purple-400 rounded-full hover:bg-purple-500 transition"
                >
                  View Project
                </a>
              </div>
              {/* Glow that follows the mouse */}
              <div className="pointer-events-none absolute inset-0 hidden [@media(hover:hover)]:block opacity-0 group-hover:opacity-100 transition-opacity duration-300 bg-[radial-gradient(240px_circle_at_var(--x)_var(--y),rgba(168,85,247,0.28),transparent_70%)]" />
            </motion.div>
  );
}

export default function Projects() {
  const [showAll, setShowAll] = useState(false);
  const visibleProjects = showAll ? projects : projects.slice(0, 4);

  return (
    <section id="projects" className="w-full py-16 px-6 text-white bg-black font-mono relative z-10 cursor-pointer">
      <div className="max-w-7xl mx-auto">
        <Reveal>
          <p className="text-purple-400 text-2xl mb-6">&lt;projects&gt;</p>
        </Reveal>

        <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-8">
          {visibleProjects.map((project, index) => (
            <ProjectCard key={project.title} project={project} index={index} />
          ))}
        </div>

        {/* Show More / Show Less Button */}
        <div className="flex justify-center mt-8">
          {projects.length > 4 && (
            <button
              onClick={() => setShowAll(!showAll)}
              className="px-6 py-2 text-sm font-medium text-purple-400 border border-purple-400 rounded-full hover:bg-purple-400 hover:text-black transition"
            >
              {showAll ? "Show Less" : "Show More"}
            </button>
          )}
        </div>

        <p className="text-purple-400 text-2xl mt-10">&lt;/projects&gt;</p>
      </div>
    </section>
  );
}
