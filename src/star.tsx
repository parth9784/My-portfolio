import { useState } from "react";

export default function Stars({ count = 90 }: { count?: number }) {
    // Positions are picked once; the movement is plain CSS, which is much lighter than animating each star in JavaScript
    const [stars] = useState(() =>
        Array.from({ length: count }, () => ({
            top: `${Math.random() * 100}%`,
            left: `${Math.random() * 100}%`,
            size: `${Math.random() * 2 + 1}px`,
            duration: `${Math.random() * 6 + 3}s`,
            delay: `-${Math.random() * 6}s`,
        }))
    );

    return (
        <div className="absolute inset-0 z-0 pointer-events-none overflow-hidden">
            {stars.map(({ top, left, size, duration, delay }, i) => (
                <span
                    key={i}
                    className="star"
                    style={{ top, left, width: size, height: size, animationDuration: duration, animationDelay: delay }}
                />
            ))}
        </div>
    );
}
