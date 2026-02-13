'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function LoveLetterUnlock() {
    const [isOpen, setIsOpen] = useState(false);
    const [currentChar, setCurrentChar] = useState(0);

    const letter = `My Dearest Love,

Every day with you is a new page in our beautiful story. You make my heart sing with joy, and my soul dance with happiness.

I cherish every moment we spend together - from quiet mornings to starlit nights. You are my sunshine on cloudy days, my comfort in difficult times, and my celebration in moments of joy.

Thank you for being you, for loving me, and for making every day feel like Valentine's Day.

Forever and always,
Your Valentine 💕`;

    const handleOpen = () => {
        setIsOpen(true);
        // Typewriter effect
        let index = 0;
        const interval = setInterval(() => {
            setCurrentChar(index);
            index++;
            if (index > letter.length) {
                clearInterval(interval);
            }
        }, 30);
    };

    return (
        <section className="py-24 px-6">
            <div className="max-w-3xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-center"
                >
                    <AnimatePresence mode="wait">
                        {!isOpen ? (
                            <motion.div
                                key="envelope"
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                exit={{ opacity: 0, scale: 0.8 }}
                                className="cursor-pointer"
                                onClick={handleOpen}
                            >
                                <motion.div
                                    whileHover={{ scale: 1.05, rotate: 2 }}
                                    className="scrapbook-texture bg-white rounded-3xl p-12 shadow-2xl relative"
                                >
                                    <div className="text-8xl mb-4">💌</div>
                                    <h3 className="font-handwritten text-3xl text-accent-pink mb-2">
                                        A Letter For You
                                    </h3>
                                    <p className="font-body text-text-secondary">
                                        Click to open
                                    </p>

                                    {/* Wax seal */}
                                    <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-accent-rose to-accent-pink shadow-lg flex items-center justify-center text-2xl">
                                        ❤️
                                    </div>
                                </motion.div>
                            </motion.div>
                        ) : (
                            <motion.div
                                key="letter"
                                initial={{ opacity: 0, rotateX: -90 }}
                                animate={{ opacity: 1, rotateX: 0 }}
                                transition={{ duration: 0.6 }}
                                className="scrapbook-texture bg-gradient-to-br from-white to-primary-secondary rounded-3xl p-8 md:p-12 shadow-2xl"
                            >
                                <div className="border-4 border-double border-accent-pink rounded-2xl p-6 md:p-8">
                                    <pre className="font-handwritten text-xl md:text-2xl text-text-primary whitespace-pre-wrap text-left leading-relaxed">
                                        {letter.substring(0, currentChar)}
                                        <motion.span
                                            animate={{ opacity: [1, 0] }}
                                            transition={{ duration: 0.5, repeat: Infinity }}
                                        >
                                            |
                                        </motion.span>
                                    </pre>
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            </div>
        </section>
    );
}
