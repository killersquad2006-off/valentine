'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface HeartButtonProps {
    children: ReactNode;
    onClick?: () => void;
    className?: string;
    variant?: 'primary' | 'secondary';
    disabled?: boolean;
}

export default function HeartButton({
    children,
    onClick,
    className = '',
    variant = 'primary',
    disabled = false,
}: HeartButtonProps) {
    const baseStyles = 'px-8 py-4 rounded-full font-body font-semibold text-lg shadow-lg transition-all';
    const variantStyles = variant === 'primary'
        ? 'bg-gradient-to-r from-accent-pink to-accent-rose text-white hover:shadow-xl'
        : 'bg-white text-accent-pink border-2 border-accent-pink hover:bg-accent-pink hover:text-white';

    return (
        <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onClick}
            disabled={disabled}
            className={`${baseStyles} ${variantStyles} ${className} ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'
                }`}
        >
            <motion.span
                animate={{ scale: [1, 1.1, 1] }}
                transition={{ duration: 1.5, repeat: Infinity }}
            >
                {children}
            </motion.span>
        </motion.button>
    );
}
