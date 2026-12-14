import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

// A code-style tag such as <about>, typed out once `start` is true.
export default function TypedTag({ text, start, onDone }: { text: string; start: boolean; onDone?: () => void }) {
    const reduceMotion = useReducedMotion();
    const [typed, setTyped] = useState(0);
    const length = reduceMotion && start ? text.length : typed;
    const done = length === text.length;

    useEffect(() => {
        if (!start || done) return;
        const timer = setTimeout(() => setTyped((n) => n + 1), 70);
        return () => clearTimeout(timer);
    }, [start, done, typed]);

    useEffect(() => {
        if (done) onDone?.();
    }, [done, onDone]);

    return (
        <span className="relative inline-block">
            <span className="invisible">{text}</span>
            <span className="absolute left-0 top-0 whitespace-nowrap">
                {text.slice(0, length)}
                {start && !done && <span className="caret" />}
            </span>
        </span>
    );
}
