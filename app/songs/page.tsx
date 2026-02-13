'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import VinylPlayer from '@/components/songs/VinylPlayer';
import AudioPlayer from '@/components/songs/AudioPlayer';
import ScrapbookCard from '@/components/ui/ScrapbookCard';
import ParticleSystem from '@/components/effects/ParticleSystem';
import { songsData, voiceMessages } from '@/data/songs';

export default function SongsPage() {
    const [currentSong, setCurrentSong] = useState(0);
    const [isPlaying, setIsPlaying] = useState(false);

    return (
        <>
            <ParticleSystem type="fireflies" count={15} />

            <div style={{ maxWidth: '72rem', margin: '0 auto', padding: '0 2.5rem 2rem', position: 'relative', zIndex: 10 }}>
                {/* Header — same style as homepage */}
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    style={{ textAlign: 'center', marginBottom: '4rem' }}
                >
                    <p className="font-heading" style={{ fontSize: 'clamp(1.1rem, 2vw, 1.4rem)', color: '#6B4F5C', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.5rem' }}>
                        — Listen To —
                    </p>
                    <h1 className="font-handwritten" style={{ fontSize: 'clamp(3.5rem, 10vw, 6.5rem)', color: '#be185d', lineHeight: 1.1, marginBottom: '1rem' }}>
                        Our Soundtrack
                    </h1>
                    <p className="font-body" style={{ fontSize: 'clamp(1rem, 2vw, 1.2rem)', color: '#6B4F5C', maxWidth: '36rem', margin: '0 auto' }}>
                        Songs that remind me of you 🎵
                    </p>
                </motion.div>

                {/* Main player */}
                <ScrapbookCard className="mb-12">
                    <div className="grid md:grid-cols-2 gap-8 items-center">
                        {/* Vinyl player */}
                        <div>
                            <VinylPlayer
                                isPlaying={isPlaying}
                                coverImage={songsData[currentSong].coverImage}
                                title={songsData[currentSong].title}
                            />
                        </div>

                        {/* Song info and controls */}
                        <div className="space-y-6">
                            <div>
                                <h2 className="font-heading" style={{ fontSize: '1.8rem', color: '#be185d', fontWeight: 700, marginBottom: '0.5rem' }}>
                                    {songsData[currentSong].title}
                                </h2>
                                <p className="font-body" style={{ color: '#6B4F5C', fontSize: '1.1rem' }}>
                                    {songsData[currentSong].artist}
                                </p>
                            </div>

                            <div className="scrapbook-texture" style={{ background: '#FFF0F5', borderRadius: '0.75rem', padding: '1rem' }}>
                                <p className="font-casual" style={{ fontSize: '1.3rem', color: '#ec4899', fontWeight: 500 }}>
                                    {songsData[currentSong].dedication}
                                </p>
                            </div>

                            <AudioPlayer
                                audioUrl={songsData[currentSong].audioUrl}
                                onPlayingChange={setIsPlaying}
                            />
                        </div>
                    </div>
                </ScrapbookCard>

                {/* Song list */}
                <div className="grid md:grid-cols-3 gap-6">
                    {songsData.map((song, index) => (
                        <motion.div
                            key={index}
                            whileHover={{ scale: 1.03 }}
                            onClick={() => {
                                setCurrentSong(index);
                                setIsPlaying(false);
                            }}
                            style={{
                                cursor: 'pointer',
                                outline: currentSong === index ? '3px solid #f472b6' : 'none',
                                borderRadius: '1rem',
                            }}
                        >
                            <ScrapbookCard>
                                <div className="aspect-square relative rounded-lg overflow-hidden mb-3" style={{ background: '#f9f0f5' }}>
                                    <img
                                        src={song.coverImage}
                                        alt={song.title}
                                        className="w-full h-full object-cover"
                                    />
                                </div>
                                <h3 className="font-body" style={{ fontWeight: 600, color: '#3D2B35' }}>
                                    {song.title}
                                </h3>
                                <p className="font-body" style={{ fontSize: '0.875rem', color: '#6B4F5C' }}>
                                    {song.artist}
                                </p>
                            </ScrapbookCard>
                        </motion.div>
                    ))}
                </div>

                {/* Voice messages section */}
                <motion.div
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    style={{ marginTop: '4rem' }}
                >
                    <div style={{ textAlign: 'center', marginBottom: '2rem' }}>
                        <p className="font-heading" style={{ fontSize: '1rem', color: '#6B4F5C', fontWeight: 600, letterSpacing: '0.15em', textTransform: 'uppercase', marginBottom: '0.3rem' }}>
                            — Special —
                        </p>
                        <h2 className="font-handwritten" style={{ fontSize: '2.8rem', color: '#be185d' }}>
                            Voice Messages 💌
                        </h2>
                    </div>

                    <div className="grid md:grid-cols-2 gap-6">
                        {voiceMessages.map((vm, i) => (
                            <ScrapbookCard key={i}>
                                <div className="flex items-center gap-4">
                                    <div style={{ fontSize: '3rem' }}>🎙️</div>
                                    <div className="flex-1">
                                        <h3 className="font-body" style={{ fontWeight: 600, color: '#3D2B35', marginBottom: '0.25rem' }}>
                                            {vm.title}
                                        </h3>
                                        <p className="font-body" style={{ fontSize: '0.875rem', color: '#6B4F5C', marginBottom: '0.75rem' }}>
                                            {vm.date} • {vm.duration}
                                        </p>
                                        <AudioPlayer audioUrl={vm.audioUrl} />
                                    </div>
                                </div>
                            </ScrapbookCard>
                        ))}
                    </div>
                </motion.div>
            </div>
        </>
    );
}
