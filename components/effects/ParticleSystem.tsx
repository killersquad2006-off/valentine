'use client';

import { useEffect, useRef } from 'react';

interface Particle {
    x: number;
    y: number;
    vx: number;
    vy: number;
    size: number;
    opacity: number;
    rotation: number;
    rotationSpeed: number;
}

interface ParticleSystemProps {
    type: 'hearts' | 'petals' | 'fireflies';
    count?: number;
    className?: string;
}

export default function ParticleSystem({
    type,
    count = 20,
    className = '',
}: ParticleSystemProps) {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const particlesRef = useRef<Particle[]>([]);
    const animationFrameRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        // Set canvas size
        const resizeCanvas = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        // Initialize particles
        particlesRef.current = Array.from({ length: count }, () => ({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            vx: (Math.random() - 0.5) * 0.5,
            vy: type === 'petals' ? Math.random() * 1 + 0.5 : (Math.random() - 0.5) * 0.5,
            size: Math.random() * 10 + 5,
            opacity: Math.random() * 0.5 + 0.3,
            rotation: Math.random() * Math.PI * 2,
            rotationSpeed: (Math.random() - 0.5) * 0.02,
        }));

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            particlesRef.current.forEach((particle) => {
                // Update position
                particle.x += particle.vx;
                particle.y += particle.vy;
                particle.rotation += particle.rotationSpeed;

                // Wrap around screen
                if (particle.x < -20) particle.x = canvas.width + 20;
                if (particle.x > canvas.width + 20) particle.x = -20;
                if (particle.y < -20) particle.y = canvas.height + 20;
                if (particle.y > canvas.height + 20) particle.y = -20;

                // Draw particle
                ctx.save();
                ctx.translate(particle.x, particle.y);
                ctx.rotate(particle.rotation);
                ctx.globalAlpha = particle.opacity;

                if (type === 'hearts') {
                    // Draw heart
                    ctx.fillStyle = '#FF9ECF';
                    ctx.beginPath();
                    const size = particle.size;
                    ctx.moveTo(0, size / 4);
                    ctx.bezierCurveTo(-size / 2, -size / 4, -size, size / 8, 0, size);
                    ctx.bezierCurveTo(size, size / 8, size / 2, -size / 4, 0, size / 4);
                    ctx.fill();
                } else if (type === 'petals') {
                    // Draw petal
                    ctx.fillStyle = '#FFC1DA';
                    ctx.beginPath();
                    ctx.ellipse(0, 0, particle.size, particle.size * 1.5, 0, 0, Math.PI * 2);
                    ctx.fill();
                } else if (type === 'fireflies') {
                    // Draw firefly glow
                    const gradient = ctx.createRadialGradient(0, 0, 0, 0, 0, particle.size);
                    gradient.addColorStop(0, 'rgba(255, 241, 118, 0.8)');
                    gradient.addColorStop(1, 'rgba(255, 241, 118, 0)');
                    ctx.fillStyle = gradient;
                    ctx.beginPath();
                    ctx.arc(0, 0, particle.size, 0, Math.PI * 2);
                    ctx.fill();
                }

                ctx.restore();
            });

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [type, count]);

    return (
        <canvas
            ref={canvasRef}
            className={`fixed inset-0 pointer-events-none ${className}`}
            style={{ zIndex: 0 }}
        />
    );
}
