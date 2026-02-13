'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '@/lib/constants';

export default function DesktopNav() {
    const pathname = usePathname();

    return (
        <motion.nav
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            className="hidden md:block fixed top-0 left-0 right-0 z-50"
        >
            <div
                style={{
                    background: 'rgba(255, 255, 255, 0.97)',
                    borderBottom: '1px solid #fce7f3',
                    boxShadow: '0 2px 20px rgba(244, 114, 182, 0.08)',
                }}
            >
                <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '1.2rem 3rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                        <Link href="/">
                            <motion.h1
                                className="font-handwritten"
                                style={{ fontSize: '2.4rem', color: '#be185d', letterSpacing: '0.02em' }}
                                whileHover={{ scale: 1.03 }}
                            >
                                I Love You Debangkita 💕
                            </motion.h1>
                        </Link>

                        <div style={{ display: 'flex', alignItems: 'center', gap: '3.5rem' }}>
                            {NAV_ITEMS.map((item, index) => {
                                const isActive = pathname === item.href;
                                return (
                                    <div key={item.href} style={{ display: 'flex', alignItems: 'center', gap: '3.5rem' }}>
                                        <Link href={item.href}>
                                            <motion.span
                                                style={{
                                                    fontFamily: 'var(--font-poppins), sans-serif',
                                                    fontSize: '1.05rem',
                                                    fontWeight: isActive ? 600 : 400,
                                                    color: isActive ? '#be185d' : '#6b7280',
                                                    letterSpacing: '0.03em',
                                                    position: 'relative',
                                                    cursor: 'pointer',
                                                    transition: 'color 0.2s ease',
                                                }}
                                                whileHover={{ color: '#ec4899' }}
                                            >
                                                {item.name}
                                                {isActive && (
                                                    <motion.div
                                                        layoutId="navUnderline"
                                                        style={{
                                                            position: 'absolute',
                                                            bottom: '-6px',
                                                            left: 0,
                                                            right: 0,
                                                            height: '2px',
                                                            background: '#be185d',
                                                            borderRadius: '1px',
                                                        }}
                                                    />
                                                )}
                                            </motion.span>
                                        </Link>
                                        {/* Dot separator */}
                                        {index < NAV_ITEMS.length - 1 && (
                                            <span style={{ color: '#d1d5db', fontSize: '0.5rem' }}>●</span>
                                        )}
                                    </div>
                                );
                            })}
                        </div>
                    </div>
                </div>
            </div>
        </motion.nav>
    );
}
