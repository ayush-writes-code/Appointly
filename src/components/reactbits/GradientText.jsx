import { motion } from "framer-motion";

export default function GradientText({
    children,
    colors = ["#4F46E5", "#7C3AED", "#EC4899", "#F59E0B"],
    animationSpeed = 3,
    className = "",
    as: Component = "span",
}) {
    const gradientStyle = {
        background: `linear-gradient(90deg, ${colors.join(", ")}, ${colors[0]})`,
        backgroundSize: "200% 100%",
        WebkitBackgroundClip: "text",
        WebkitTextFillColor: "transparent",
        backgroundClip: "text",
    };

    return (
        <motion.span
            className={className}
            style={gradientStyle}
            animate={{
                backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
            }}
            transition={{
                duration: animationSpeed,
                repeat: Infinity,
                ease: "linear",
            }}
        >
            {children}
        </motion.span>
    );
}
