'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { useIsDesktop } from '@/hooks/useMediaQuery';

interface PolaroidFrameProps {
    src: string;
    alt: string;
    caption?: string;
    rotation?: number;
    className?: string;
}

export default function PolaroidFrame({
    src,
    alt,
    caption,
    rotation = -2,
    className = '',
}: PolaroidFrameProps) {
    const isDesktop = useIsDesktop();

    return (
        <motion.div
            className={`polaroid relative ${className}`}
            style={{ rotate: `${rotation}deg` }}
            whileHover={isDesktop ? { rotate: 0, scale: 1.05 } : {}}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
        >
            {/* Tape sticker */}
            <div className="tape absolute -top-3 left-1/2 -translate-x-1/2 z-10" />

            {/* Image */}
            <div className="relative w-full aspect-square bg-gray-100 overflow-hidden">
                <Image
                    src={src}
                    alt={alt}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 400px"
                />
            </div>

            {/* Caption */}
            {caption && (
                <p className="mt-3 text-center font-handwritten text-lg text-text-secondary">
                    {caption}
                </p>
            )}
        </motion.div>
    );
}
