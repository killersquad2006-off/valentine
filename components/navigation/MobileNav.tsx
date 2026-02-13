'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import { NAV_ITEMS } from '@/lib/constants';

export default function MobileNav() {
    const pathname = usePathname();

    return (
        <motion.nav
            initial={{ y: 100 }}
            animate={{ y: 0 }}
            className="fixed bottom-0 left-0 right-0 z-50 md:hidden"
        >
            <div className="bg-white/95 border-t-2 border-pink-200 shadow-[0_-4px_20px_rgba(236,72,153,0.15)] px-2 py-3">
                <div className="flex items-center justify-around gap-1">
                    {NAV_ITEMS.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link key={item.href} href={item.href}>
                                <motion.div
                                    whileTap={{ scale: 0.9 }}
                                    className={`flex flex-col items-center gap-1.5 px-5 py-3 rounded-2xl transition-all ${isActive
                                        ? 'bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-md'
                                        : 'text-gray-500'
                                        }`}
                                >
                                    <span className="text-2xl">{item.icon}</span>
                                    <span className="text-xs font-body font-semibold">
                                        {item.name}
                                    </span>
                                </motion.div>
                            </Link>
                        );
                    })}
                </div>
            </div>
        </motion.nav>
    );
}
