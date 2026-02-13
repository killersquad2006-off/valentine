'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import ScrapbookCard from '@/components/ui/ScrapbookCard';
import PolaroidFrame from '@/components/ui/PolaroidFrame';
import { RELATIONSHIP_START_DATE } from '@/lib/constants';

interface TimeLeft {
    years: number;
    months: number;
    days: number;
    hours: number;
    minutes: number;
    seconds: number;
}

export default function CountdownTimer() {
    const [timeLeft, setTimeLeft] = useState<TimeLeft>({
        years: 0,
        months: 0,
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0,
    });

    useEffect(() => {
        const calculateTimeLeft = () => {
            const now = new Date();
            const diff = now.getTime() - RELATIONSHIP_START_DATE.getTime();

            const years = Math.floor(diff / (1000 * 60 * 60 * 24 * 365));
            const months = Math.floor((diff % (1000 * 60 * 60 * 24 * 365)) / (1000 * 60 * 60 * 24 * 30));
            const days = Math.floor((diff % (1000 * 60 * 60 * 24 * 30)) / (1000 * 60 * 60 * 24));
            const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
            const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
            const seconds = Math.floor((diff % (1000 * 60)) / 1000);

            setTimeLeft({ years, months, days, hours, minutes, seconds });
        };

        calculateTimeLeft();
        const timer = setInterval(calculateTimeLeft, 1000);

        return () => clearInterval(timer);
    }, []);

    const timeUnits = [
        { label: 'Years', value: timeLeft.years, gradient: 'linear-gradient(135deg, #be185d, #ec4899)' },
        { label: 'Months', value: timeLeft.months, gradient: 'linear-gradient(135deg, #ec4899, #f472b6)' },
        { label: 'Days', value: timeLeft.days, gradient: 'linear-gradient(135deg, #f472b6, #c084fc)' },
        { label: 'Hours', value: timeLeft.hours, gradient: 'linear-gradient(135deg, #c084fc, #be185d)' },
        { label: 'Minutes', value: timeLeft.minutes, gradient: 'linear-gradient(135deg, #be185d, #ec4899)' },
        { label: 'Seconds', value: timeLeft.seconds, gradient: 'linear-gradient(135deg, #ec4899, #f472b6)' },
    ];

    return (
        <section style={{ width: '100%', display: 'flex', justifyContent: 'center', padding: '5rem 2rem' }}>
            <div style={{ maxWidth: '64rem', width: '100%', margin: '0 auto' }}>
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', textAlign: 'center', gap: '3rem' }}
                >
                    <h2 className="font-handwritten" style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', color: '#be185d' }}>
                        Counting every moment since the day my heart chose you
                    </h2>

                    {/* Centered relationship image */}
                    <div style={{ width: '100%', maxWidth: '22rem', margin: '0 auto' }}>
                        <PolaroidFrame
                            src="/images/relationship-start.jpeg"
                            alt="The day we became us"
                            caption="Where it all began ❤️"
                            rotation={0}
                        />
                    </div>

                    {/* Countdown grid */}
                    <div className="grid grid-cols-2 md:grid-cols-6" style={{ gap: '1.2rem', width: '100%' }}>
                        {timeUnits.map((unit, index) => (
                            <motion.div
                                key={unit.label}
                                initial={{ opacity: 0, scale: 0.5 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.1 }}
                            >
                                <ScrapbookCard style={{ padding: '1.5rem', textAlign: 'center' }}>
                                    <motion.div
                                        key={unit.value}
                                        initial={{ scale: 1.2 }}
                                        animate={{ scale: 1 }}
                                        className="font-heading"
                                        style={{
                                            fontSize: 'clamp(2.5rem, 5vw, 3.5rem)',
                                            fontWeight: 700,
                                            background: unit.gradient,
                                            WebkitBackgroundClip: 'text',
                                            WebkitTextFillColor: 'transparent',
                                            backgroundClip: 'text',
                                            marginBottom: '0.4rem',
                                        }}
                                    >
                                        {unit.value.toString().padStart(2, '0')}
                                    </motion.div>
                                    <div className="font-body" style={{ fontSize: '0.85rem', color: '#6B4F5C', fontWeight: 600, textTransform: 'uppercase', letterSpacing: '0.08em' }}>
                                        {unit.label}
                                    </div>
                                </ScrapbookCard>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
