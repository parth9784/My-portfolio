import { useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

// Types each phrase, pauses, deletes it and moves to the next one.
export default function TypingWords({ words, className }: { words: string[]; className: string }) {
    const reduceMotion = useReducedMotion();
    const [index, setIndex] = useState(0);
    const [length, setLength] = useState(words[0].length);
    const [deleting, setDeleting] = useState(false);
    const word = words[index];

    useEffect(() => {
        if (reduceMotion) return;
        const full = !deleting && length === word.length;
        const timer = setTimeout(() => {
            if (full) setDeleting(true);
            else if (deleting && length === 0) {
                setDeleting(false);
                setIndex((i) => (i + 1) % words.length);
            } else setLength((n) => n + (deleting ? -1 : 1));
        }, full ? 2200 : deleting ? 35 : 70);
        return () => clearTimeout(timer);
    }, [length, deleting, word, words.length, reduceMotion]);

    return (
        // Every phrase is stacked invisibly in one cell, so the page doesn't jump while typing
        <span className="grid">
            <span className="sr-only">{words[0]}</span>
            {words.map((w) => (
                <span key={w} aria-hidden="true" className={`invisible col-start-1 row-start-1 ${className}`}>{w}</span>
            ))}
            <span aria-hidden="true" className={`col-start-1 row-start-1 ${className}`}>
                {reduceMotion ? words[0] : word.slice(0, length)}
                {!reduceMotion && <span className="caret" />}
            </span>
        </span>
    );
}
