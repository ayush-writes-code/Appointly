import { motion } from "framer-motion";

export default function SplitText({
    text,
    className = "",
    delay = 0,
    duration = 0.05,
    staggerChildren = 0.03,
    type = "words", // "words" | "chars"
}) {
    const items = type === "words" ? text.split(" ") : text.split("");

    const container = {
        hidden: { opacity: 0 },
        visible: {
            opacity: 1,
            transition: {
                delayChildren: delay,
                staggerChildren: staggerChildren,
            },
        },
    };

    const child = {
        hidden: {
            opacity: 0,
            y: 20,
            filter: "blur(10px)",
        },
        visible: {
            opacity: 1,
            y: 0,
            filter: "blur(0px)",
            transition: {
                type: "spring",
                damping: 12,
                stiffness: 100,
            },
        },
    };

    return (
        <motion.span
            className={className}
            variants={container}
            initial="hidden"
            animate="visible"
            style={{ display: "inline-flex", flexWrap: "wrap", gap: type === "words" ? "0.3em" : 0 }}
        >
            {items.map((item, index) => (
                <motion.span
                    key={index}
                    variants={child}
                    style={{ display: "inline-block" }}
                >
                    {item}
                    {type === "words" && index < items.length - 1 ? "" : ""}
                </motion.span>
            ))}
        </motion.span>
    );
}
