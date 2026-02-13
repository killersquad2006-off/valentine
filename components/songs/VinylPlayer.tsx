'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';

interface VinylPlayerProps {
    isPlaying: boolean;
    coverImage: string;
    title: string;
}

export default function VinylPlayer({ isPlaying, coverImage, title }: VinylPlayerProps) {
    return (
        <div className="relative w-64 h-64 mx-auto">
            {/* Vinyl record */}
            <motion.div
                animate={{ rotate: isPlaying ? 360 : 0 }}
                transition={{
                    duration: 3,
                    repeat: isPlaying ? Infinity : 0,
                    ease: 'linear',
                }}
                className="absolute inset-0 rounded-full bg-gradient-to-br from-gray-900 via-gray-800 to-black shadow-2xl"
            >
                {/* Grooves */}
                <div className="absolute inset-4 rounded-full border-2 border-gray-700 opacity-30" />
                <div className="absolute inset-8 rounded-full border-2 border-gray-700 opacity-30" />
                <div className="absolute inset-12 rounded-full border-2 border-gray-700 opacity-30" />

                {/* Center label */}
                <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-br from-accent-pink to-accent-rose flex items-center justify-center shadow-lg">
                        <span className="text-white text-2xl">♪</span>
                    </div>
                </div>
            </motion.div>

            {/* Album cover (slides out when playing) */}
            <motion.div
                animate={{ x: isPlaying ? -30 : 0, rotate: isPlaying ? -10 : 0 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
                className="absolute inset-0 rounded-lg overflow-hidden shadow-2xl bg-white p-2"
            >
                <div className="relative w-full h-full rounded-lg overflow-hidden">
                    <Image
                        src={coverImage}
                        alt={title}
                        fill
                        className="object-cover"
                        sizes="256px"
                    />
                </div>
            </motion.div>
        </div>
    );
}
