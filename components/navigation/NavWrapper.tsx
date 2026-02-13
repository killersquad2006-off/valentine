'use client';

import MobileNav from './MobileNav';
import DesktopNav from './DesktopNav';

export default function NavWrapper() {
    return (
        <>
            <DesktopNav />
            <MobileNav />
        </>
    );
}
