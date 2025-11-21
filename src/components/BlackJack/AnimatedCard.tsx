import React, { useEffect, useState } from "react";
import { motion, useAnimation } from "framer-motion";

interface AnimatedCardProps {
    from: { x: number; y: number };
    to: { x: number; y: number };
    width: number;
    height: number;
    children: React.ReactNode;
    delay?: number;
    onAnimationEnd?: () => void;
}

const AnimatedCard: React.FC<AnimatedCardProps> = ({
    from,
    to,
    width,
    height,
    children,
    delay = 0,
    onAnimationEnd
}) => {
    const controls = useAnimation();
    const [isAnimating, setIsAnimating] = useState(true);

    useEffect(() => {
        const midX = (from.x + to.x) / 2;
        const midY = Math.min(from.y, to.y) - 150; // Поднимаем дугу вверх

        const keyframes = [
            { x: from.x, y: from.y },
            { x: midX, y: midY },
            { x: to.x, y: to.y },
        ];

        const animate = async () => {
            await controls.start({
                x: keyframes.map((k) => k.x),
                y: keyframes.map((k) => k.y),
                transition: {
                    duration: 0.8,
                    delay,
                    ease: "easeInOut",
                },
            });
            setIsAnimating(false);
            if (onAnimationEnd) onAnimationEnd();
        };

        animate();
    }, [controls, from, to, delay, onAnimationEnd]);

    return (
        <motion.svg
            initial={{ x: from.x, y: from.y, rotate: 0, opacity: 1 }}
            animate={controls}
            style={{
                position: "absolute",
                width,
                height,
                zIndex: isAnimating ? 10 : 5,
            }}
        >
            {children}
        </motion.svg>
    );
};

export default AnimatedCard;
