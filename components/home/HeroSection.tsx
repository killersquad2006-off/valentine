'use client';

import { motion } from 'framer-motion';
import PolaroidFrame from '@/components/ui/PolaroidFrame';

export default function HeroSection() {
    return (
        <section style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '6rem 2rem' }}>
            <div style={{ maxWidth: '72rem', width: '100%', margin: '0 auto' }}>
                <div className="grid md:grid-cols-2 gap-20 items-center">
                    {/* Left: Love paragraph */}
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        style={{ display: 'flex', flexDirection: 'column', gap: '2.5rem', textAlign: 'center' }}
                    >
                        <div>
                            <p className="font-heading" style={{ fontSize: 'clamp(1.2rem, 2.5vw, 1.6rem)', color: '#6B4F5C', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                                — Happy —
                            </p>
                            <h1 className="font-handwritten" style={{ fontSize: 'clamp(3.5rem, 10vw, 6.5rem)', color: '#be185d', lineHeight: 1.1 }}>
                                Valentine's Day
                            </h1>
                        </div>

                        <p className="font-body" style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: '#3D2B35', lineHeight: 1.9, fontWeight: 400 }}>
                            Every moment with you feels like a dream come true. From the first time our eyes met
                            to every laugh we've shared, you've filled my life with endless joy and love.
                            You are my best friend, my partner, and my forever Valentine.
                        </p>

                        <p className="font-handwritten" style={{ fontSize: 'clamp(1.8rem, 3.5vw, 2.8rem)', color: '#ec4899' }}>
                            Forever yours, with all my heart 💕
                        </p>
                    </motion.div>

                    {/* Right: Polaroid photos */}
                    <motion.div
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative h-[500px] flex items-center justify-center"
                    >
                        <div className="absolute top-0 left-4 md:left-0 w-64 md:w-72">
                            <PolaroidFrame
                                src="/images/couple-1.jpg"
                                alt="Our first photo together"
                                caption="The beginning"
                                rotation={-5}
                            />
                        </div>

                        <div className="absolute bottom-0 right-4 md:right-0 w-64 md:w-72">
                            <PolaroidFrame
                                src="/images/couple-2.jpg"
                                alt="Our favorite moment"
                                caption="Forever together"
                                rotation={3}
                            />
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
