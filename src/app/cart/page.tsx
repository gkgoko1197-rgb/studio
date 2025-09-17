
'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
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

export default function CartPage() {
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
    <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Header />
        <main className="flex-grow container mx-auto px-4 py-8">
            <h1 className="text-3xl font-bold mb-8">Shopping Cart</h1>
            {cartItems.length === 0 ? (
                <div className="flex flex-col items-center justify-center text-center py-20">
                    <p className="text-lg mb-4">Your shopping cart is currently empty.</p>
                    <Button asChild>
                        <Link href="/footwear">Continue Shopping</Link>
                    </Button>
                </div>
            ) : (
                <div className="grid md:grid-cols-3 gap-8">
                    <div className="md:col-span-2">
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
                                        <div className="flex items-center gap-2 mt-2">
                                            <label htmlFor={`quantity-${item.id}-${item.size}`} className="text-sm">Quantity:</label>
                                            <Input type="number" id={`quantity-${item.id}-${item.size}`} value={item.quantity} onChange={(e) => updateQuantity(item.id, item.size, parseInt(e.target.value))} className="w-16 h-8" min="1" />
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold">₹{item.price.toLocaleString()}</p>
                                        <Button variant="link" size="sm" onClick={() => removeItem(item.id, item.size)} className="text-destructive p-0 h-auto mt-1">Remove</Button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                    <div className="sticky top-8">
                        <div className="bg-card p-6 rounded-lg shadow-sm">
                            <h2 className="text-xl font-semibold mb-4">Order Summary</h2>
                            <div className="flex justify-between mb-2">
                                <p>Subtotal</p>
                                <p>₹{subtotal.toLocaleString()}</p>
                            </div>
                            <div className="flex justify-between mb-4">
                                <p>Shipping</p>
                                <p>{shipping === 0 ? 'Free' : `₹${shipping.toLocaleString()}`}</p>
                            </div>
                            <Separator />
                            <div className="flex justify-between font-bold text-lg my-4">
                                <p>Total</p>
                                <p>₹{total.toLocaleString()}</p>
                            </div>
                            <Button onClick={handleCheckout} size="lg" className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold">
                                Proceed to Checkout
                            </Button>
                        </div>
                    </div>
                </div>
            )}
        </main>
        <Footer />
    </div>
  );
}
