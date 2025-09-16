"use client";

import { Heart, User, ShoppingCart } from 'lucide-react';
import Link from 'next/link';
import { Sheet, SheetContent, SheetHeader, SheetTitle, SheetFooter } from "@/components/ui/sheet";
import { Button } from '@/components/ui/button';
import Image from 'next/image';
import { Separator } from '@/components/ui/separator';
import { useRouter } from 'next/navigation';
import { SheetTrigger } from '@/components/ui/sheet';


const cartItems = [
  {
    id: 'samba-og',
    brand: 'adidas Originals',
    name: 'SAMBA OG',
    color: 'DARK BROWN/OFF WHITE/GUM',
    price: 13999,
    size: '9',
    quantity: 1,
    imageUrl: 'https://images.unsplash.com/photo-1698278138023-4b3ea545369c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzbmltYWwlMjBwcmludCUyMHNob2V8ZW58MHx8fHwxNzU4MDMyNzYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'animal print shoe',
  }
];


const NavLink = ({ href, children }: { href: string; children: React.ReactNode }) => (
    <Link href={href} className={`text-sm font-medium uppercase tracking-wider text-foreground hover:text-primary transition-colors`}>
        {children}
    </Link>
);

const CartSheet = () => {
    const router = useRouter();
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
                    <SheetTitle>Shopping Cart</SheetTitle>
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
                                    <div key={item.id} className="flex items-start gap-4">
                                        <div className="w-24 h-24 bg-muted rounded-md flex items-center justify-center p-2 shrink-0">
                                            <Image 
                                                src={item.imageUrl} 
                                                alt={item.name} 
                                                width={100} 
                                                height={100} 
                                                className="object-contain w-full h-full" 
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
                                            <Button variant="link" size="sm" className="text-destructive p-0 h-auto mt-1">Remove</Button>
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
                    <CartSheet />
                    <Link href="/account" className="hover:opacity-75 transition-opacity" aria-label="User profile">
                        <User className="h-6 w-6" />
                    </Link>
                </div>
            </div>
            <nav className="flex justify-center items-center gap-6">
                <NavLink href="/">Home</NavLink>
                <NavLink href="#">New Arrival</NavLink>
                <NavLink href="/footwear">Footwear</NavLink>
                <NavLink href="/brands">Brands</NavLink>
            </nav>
        </header>
    );
}
