'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import Lightbox from '@/components/gallery/Lightbox';
import ParticleSystem from '@/components/effects/ParticleSystem';
import { galleryData, GalleryItem } from '@/data/gallery';

export default function GalleryPage() {
    const [selectedItem, setSelectedItem] = useState<GalleryItem | null>(null);
    const [currentIndex, setCurrentIndex] = useState(0);

    const openLightbox = (item: GalleryItem, index: number) => {
        setSelectedItem(item);
        setCurrentIndex(index);
    };

    const closeLightbox = () => {
        setSelectedItem(null);
    };

    const nextImage = () => {
        const nextIndex = (currentIndex + 1) % galleryData.length;
        setCurrentIndex(nextIndex);
        setSelectedItem(galleryData[nextIndex]);
    };

    const prevImage = () => {
        const prevIndex = (currentIndex - 1 + galleryData.length) % galleryData.length;
        setCurrentIndex(prevIndex);
        setSelectedItem(galleryData[prevIndex]);
    };

    return (
        <>
            <ParticleSystem type="hearts" count={10} />

            <div style={{ maxWidth: '80rem', margin: '0 auto', padding: '0 2.5rem 2rem', position: 'relative', zIndex: 10 }}>
                {/* Header — same style as homepage */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <p className="font-heading" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: '#6B4F5C', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                        — Cherished —
                    </p>
                    <h1 className="font-handwritten" style={{ fontSize: 'clamp(3.5rem, 10vw, 6.5rem)', color: '#be185d', lineHeight: 1.1, marginBottom: '1rem' }}>
                        Our Memories
                    </h1>
                    <p className="font-body" style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: '#6B4F5C', maxWidth: '36rem', margin: '0 auto' }}>
                        Every picture tells our story 📸
                    </p>
                </motion.div>

                {/* Desktop: Masonry gallery */}
                <div className="hidden md:block">
                    <div className="columns-3 gap-6 space-y-6">
                        {galleryData.map((item, index) => (
                            <motion.div
                                key={item.id}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: index * 0.05 }}
                                whileHover={{ scale: 1.03, rotate: 1 }}
                                onClick={() => openLightbox(item, index)}
                                className="break-inside-avoid cursor-pointer mb-6"
                            >
                                <div className="polaroid">
                                    <div className="relative w-full overflow-hidden rounded-lg" style={{ background: '#f9f0f5' }}>
                                        <img
                                            src={item.src}
                                            alt={item.alt}
                                            className="w-full h-auto object-cover"
                                            loading="lazy"
                                        />
                                    </div>
                                    <p className="font-casual" style={{ marginTop: '0.75rem', textAlign: 'center', fontSize: '1.1rem', color: '#6B4F5C' }}>
                                        {item.caption}
                                    </p>
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </div>

                {/* Mobile: Swipe album */}
                <div className="md:hidden space-y-8">
                    {galleryData.map((item, index) => (
                        <motion.div
                            key={item.id}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.05 }}
                            onClick={() => openLightbox(item, index)}
                            className="cursor-pointer"
                        >
                            <div className="polaroid">
                                <div className="relative w-full aspect-square overflow-hidden rounded-lg" style={{ background: '#f9f0f5' }}>
                                    <img
                                        src={item.src}
                                        alt={item.alt}
                                        className="w-full h-full object-cover"
                                        loading="lazy"
                                    />
                                </div>
                                <p className="font-casual" style={{ marginTop: '0.75rem', textAlign: 'center', fontSize: '1.2rem', color: '#6B4F5C' }}>
                                    {item.caption}
                                </p>
                            </div>
                        </motion.div>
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
                    <p className="font-handwritten" style={{ fontSize: '2.2rem', color: '#be185d', marginBottom: '0.75rem' }}>
                        Every moment with you is picture perfect
                    </p>
                    <p className="font-body" style={{ color: '#6B4F5C', fontSize: '1rem' }}>
                        Can't wait to fill a thousand more albums with our adventures 💕
                    </p>
                </motion.div>
            </div>

            {/* Lightbox */}
            <Lightbox
                item={selectedItem}
                onClose={closeLightbox}
                onNext={nextImage}
                onPrev={prevImage}
            />
        </>
    );
}
