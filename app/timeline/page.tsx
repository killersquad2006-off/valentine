'use client';

import { motion } from 'framer-motion';
import MilestoneCard from '@/components/timeline/MilestoneCard';
import { timelineData } from '@/data/timeline';
import ParticleSystem from '@/components/effects/ParticleSystem';

export default function TimelinePage() {
    return (
        <>
            <ParticleSystem type="petals" count={8} />

            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 2.5rem 2rem', position: 'relative', zIndex: 10 }}>
                {/* Header — same style as homepage */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <p className="font-heading" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: '#6B4F5C', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                        — Every Step —
                    </p>
                    <h1 className="font-handwritten" style={{ fontSize: 'clamp(3.5rem, 10vw, 6.5rem)', color: '#be185d', lineHeight: 1.1, marginBottom: '1rem' }}>
                        Our Journey
                    </h1>
                    <p className="font-body" style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: '#6B4F5C', maxWidth: '36rem', margin: '0 auto' }}>
                        Every moment with you is a treasure 💕
                    </p>
                </motion.div>

                {/* Desktop: Vertical roadmap with alternating sides */}
                <div className="hidden md:block relative">
                    {/* Center line */}
                    <div style={{ position: 'absolute', left: '50%', top: 0, bottom: 0, width: '3px', background: 'linear-gradient(to bottom, #f472b6, #fb7185, #c084fc)', transform: 'translateX(-50%)' }} />

                    <div className="space-y-24">
                        {timelineData.map((milestone, index) => {
                            const isLeft = index % 2 === 0;
                            return (
                                <div key={index} className="relative">
                                    {/* Heart connector */}
                                    <motion.div
                                        initial={{ scale: 0 }}
                                        whileInView={{ scale: 1 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: index * 0.1 }}
                                        style={{ position: 'absolute', left: '50%', top: '50%', transform: 'translate(-50%, -50%)', zIndex: 10, fontSize: '2rem', background: 'white', borderRadius: '50%', padding: '0.5rem', boxShadow: '0 4px 12px rgba(0,0,0,0.1)' }}
                                    >
                                        ❤️
                                    </motion.div>

                                    <div className={`grid grid-cols-2 gap-8 ${isLeft ? '' : 'direction-rtl'}`}>
                                        <div className={isLeft ? 'pr-12' : 'pl-12'}>
                                            {isLeft && <MilestoneCard milestone={milestone} index={index} isLeft={true} />}
                                        </div>
                                        <div className={isLeft ? 'pl-12' : 'pr-12'}>
                                            {!isLeft && <MilestoneCard milestone={milestone} index={index} isLeft={false} />}
                                        </div>
                                    </div>
                                </div>
                            );
                        })}
                    </div>
                </div>

                {/* Mobile: Scroll story scrapbook */}
                <div className="md:hidden space-y-8">
                    {timelineData.map((milestone, index) => (
                        <MilestoneCard key={index} milestone={milestone} index={index} />
                    ))}
                </div>

                {/* Footer message */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    className="scrapbook-texture"
                    style={{ textAlign: 'center', marginTop: '4rem', background: 'white', borderRadius: '1.5rem', padding: '2.5rem', boxShadow: '0 4px 20px rgba(0,0,0,0.08)' }}
                >
                    <p className="font-handwritten" style={{ fontSize: '2.2rem', color: '#be185d' }}>
                        And this is just the beginning...
                    </p>
                    <p className="font-body" style={{ color: '#6B4F5C', marginTop: '0.75rem', fontSize: '1rem' }}>
                        Here's to creating countless more beautiful memories together 💕
                    </p>
                </motion.div>
            </div>
        </>
    );
}
