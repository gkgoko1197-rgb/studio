
"use client";

import { useState, useEffect } from 'react';
import { Heart, User, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter, SheetTrigger } from "@/components/ui/sheet";
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { useRouter } from 'next/navigation';

interface CartItem {
  id: string;
  brand: string;
  name: string;
  color: string;
  price: number;
  size: string;
  quantity: number;
  imageUrl: string;
  imageHint: string;
}


const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} className={`text-sm font-medium uppercase tracking-wider text-foreground hover:text-primary transition-colors`}>
        {children}
    </Link>
);

const CartSheet = () => {
    const router = useRouter();
    const [cartItems, setCartItems] = useState<CartItem[]>([]);
    
    useEffect(() => {
        const storedCart = JSON.parse(localStorage.getItem('cart') || '[]');
        setCartItems(storedCart);

        const handleStorageChange = () => {
            const updatedCart = JSON.parse(localStorage.getItem('cart') || '[]');
            setCartItems(updatedCart);
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const updateQuantity = (id: string, size: string, quantity: number) => {
        const newCartItems = cartItems.map(item => {
            if (item.id === id && item.size === size) {
                return { ...item, quantity: Math.max(0, quantity) };
            }
            return item;
        }).filter(item => item.quantity > 0);
        setCartItems(newCartItems);
        localStorage.setItem('cart', JSON.stringify(newCartItems));
        window.dispatchEvent(new Event('storage'));
    };

    const removeItem = (id: string, size: string) => {
        updateQuantity(id, size, 0);
    };

    const subtotal = cartItems.reduce((acc, item) => acc + item.price * item.quantity, 0);
    const shipping = 0;
    const total = subtotal + shipping;

    const handleCheckout = () => {
        router.push('/checkout');
    }

    return (
        <Sheet>
            <SheetTrigger asChild>
                <button className="hover:opacity-75 transition-opacity" aria-label="Shopping Cart">
                    <ShoppingCart className="h-6 w-6" />
                </button>
            </SheetTrigger>
            <SheetContent className="w-[400px] sm:w-[540px] flex flex-col">
                <SheetHeader>
                    <SheetTitle className="uppercase">Shopping Cart</SheetTitle>
                </SheetHeader>
                {cartItems.length === 0 ? (
                    <div className="flex-1 flex flex-col items-center justify-center text-center">
                        <p className="text-lg mb-4">Your cart is empty.</p>
                        <SheetTrigger asChild>
                            <Button asChild>
                                <Link href="/footwear">Continue Shopping</Link>
                            </Button>
                        </SheetTrigger>
                    </div>
                ) : (
                    <>
                        <div className="flex-1 overflow-y-auto -mx-6 px-6">
                            <div className="space-y-6">
                                {cartItems.map((item) => (
                                    <div key={`${item.id}-${item.size}`} className="flex items-start gap-4">
                                        <div className="w-24 h-24 bg-muted rounded-md flex items-center justify-center p-2 shrink-0">
                                            <Image 
                                                src={item.imageUrl} 
                                                alt={item.name} 
                                                width={100} 
                                                height={100} 
                                                className="object-contain w-full h-full rounded-md" 
                                                data-ai-hint={item.imageHint}
                                            />
                                        </div>
                                        <div className="flex-grow">
                                            <p className="font-semibold">{item.name}</p>
                                            <p className="text-sm text-muted-foreground">{item.brand}</p>
                                            <p className="text-sm text-muted-foreground">Size: {item.size}</p>
                                             <p className="text-sm text-muted-foreground">Qty: {item.quantity}</p>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-semibold">₹{item.price.toLocaleString()}</p>
                                            <Button variant="link" size="sm" onClick={() => removeItem(item.id, item.size)} className="text-destructive p-0 h-auto mt-1">Remove</Button>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                        <SheetFooter className="mt-auto pt-6 border-t">
                             <div className="w-full space-y-4">
                                <div className="flex justify-between">
                                    <p>Subtotal</p>
                                    <p>₹{subtotal.toLocaleString()}</p>
                                </div>
                                <div className="flex justify-between">
                                    <p>Shipping</p>
                                    <p>{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString()}`}</p>
                                </div>
                                <Separator />
                                <div className="flex justify-between font-bold text-lg">
                                    <p>Total</p>
                                    <p>₹{total.toLocaleString()}</p>
                                </div>
                                <SheetTrigger asChild>
                                    <Button onClick={handleCheckout} size="lg" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
                                        Proceed to Checkout
                                    </Button>
                                </SheetTrigger>
                            </div>
                        </SheetFooter>
                    </>
                )}
            </SheetContent>
        </Sheet>
    );
};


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
                    <Link href="/account" className="hover:opacity-75 transition-opacity" aria-label="Account">
                        <User className="h-6 w-6" />
                    </Link>
                    <CartSheet />
                </div>
            </div>
            <nav className="flex justify-center items-center gap-6">
                <NavLink href="/">Home</NavLink>
                <NavLink href="/new-arrival">New Arrival</NavLink>
                <NavLink href="/footwear">Footwear</NavLink>
                <NavLink href="/brands">Brands</NavLink>
            </nav>
        </header>
    );
}
