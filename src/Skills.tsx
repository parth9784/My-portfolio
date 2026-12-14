import { SiBitcoin, SiDocker, SiExpress, SiGit, SiLangchain, SiMongodb, SiNodedotjs, SiReact, SiSolana, SiTailwindcss, SiTypescript } from "react-icons/si";
import Reveal from "./Reveal";

const skills = [
    { name: "React", Icon: SiReact },
    { name: "TypeScript", Icon: SiTypescript },
    { name: "Node.js", Icon: SiNodedotjs },
    { name: "Express", Icon: SiExpress },
    { name: "MongoDB", Icon: SiMongodb },
    { name: "Tailwind CSS", Icon: SiTailwindcss },
    { name: "Docker", Icon: SiDocker },
    { name: "LangChain", Icon: SiLangchain },
    { name: "Solana", Icon: SiSolana },
    { name: "Bitcoin Core", Icon: SiBitcoin },
    { name: "Git", Icon: SiGit },
];

// The list is rendered twice so the strip can loop without a gap.
export default function Skills() {
    return (
        <section id="skills" className="relative z-10 w-full py-10 text-white font-mono">
            <Reveal className="max-w-4xl mx-auto px-6">
                <p className="text-purple-400 text-2xl mb-6">&lt;skills&gt;</p>
            </Reveal>
            <div className="marquee">
                <div className="marquee-track">
                    {[false, true].map((copy) => (
                        <ul key={String(copy)} aria-hidden={copy} className={copy ? "marquee-copy" : undefined}>
                            {skills.map(({ name, Icon }) => (
                                <li key={name} className="flex items-center gap-2 whitespace-nowrap rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-gray-300">
                                    <Icon className="text-lg text-purple-400" />
                                    {name}
                                </li>
                            ))}
                        </ul>
                    ))}
                </div>
            </div>
            <Reveal className="max-w-4xl mx-auto px-6">
                <p className="text-purple-400 text-2xl mt-6">&lt;/skills&gt;</p>
            </Reveal>
        </section>
    );
}
