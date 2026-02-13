'use client';

import { useEffect, useRef } from 'react';
import { useIsMobile } from '@/hooks/useMediaQuery';

interface Trail {
    x: number;
    y: number;
    opacity: number;
}

export default function CursorTrail() {
    const isMobile = useIsMobile();
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const trailRef = useRef<Trail[]>([]);
    const mouseRef = useRef({ x: 0, y: 0 });
    const animationFrameRef = useRef<number | undefined>(undefined);

    useEffect(() => {
        if (isMobile) return;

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

        // Track mouse movement
        const handleMouseMove = (e: MouseEvent) => {
            mouseRef.current = { x: e.clientX, y: e.clientY };

            // Add new trail point
            trailRef.current.push({
                x: e.clientX,
                y: e.clientY,
                opacity: 1,
            });

            // Limit trail length
            if (trailRef.current.length > 15) {
                trailRef.current.shift();
            }
        };

        window.addEventListener('mousemove', handleMouseMove);

        // Animation loop
        const animate = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);

            // Update and draw trail
            trailRef.current.forEach((point, index) => {
                point.opacity -= 0.05;

                if (point.opacity > 0) {
                    ctx.save();
                    ctx.translate(point.x, point.y);
                    ctx.globalAlpha = point.opacity;

                    // Draw heart
                    ctx.fillStyle = '#FF9ECF';
                    ctx.beginPath();
                    const size = 8;
                    ctx.moveTo(0, size / 4);
                    ctx.bezierCurveTo(-size / 2, -size / 4, -size, size / 8, 0, size);
                    ctx.bezierCurveTo(size, size / 8, size / 2, -size / 4, 0, size / 4);
                    ctx.fill();

                    ctx.restore();
                }
            });

            // Remove faded trails
            trailRef.current = trailRef.current.filter((point) => point.opacity > 0);

            animationFrameRef.current = requestAnimationFrame(animate);
        };

        animate();

        return () => {
            window.removeEventListener('resize', resizeCanvas);
            window.removeEventListener('mousemove', handleMouseMove);
            if (animationFrameRef.current) {
                cancelAnimationFrame(animationFrameRef.current);
            }
        };
    }, [isMobile]);

    // Mobile tap sparkle effect
    useEffect(() => {
        if (!isMobile) return;

        const handleTouchStart = (e: TouchEvent) => {
            const touch = e.touches[0];
            const sparkle = document.createElement('div');
            sparkle.className = 'fixed pointer-events-none z-50';
            sparkle.style.left = `${touch.clientX}px`;
            sparkle.style.top = `${touch.clientY}px`;
            sparkle.innerHTML = '✨';
            sparkle.style.fontSize = '24px';
            sparkle.style.animation = 'fadeOut 0.5s ease-out forwards';

            document.body.appendChild(sparkle);

            setTimeout(() => sparkle.remove(), 500);
        };

        window.addEventListener('touchstart', handleTouchStart);

        return () => {
            window.removeEventListener('touchstart', handleTouchStart);
        };
    }, [isMobile]);

    if (isMobile) return null;

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 pointer-events-none"
            style={{ zIndex: 9999 }}
        />
    );
}
