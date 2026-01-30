import { useState, useRef } from "react";
import { motion } from "framer-motion";

export default function TiltedCard({
    children,
    className = "",
    containerHeight = "300px",
    rotateAmount = 12,
    scaleOnHover = 1.05,
    showGlare = true,
}) {
    const cardRef = useRef(null);
    const [rotateX, setRotateX] = useState(0);
    const [rotateY, setRotateY] = useState(0);
    const [glarePosition, setGlarePosition] = useState({ x: 50, y: 50 });

    const handleMouseMove = (e) => {
        if (!cardRef.current) return;

        const rect = cardRef.current.getBoundingClientRect();
        const centerX = rect.left + rect.width / 2;
        const centerY = rect.top + rect.height / 2;

        const mouseX = e.clientX - centerX;
        const mouseY = e.clientY - centerY;

        const rotateXValue = (mouseY / (rect.height / 2)) * -rotateAmount;
        const rotateYValue = (mouseX / (rect.width / 2)) * rotateAmount;

        setRotateX(rotateXValue);
        setRotateY(rotateYValue);

        // Glare position
        const glareX = ((e.clientX - rect.left) / rect.width) * 100;
        const glareY = ((e.clientY - rect.top) / rect.height) * 100;
        setGlarePosition({ x: glareX, y: glareY });
    };

    const handleMouseLeave = () => {
        setRotateX(0);
        setRotateY(0);
        setGlarePosition({ x: 50, y: 50 });
    };

    return (
        <div
            style={{
                perspective: "1000px",
                height: containerHeight,
            }}
            className={className}
        >
            <motion.div
                ref={cardRef}
                onMouseMove={handleMouseMove}
                onMouseLeave={handleMouseLeave}
                animate={{
                    rotateX,
                    rotateY,
                }}
                whileHover={{ scale: scaleOnHover }}
                transition={{ type: "spring", stiffness: 300, damping: 20 }}
                style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "16px",
                    background: "linear-gradient(135deg, rgba(255,255,255,0.1), rgba(255,255,255,0.05))",
                    backdropFilter: "blur(10px)",
                    border: "1px solid rgba(255,255,255,0.2)",
                    position: "relative",
                    overflow: "hidden",
                    transformStyle: "preserve-3d",
                    cursor: "pointer",
                }}
            >
                {/* Glare effect */}
                {showGlare && (
                    <div
                        style={{
                            position: "absolute",
                            inset: 0,
                            background: `radial-gradient(ellipse at ${glarePosition.x}% ${glarePosition.y}%, rgba(255,255,255,0.3) 0%, transparent 60%)`,
                            pointerEvents: "none",
                            zIndex: 10,
                        }}
                    />
                )}

                {/* Content */}
                <div
                    style={{
                        position: "relative",
                        zIndex: 5,
                        height: "100%",
                        display: "flex",
                        flexDirection: "column",
                        justifyContent: "center",
                        alignItems: "center",
                        padding: "24px",
                        transform: "translateZ(20px)",
                    }}
                >
                    {children}
                </div>
            </motion.div>
        </div>
    );
}
