'use client';

import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface CelebrationOverlayProps {
    onClose?: () => void;
}

export default function CelebrationOverlay({ onClose }: CelebrationOverlayProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;

        // Confetti particles
        const confetti: Array<{
            x: number;
            y: number;
            vx: number;
            vy: number;
            color: string;
            size: number;
            rotation: number;
            rotationSpeed: number;
        }> = [];

        // Create confetti
        for (let i = 0; i < 150; i++) {
            confetti.push({
                x: Math.random() * canvas.width,
                y: -20,
                vx: (Math.random() - 0.5) * 4,
                vy: Math.random() * 3 + 2,
                color: ['#FF9ECF', '#FFC1DA', '#FADADD', '#E8C3FF'][Math.floor(Math.random() * 4)],
                size: Math.random() * 8 + 4,
                rotation: Math.random() * Math.PI * 2,
                rotationSpeed: (Math.random() - 0.5) * 0.1,
            });
        }

        let animationFrame: number;
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            confetti.forEach((particle) => {
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.rotation += particle.rotationSpeed;
                particle.vy += 0.1; // Gravity

                ctx.save();
                ctx.translate(particle.x, particle.y);
                ctx.rotate(particle.rotation);
                ctx.fillStyle = particle.color;
                ctx.fillRect(-particle.size / 2, -particle.size / 2, particle.size, particle.size);
                ctx.restore();

                // Reset if out of bounds
                if (particle.y > canvas.height) {
                    particle.y = -20;
                    particle.x = Math.random() * canvas.width;
                }
            });

            animationFrame = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            cancelAnimationFrame(animationFrame);
        };
    }, []);

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[200] bg-gradient-to-br from-accent-pink/90 via-accent-rose/90 to-accent-lavender/90 flex items-center justify-center"
        >
            {/* Confetti canvas */}
            <canvas ref={canvasRef} className="absolute inset-0" />

            {/* Content */}
            <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.8, delay: 0.2 }}
                className="relative z-10 text-center space-y-8 px-4"
            >
                {/* Heart */}
                <motion.div
                    animate={{
                        scale: [1, 1.2, 1],
                    }}
                    transition={{
                        scale: { duration: 2, repeat: Infinity },
                    }}
                    className="text-9xl filter drop-shadow-2xl"
                >
                    ❤️
                </motion.div>

                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 }}
                    className="space-y-4"
                >
                    <h1 className="font-heading text-5xl md:text-7xl text-white drop-shadow-lg">
                        Yay! 🎉
                    </h1>

                    <p className="font-handwritten text-3xl md:text-5xl text-white drop-shadow-lg">
                        You made my heart so happy!
                    </p>

                    <p className="font-body text-xl md:text-2xl text-white/90 max-w-2xl mx-auto">
                        I promise to cherish every moment with you, to make you smile every day,
                        and to love you more with each passing second.
                    </p>
                </motion.div>

                {onClose && (
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 1 }}
                        onClick={onClose}
                        className="mt-8 px-8 py-4 bg-white text-accent-pink rounded-full font-body font-semibold text-lg shadow-xl hover:scale-105 transition-transform"
                    >
                        Our Love Letter 💕
                    </motion.button>
                )}
            </motion.div>

            {/* Floating hearts - only render after mount */}
            {mounted && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(20)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute text-4xl"
                            initial={{
                                x: Math.random() * window.innerWidth,
                                y: window.innerHeight + 50,
                                opacity: 0.6,
                            }}
                            animate={{
                                y: -50,
                                opacity: 0,
                            }}
                            transition={{
                                duration: Math.random() * 3 + 3,
                                repeat: Infinity,
                                delay: Math.random() * 2,
                            }}
                        >
                            💕
                        </motion.div>
                    ))}
                </div>
            )}
        </motion.div>
    );
}
