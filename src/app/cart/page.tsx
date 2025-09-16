
'use client'

import Link from 'next/link';
import Image from 'next/image';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Separator } from '@/components/ui/separator';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { useRouter } from 'next/navigation';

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


export default function CartPage() {
    const router = useRouter();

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
                                        <div className="flex items-center gap-2 mt-2">
                                            <label htmlFor={`quantity-${item.id}`} className="text-sm">Quantity:</label>
                                            <Input type="number" id={`quantity-${item.id}`} defaultValue={item.quantity} className="w-16 h-8" min="1" />
                                        </div>
                                    </div>
                                    <div className="text-right">
                                        <p className="font-semibold">₹{item.price.toLocaleString()}</p>
                                        <Button variant="link" size="sm" className="text-destructive p-0 h-auto mt-1">Remove</Button>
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
