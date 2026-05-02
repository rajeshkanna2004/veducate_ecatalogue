import { useEffect } from "react";

export default function CursorTrail() {
    useEffect(() => {
        let lastSparkleAt = 0;

        const handleMove = (e) => {
            const now = performance.now();
            if (now - lastSparkleAt < 24) return;
            lastSparkleAt = now;

            const sparkle = document.createElement("div");
            sparkle.className = "sparkle";

            sparkle.style.left = `${e.clientX}px`;
            sparkle.style.top = `${e.clientY}px`;

            document.body.appendChild(sparkle);

            setTimeout(() => {
                sparkle.remove();
            }, 700);
        };

        window.addEventListener("mousemove", handleMove);

        return () => window.removeEventListener("mousemove", handleMove);
    }, []);

    return null;
}
