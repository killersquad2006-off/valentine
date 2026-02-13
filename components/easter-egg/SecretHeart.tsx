'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

export default function SecretHeart() {
    const [isFound, setIsFound] = useState(false);
    const [clicks, setClicks] = useState(0);

    const handleClick = () => {
        setClicks(clicks + 1);
        if (clicks >= 2) {
            setIsFound(true);
        }
    };

    return (
        <>
            {/* Hidden heart - positioned in bottom left corner */}
            <motion.div
                onClick={handleClick}
                className="fixed bottom-20 md:bottom-8 left-4 w-12 h-12 cursor-pointer z-40"
                whileHover={{ scale: 1.2 }}
                whileTap={{ scale: 0.9 }}
            >
                <motion.div
                    animate={{
                        opacity: [0.3, 0.6, 0.3],
                        scale: [1, 1.1, 1],
                    }}
                    transition={{
                        duration: 2,
                        repeat: Infinity,
                    }}
                    className="text-4xl"
                >
                    💝
                </motion.div>
            </motion.div>

            {/* Secret message reveal */}
            <AnimatePresence>
                {isFound && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0 }}
                        className="fixed inset-0 z-[150] bg-black/80 flex items-center justify-center p-4"
                        onClick={() => setIsFound(false)}
                    >
                        <motion.div
                            initial={{ rotateY: -90 }}
                            animate={{ rotateY: 0 }}
                            className="scrapbook-texture bg-gradient-to-br from-accent-pink to-accent-lavender rounded-3xl p-12 max-w-2xl text-center shadow-2xl"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.2, 1],
                                    rotate: [0, 10, -10, 0],
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                }}
                                className="text-8xl mb-6"
                            >
                                ✨💕✨
                            </motion.div>

                            <h2 className="font-heading text-4xl md:text-5xl text-white mb-6">
                                You found it!
                            </h2>

                            <p className="font-handwritten text-3xl md:text-4xl text-white mb-8">
                                "You are my favorite forever."
                            </p>

                            <p className="font-body text-white/90 text-lg mb-8">
                                Just like you found this secret, you found your way into my heart.
                                And there you'll stay, forever and always. 💕
                            </p>

                            <button
                                onClick={() => setIsFound(false)}
                                className="px-8 py-4 bg-white text-accent-pink rounded-full font-body font-semibold text-lg shadow-lg hover:scale-105 transition-transform"
                            >
                                Keep This Secret 💝
                            </button>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    );
}
