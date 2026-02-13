'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Milestone } from '@/data/timeline';

interface MilestoneCardProps {
    milestone: Milestone;
    index: number;
    isLeft?: boolean;
}

export default function MilestoneCard({ milestone, index, isLeft = false }: MilestoneCardProps) {
    return (
        <motion.div
            initial={{ opacity: 0, x: isLeft ? -50 : 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="relative"
        >
            <motion.div
                whileHover={{ scale: 1.02, rotateY: 5 }}
                className="scrapbook-texture bg-white rounded-2xl p-6 shadow-lg"
            >
                {/* Date badge */}
                <div className="absolute -top-4 left-6 bg-gradient-to-r from-accent-pink to-accent-rose text-white px-4 py-2 rounded-full font-body font-semibold text-sm shadow-md">
                    {milestone.date}
                </div>

                {/* Image */}
                <div className="relative w-full h-64 rounded-xl overflow-hidden mb-4 mt-4 bg-gray-100">
                    <Image
                        src={milestone.image}
                        alt={milestone.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, 500px"
                    />
                </div>

                {/* Content */}
                <div className="space-y-3">
                    <h3 className="font-heading text-2xl text-accent-pink">
                        {milestone.title}
                    </h3>

                    <p className="font-body text-text-primary leading-relaxed">
                        {milestone.description}
                    </p>
                </div>

                {/* Decorative heart */}
                <motion.div
                    animate={{ scale: [1, 1.2, 1] }}
                    transition={{ duration: 2, repeat: Infinity }}
                    className="absolute -bottom-3 -right-3 text-4xl"
                >
                    💕
                </motion.div>
            </motion.div>
        </motion.div>
    );
}
