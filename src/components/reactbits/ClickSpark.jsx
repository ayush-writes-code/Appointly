import { useState, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function ClickSpark({
    children,
    sparkColors = ["#FFD700", "#FF6B6B", "#4ECDC4", "#45B7D1", "#96E6A1"],
    sparkCount = 12,
    sparkSize = 8,
    duration = 600,
}) {
    const [sparks, setSparks] = useState([]);

    const createSparks = useCallback(
        (e) => {
            const rect = e.currentTarget.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            const newSparks = Array.from({ length: sparkCount }, (_, i) => ({
                id: Date.now() + i,
                x,
                y,
                color: sparkColors[Math.floor(Math.random() * sparkColors.length)],
                angle: (360 / sparkCount) * i + Math.random() * 30 - 15,
                distance: 40 + Math.random() * 40,
                size: sparkSize * (0.5 + Math.random() * 0.5),
            }));

            setSparks((prev) => [...prev, ...newSparks]);

            setTimeout(() => {
                setSparks((prev) =>
                    prev.filter((spark) => !newSparks.find((ns) => ns.id === spark.id))
                );
            }, duration);
        },
        [sparkColors, sparkCount, sparkSize, duration]
    );

    return (
        <div
            onClick={createSparks}
            style={{
                position: "relative",
                display: "inline-block",
                cursor: "pointer",
            }}
        >
            {children}

            <AnimatePresence>
                {sparks.map((spark) => (
                    <motion.div
                        key={spark.id}
                        initial={{
                            x: spark.x,
                            y: spark.y,
                            scale: 1,
                            opacity: 1,
                        }}
                        animate={{
                            x:
                                spark.x +
                                Math.cos((spark.angle * Math.PI) / 180) * spark.distance,
                            y:
                                spark.y +
                                Math.sin((spark.angle * Math.PI) / 180) * spark.distance,
                            scale: 0,
                            opacity: 0,
                        }}
                        exit={{ opacity: 0 }}
                        transition={{
                            duration: duration / 1000,
                            ease: "easeOut",
                        }}
                        style={{
                            position: "absolute",
                            width: spark.size,
                            height: spark.size,
                            borderRadius: "50%",
                            backgroundColor: spark.color,
                            boxShadow: `0 0 ${spark.size}px ${spark.color}`,
                            pointerEvents: "none",
                            zIndex: 100,
                        }}
                    />
                ))}
            </AnimatePresence>
        </div>
    );
}
