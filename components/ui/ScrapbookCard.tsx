'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ScrapbookCardProps {
    children: ReactNode;
    className?: string;
    delay?: number;
    style?: React.CSSProperties;
}

export default function ScrapbookCard({
    children,
    className = '',
    delay = 0,
    style,
}: ScrapbookCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay }}
            className={`scrapbook-texture bg-white rounded-2xl p-6 shadow-lg ${className}`}
            style={style}
        >
            {children}
        </motion.div>
    );
}
