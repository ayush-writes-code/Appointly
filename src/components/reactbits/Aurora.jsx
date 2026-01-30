import { memo, useMemo } from "react";
import { motion } from "framer-motion";

const Aurora = memo(function Aurora({
    colorStops = ["#3A29FF", "#FF94B4", "#FF3232"],
    blend = 0.5,
    amplitude = 1.0,
    speed = 0.5,
}) {
    const gradientId = useMemo(
        () => `aurora-gradient-${Math.random().toString(36).substr(2, 9)}`,
        []
    );

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1 }}
            style={{
                position: "absolute",
                inset: 0,
                overflow: "hidden",
                zIndex: 0,
            }}
        >
            <svg
                width="100%"
                height="100%"
                preserveAspectRatio="xMidYMid slice"
                style={{
                    position: "absolute",
                    inset: 0,
                    filter: `blur(${40 * blend}px)`,
                }}
            >
                <defs>
                    <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
                        {colorStops.map((color, i) => (
                            <stop
                                key={i}
                                offset={`${(i / (colorStops.length - 1)) * 100}%`}
                                stopColor={color}
                            />
                        ))}
                    </linearGradient>
                </defs>

                {[...Array(3)].map((_, i) => (
                    <motion.ellipse
                        key={i}
                        cx="50%"
                        cy="50%"
                        rx={`${30 + i * 15}%`}
                        ry={`${20 + i * 10}%`}
                        fill={`url(#${gradientId})`}
                        fillOpacity={0.4 - i * 0.1}
                        initial={{ rotate: i * 60 }}
                        animate={{
                            rotate: [i * 60, i * 60 + 360],
                            cx: ["50%", `${45 + i * 5}%`, "50%"],
                            cy: ["50%", `${55 - i * 5}%`, "50%"],
                        }}
                        transition={{
                            rotate: {
                                duration: 20 / speed + i * 5,
                                repeat: Infinity,
                                ease: "linear",
                            },
                            cx: {
                                duration: 10 / speed + i * 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            },
                            cy: {
                                duration: 12 / speed + i * 3,
                                repeat: Infinity,
                                ease: "easeInOut",
                            },
                        }}
                        style={{
                            transformOrigin: "center",
                        }}
                    />
                ))}
            </svg>

            {/* Animated gradient overlay */}
            <motion.div
                style={{
                    position: "absolute",
                    inset: 0,
                    background: `
            radial-gradient(ellipse at 20% 30%, ${colorStops[0]}40 0%, transparent 50%),
            radial-gradient(ellipse at 80% 70%, ${colorStops[1]}40 0%, transparent 50%),
            radial-gradient(ellipse at 50% 50%, ${colorStops[2]}30 0%, transparent 60%)
          `,
                    opacity: 0.6,
                }}
                animate={{
                    scale: [1, 1.1, 1],
                    opacity: [0.5, 0.7, 0.5],
                }}
                transition={{
                    duration: 8 / speed,
                    repeat: Infinity,
                    ease: "easeInOut",
                }}
            />
        </motion.div>
    );
});

export default Aurora;
