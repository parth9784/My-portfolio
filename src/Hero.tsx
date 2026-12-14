import Stars from "./star";
import Magnetic from "./Magnetic";
import TypingWords from "./TypingWords";

const phrases = [
  "turning ideas into reality",
  "engineering beyond expectations",
  "building things that make a difference",
  "where code meets creativity",
  "solving problems through technology",
  "creating smarter digital experiences",
  "from concept to deployment",
  "making complex things simple"
];
export default function Hero({ onScrollToConnect }: { onScrollToConnect: () => void }) {
    return (
        <section id="hero" className="relative min-h-screen bg-gradient-to-b from-[#0a0a23] to-black text-white overflow-hidden pt-24 sm:pt-28">
            <div className="aurora -top-1/4 -left-1/4 bg-[radial-gradient(closest-side,rgba(124,58,237,0.28),transparent)]" />
            <div className="aurora top-1/4 -right-1/3 bg-[radial-gradient(closest-side,rgba(59,130,246,0.18),transparent)] [animation-delay:-9s]" />
            <Stars count={60} />
            {[["12%", "8%", "7s", "1s"], ["22%", "62%", "11s", "4s"], ["55%", "18%", "9s", "7s"]].map(([top, left, duration, delay]) => (
                <span key={delay} className="shooting-star" style={{ top, left, animationDuration: duration, animationDelay: delay }} />
            ))}
            <div className="relative z-10 flex flex-col items-center text-center px-6 max-w-4xl mx-auto">
                <img src="avatar.webp" alt="Parth waving" className="w-40 h-40 sm:w-40 sm:h-40 mb-6 shadow-md" />
                {/* <h1 className="text-4xl sm:text-5xl font-light leading-snug mb-4">
                    I'm <span className="font-bold">Parth Dadhich</span>,<br />
                    a <span className="italic text-purple-400 font-semibold text-5xl md:text-4xl sm:text-3xl edu">Full Stack Developer</span><br />
                    based in <span className="font-bold">Bhilwara, Rajasthan</span>
                </h1> */}
                <h1 className="text-3xl sm:text-5xl md:text-5xl font-light leading-snug mb-4">
                    I'm <span className="font-bold">Parth Dadhich</span>,<br />
                    crafting <TypingWords words={phrases} className="italic text-purple-400 font-semibold text-3xl sm:text-4xl md:text-5xl edu-sa" />
                </h1>


                <p className="mt-4 text-base sm:text-lg text-gray-300 max-w-2xl">
                    I specialize in building full-stack web applications using the <strong>MERN stack</strong>, <strong>Solana Web3</strong>,
                    and integrating intelligent features with <strong>AI/ML</strong>. I'm passionate about creating
                    scalable and impactful digital solutions.
                </p>
                <div className="flex flex-col sm:flex-row sm:gap-2 mt-6">
                    <Magnetic>
                    <button
                        onClick={() => window.open("https://drive.google.com/file/d/1JaNFgeUAmLjq1ZgTQzBnFaY7nqmMIXdl/view", "_blank")}
                        className="bg-transparent cursor-pointer text-white px-6 py-2 rounded-full font-semibold text-sm border border-white hover:bg-white hover:text-black transition shadow-md">
                        Resume
                    </button>
                    </Magnetic>
                    <Magnetic>
                    <button onClick={onScrollToConnect} className="bg-transparent cursor-pointer text-white px-6 py-2 rounded-full font-semibold text-sm border border-white hover:bg-white hover:text-black transition shadow-md">
                        Connect With Me
                    </button>
                    </Magnetic>
                </div>
            </div>
        </section>
    );
}
