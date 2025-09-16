
"use client";

import { Heart, User, ShoppingCart } from 'lucide-react';
import Link from 'next/link';

const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} className={`text-sm font-medium uppercase tracking-wider text-foreground hover:text-primary transition-colors`}>
        {children}
    </Link>
);

export function Header() {
    return (
        <header className="py-4 px-4 sm:px-6 lg:px-8 border-b border-border/50">
            <div className="flex justify-between items-center mb-4">
                <div className="flex-1"></div>
                <Link href="/" className="text-3xl font-bold text-center tracking-widest flex-1">SUPERKICKS</Link>
                <div className="flex items-center justify-end gap-4 flex-1">
                    <Link href="/favourite" className="hover:opacity-75 transition-opacity" aria-label="Favorites">
                        <Heart className="h-6 w-6" />
                    </Link>
                    <Link href="/account" className="hover:opacity-75 transition-opacity" aria-label="User profile">
                        <User className="h-6 w-6" />
                    </Link>
                    <Link href="/cart" className="hover:opacity-75 transition-opacity" aria-label="Shopping cart">
                        <ShoppingCart className="h-6 w-6" />
                    </Link>
                </div>
            </div>
            <nav className="flex justify-center items-center gap-6">
                <NavLink href="/">Home</NavLink>
                <NavLink href="#">New Arrival</NavLink>
                <NavLink href="/footwear">Footwear</NavLink>
                <NavLink href="#">Brands</NavLink>
            </nav>
        </header>
    );
}
