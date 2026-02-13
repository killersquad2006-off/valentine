'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoveLetterPopupProps {
    isOpen: boolean;
    onClose: () => void;
}

export default function LoveLetterPopup({ isOpen, onClose }: LoveLetterPopupProps) {
    const [phase, setPhase] = useState<'envelope' | 'letter'>('envelope');
    const [currentChar, setCurrentChar] = useState(0);

    const letter = `So
Yaaah 
Debangkita 
I Love You ❤️

33 Downtown e cook howar theke suru kore majh ratre voice message e propose kora we came a long way but ya finally you are mine and obviously i am yours . 

TBH I don't know je ami ki kore cooked theke fried , grilled, boiled hoe gechi maybe coz of all that time we spent together or all those late night talks or those eyes jisme main kabka doob chuka hoon ( i know ektu cliché hoe gelo ) but trust me tui amr life e na ele i wouldn't have believed ki erokom o hoy . To hain basically i am obsessed with you ektu tor theke dure thakle i start to miss you and maybe that's the reason amr moddhe eto dom elo that i could tell you that I Love youuu

I know life always smooth thakbe na—ups and downs thakbei. But tui thakle, I swear, I can face anything. Because you are my
dal chawal and also my chicken biryani... Tui amr luxury and necessity dutoi ....

Disclaimer : Etar kintu expiry date nei tum fass chuki hooo ..... 💕`;

    const handleOpenEnvelope = () => {
        setPhase('letter');
        // Typewriter effect
        let index = 0;
        const interval = setInterval(() => {
            setCurrentChar(index);
            index++;
            if (index > letter.length) {
                clearInterval(interval);
            }
        }, 25);
    };

    const handleClose = () => {
        setPhase('envelope');
        setCurrentChar(0);
        onClose();
    };

    return (
        <AnimatePresence>
            {isOpen && (
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    className="fixed inset-0 z-[300] flex items-center justify-center"
                    style={{ background: 'rgba(61, 43, 53, 0.6)', backdropFilter: 'blur(8px)' }}
                >
                    {/* Close button */}
                    <motion.button
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        transition={{ delay: 0.5 }}
                        onClick={handleClose}
                        className="absolute top-6 right-6 md:top-10 md:right-10 z-50 w-12 h-12 md:w-14 md:h-14 rounded-full bg-white/90 shadow-lg flex items-center justify-center text-2xl md:text-3xl text-gray-600 hover:text-pink-500 hover:bg-white transition-all hover:scale-110"
                    >
                        ✕
                    </motion.button>

                    <AnimatePresence mode="wait">
                        {phase === 'envelope' ? (
                            /* Envelope phase */
                            <motion.div
                                key="envelope"
                                initial={{ scale: 0.5, opacity: 0, y: 80 }}
                                animate={{ scale: 1, opacity: 1, y: 0 }}
                                exit={{ scale: 0.8, opacity: 0, y: -60 }}
                                transition={{ type: 'spring', duration: 0.8 }}
                                className="cursor-pointer px-6"
                                onClick={handleOpenEnvelope}
                            >
                                <div className="text-center space-y-10">
                                    {/* Envelope */}
                                    <motion.div
                                        animate={{
                                            y: [0, -15, 0],
                                            rotate: [0, 3, -3, 0],
                                        }}
                                        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                                        className="text-[10rem] md:text-[14rem] filter drop-shadow-2xl"
                                    >
                                        💌
                                    </motion.div>

                                    <motion.h2
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        transition={{ delay: 0.4 }}
                                        className="font-handwritten text-4xl md:text-6xl text-white drop-shadow-lg"
                                    >
                                        A Letter For You
                                    </motion.h2>

                                    <motion.p
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 0.8 }}
                                        transition={{ delay: 0.7 }}
                                        className="font-body text-xl md:text-2xl text-white/80"
                                    >
                                        Tap to open ✨
                                    </motion.p>
                                </div>
                            </motion.div>
                        ) : (
                            /* Scroll / Letter phase */
                            <motion.div
                                key="letter"
                                initial={{ scaleY: 0, opacity: 0 }}
                                animate={{ scaleY: 1, opacity: 1 }}
                                exit={{ scaleY: 0, opacity: 0 }}
                                transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                                className="w-full max-w-3xl mx-6 max-h-[85vh] overflow-y-auto"
                                style={{ originY: 0.5 }}
                            >
                                {/* Ancient scroll look */}
                                <div
                                    className="relative rounded-3xl p-10 md:p-16 shadow-2xl"
                                    style={{
                                        background: 'linear-gradient(180deg, #FDF6E9 0%, #F5EBDA 20%, #FDF6E9 50%, #F5EBDA 80%, #FDF6E9 100%)',
                                        boxShadow: '0 0 60px rgba(244, 114, 182, 0.3), inset 0 0 40px rgba(139, 90, 43, 0.08)',
                                    }}
                                >
                                    {/* Decorative top curl */}
                                    <div
                                        className="absolute top-0 left-0 right-0 h-8 rounded-t-3xl"
                                        style={{
                                            background: 'linear-gradient(180deg, #E8D5B7 0%, transparent 100%)',
                                        }}
                                    />

                                    {/* Wax seal */}
                                    <motion.div
                                        initial={{ scale: 0, rotate: -180 }}
                                        animate={{ scale: 1, rotate: 0 }}
                                        transition={{ delay: 0.5, type: 'spring' }}
                                        className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 md:w-20 md:h-20 rounded-full flex items-center justify-center text-3xl md:text-4xl shadow-xl"
                                        style={{
                                            background: 'radial-gradient(circle, #DC2626 0%, #991B1B 100%)',
                                        }}
                                    >
                                        ❤️
                                    </motion.div>

                                    {/* Letter content */}
                                    <div className="mt-8 border-4 border-double rounded-2xl p-8 md:p-12 space-y-2" style={{ borderColor: '#D4A574' }}>
                                        <pre className="font-handwritten text-2xl md:text-3xl whitespace-pre-wrap text-left leading-relaxed" style={{ color: '#4A3728' }}>
                                            {letter.substring(0, currentChar)}
                                            <motion.span
                                                animate={{ opacity: [1, 0] }}
                                                transition={{ duration: 0.5, repeat: Infinity }}
                                                style={{ color: '#D4A574' }}
                                            >
                                                |
                                            </motion.span>
                                        </pre>
                                    </div>

                                    {/* Decorative bottom curl */}
                                    <div
                                        className="absolute bottom-0 left-0 right-0 h-8 rounded-b-3xl"
                                        style={{
                                            background: 'linear-gradient(0deg, #E8D5B7 0%, transparent 100%)',
                                        }}
                                    />
                                </div>
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
