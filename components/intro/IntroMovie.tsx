'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface IntroMovieProps {
    onComplete: () => void;
}

export default function IntroMovie({ onComplete }: IntroMovieProps) {
    const [currentPage, setCurrentPage] = useState(0);
    const [mounted, setMounted] = useState(false);

    const pages = [
        { text: 'Once upon a time...', emoji: '📖' },
        { text: 'Two hearts found each other', emoji: '💕' },
        { text: 'And created a beautiful story', emoji: '✨' },
        { text: 'Our Story Begins...', emoji: '🌹' },
    ];

    useEffect(() => {
        setMounted(true);
    }, []);

    const handleNext = () => {
        if (currentPage < pages.length - 1) {
            setCurrentPage(currentPage + 1);
        } else {
            onComplete();
        }
    };

    const handleSkip = (e: React.MouseEvent) => {
        e.stopPropagation();
        onComplete();
    };

    return (
        <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 1 } }}
            className="fixed inset-0 z-[100] bg-gradient-to-br from-pink-50 via-rose-100 to-purple-100 flex items-center justify-center cursor-pointer"
            onClick={handleNext}
        >
            {/* Skip / Close button */}
            <motion.button
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.5 }}
                onClick={handleSkip}
                className="absolute top-6 right-6 md:top-8 md:right-8 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/80 shadow-lg flex items-center justify-center text-2xl md:text-3xl text-gray-500 hover:text-pink-500 hover:bg-white transition-all hover:scale-110 hover:rotate-90"
                style={{ cursor: 'pointer' }}
            >
                ✕
            </motion.button>

            <AnimatePresence mode="wait">
                <motion.div
                    key={currentPage}
                    initial={{ scale: 0.8, opacity: 0, y: 50 }}
                    animate={{ scale: 1, opacity: 1, y: 0 }}
                    exit={{ scale: 0.8, opacity: 0, y: -50 }}
                    transition={{
                        duration: 0.8,
                        ease: [0.43, 0.13, 0.23, 0.96]
                    }}
                    className="text-center px-8 w-full max-w-6xl"
                >
                    <motion.div
                        animate={{
                            scale: [1, 1.1, 1],
                            rotate: [0, 5, -5, 0]
                        }}
                        transition={{
                            duration: 3,
                            repeat: Infinity,
                            ease: "easeInOut"
                        }}
                        className="text-9xl md:text-[12rem] mb-8 md:mb-12"
                    >
                        {pages[currentPage].emoji}
                    </motion.div>

                    <motion.h1
                        className="font-handwritten text-6xl sm:text-7xl md:text-8xl lg:text-9xl text-pink-500 mb-8 md:mb-12 leading-tight"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.3, duration: 0.6 }}
                    >
                        {pages[currentPage].text}
                    </motion.h1>

                    <motion.p
                        className="font-body text-2xl md:text-3xl text-gray-400"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 0.7 }}
                        transition={{ delay: 0.6, duration: 0.6 }}
                    >
                        {currentPage === pages.length - 1 ? 'Tap to enter' : 'Tap to continue'}
                    </motion.p>

                    {/* Progress indicator */}
                    <motion.div
                        className="flex gap-3 justify-center mt-12"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.8 }}
                    >
                        {pages.map((_, index) => (
                            <div
                                key={index}
                                className={`h-2 rounded-full transition-all duration-500 ${index === currentPage
                                    ? 'w-12 bg-pink-400'
                                    : 'w-2 bg-pink-300 opacity-40'
                                    }`}
                            />
                        ))}
                    </motion.div>
                </motion.div>
            </AnimatePresence>

            {/* Floating hearts background - only render after mount */}
            {mounted && (
                <div className="absolute inset-0 overflow-hidden pointer-events-none">
                    {[...Array(15)].map((_, i) => (
                        <motion.div
                            key={i}
                            className="absolute text-5xl md:text-6xl opacity-10"
                            initial={{
                                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                                y: typeof window !== 'undefined' ? window.innerHeight + 100 : 1000,
                            }}
                            animate={{
                                y: -100,
                                x: Math.random() * (typeof window !== 'undefined' ? window.innerWidth : 1000),
                                rotate: 360,
                            }}
                            transition={{
                                duration: Math.random() * 8 + 10,
                                repeat: Infinity,
                                delay: Math.random() * 5,
                                ease: "linear"
                            }}
                        >
                            ❤️
                        </motion.div>
                    ))}
                </div>
            )}

            {/* Gradient overlay for depth */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/5 via-transparent to-transparent pointer-events-none" />
        </motion.div>
    );
}
