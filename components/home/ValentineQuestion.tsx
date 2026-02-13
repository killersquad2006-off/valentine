'use client';

import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import HeartButton from '@/components/ui/HeartButton';
import { useIsMobile } from '@/hooks/useMediaQuery';

interface ValentineQuestionProps {
    onYes: () => void;
}

export default function ValentineQuestion({ onYes }: ValentineQuestionProps) {
    const [noPosition, setNoPosition] = useState({ x: 0, y: 0 });
    const [noAttempts, setNoAttempts] = useState(0);
    const isMobile = useIsMobile();
    const noButtonRef = useRef<HTMLDivElement>(null);

    const handleNoHover = () => {
        if (isMobile) return;
        const maxX = window.innerWidth - 200;
        const maxY = window.innerHeight - 100;
        setNoPosition({
            x: Math.random() * maxX - maxX / 2,
            y: Math.random() * maxY - maxY / 2,
        });
        setNoAttempts(noAttempts + 1);
    };

    const handleNoClick = () => {
        if (!isMobile) return;
        setNoPosition({
            x: (Math.random() > 0.5 ? 1 : -1) * 300,
            y: (Math.random() > 0.5 ? 1 : -1) * 200,
        });
        setNoAttempts(noAttempts + 1);
    };

    return (
        <section style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '5rem 2rem' }}>
            <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="scrapbook-texture"
                style={{
                    background: 'white',
                    borderRadius: '1.5rem',
                    padding: 'clamp(2.5rem, 5vw, 5rem)',
                    boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.1)',
                    textAlign: 'center',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    gap: '2.5rem',
                    width: '100%',
                    maxWidth: '48rem',
                }}
            >
                <motion.div
                    animate={{ scale: [1, 1.1, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    style={{ fontSize: 'clamp(5rem, 12vw, 10rem)' }}
                >
                    💝
                </motion.div>

                <h2 className="font-handwritten" style={{ fontSize: 'clamp(2.8rem, 7vw, 5rem)', color: '#be185d', lineHeight: 1.2 }}>
                    Will you be my Valentine?
                </h2>

                {noAttempts > 3 && (
                    <motion.p
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="font-casual"
                        style={{ fontSize: '1.6rem', color: '#ec4899', fontWeight: 600 }}
                    >
                        Come on, you know you want to say yes! 💕
                    </motion.p>
                )}

                <div style={{ display: 'flex', flexDirection: 'row', gap: '2rem', justifyContent: 'center', alignItems: 'center', position: 'relative', paddingTop: '1rem', flexWrap: 'wrap' }}>
                    <HeartButton onClick={onYes}>
                        YES! 💕
                    </HeartButton>

                    <motion.div
                        ref={noButtonRef}
                        animate={noPosition}
                        transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                        onMouseEnter={handleNoHover}
                        onClick={handleNoClick}
                        className="relative"
                    >
                        <HeartButton variant="secondary">
                            No...
                        </HeartButton>
                    </motion.div>
                </div>
            </motion.div>
        </section>
    );
}
