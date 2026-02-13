'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { GalleryItem } from '@/data/gallery';

interface LightboxProps {
    item: GalleryItem | null;
    onClose: () => void;
    onNext: () => void;
    onPrev: () => void;
}

export default function Lightbox({ item, onClose, onNext, onPrev }: LightboxProps) {
    if (!item) return null;

    return (
        <AnimatePresence>
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                onClick={onClose}
                className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center p-4"
            >
                {/* Close button */}
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-white text-4xl hover:scale-110 transition-transform z-10"
                >
                    ×
                </button>

                {/* Previous button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onPrev();
                    }}
                    className="absolute left-4 text-white text-4xl hover:scale-110 transition-transform z-10"
                >
                    ‹
                </button>

                {/* Next button */}
                <button
                    onClick={(e) => {
                        e.stopPropagation();
                        onNext();
                    }}
                    className="absolute right-4 text-white text-4xl hover:scale-110 transition-transform z-10"
                >
                    ›
                </button>

                {/* Image */}
                <motion.div
                    key={item.id}
                    initial={{ scale: 0.8, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.8, opacity: 0 }}
                    onClick={(e) => e.stopPropagation()}
                    className="relative max-w-5xl max-h-[80vh] w-full"
                >
                    <div className="relative w-full h-full">
                        <img
                            src={item.src}
                            alt={item.alt}
                            className="w-full h-full object-contain rounded-lg"
                        />
                    </div>

                    {/* Caption */}
                    <motion.div
                        initial={{ y: 20, opacity: 0 }}
                        animate={{ y: 0, opacity: 1 }}
                        transition={{ delay: 0.2 }}
                        className="mt-4 text-center"
                    >
                        <p className="font-handwritten text-2xl text-white">
                            {item.caption}
                        </p>
                    </motion.div>
                </motion.div>
            </motion.div>
        </AnimatePresence>
    );
}
