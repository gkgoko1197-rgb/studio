'use client';

import { Instagram, Facebook } from 'lucide-react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import Link from 'next/link';
import { useToast } from '@/hooks/use-toast';
import { useState } from 'react';

export function Footer() {
    const { toast } = useToast();
    const [email, setEmail] = useState('');

    const handleSubscribe = (e: React.FormEvent) => {
        e.preventDefault();
        if (email.trim() === '') {
            toast({
                title: "Please enter your email",
                variant: "destructive",
            });
            return;
        }

        console.log(`Subscribing with email: ${email}`);
        
        toast({
            title: "Successfully Subscribed!",
            description: "You're now in the loop for the latest trends & styles.",
            variant: "default",
            className: "bg-green-600 text-white border-green-600"
        });

        setEmail('');
    };

    return (
        <footer className="bg-black text-white py-12 px-4 md:px-6">
            <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
                <div>
                    <h3 className="font-bold text-lg mb-4 tracking-wider">INFORMATION</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="#" className="hover:text-white">ABOUT US</Link></li>
                        <li><Link href="#" className="hover:text-white">CONTACT US</Link></li>
                        <li><Link href="#" className="hover:text-white">RELEASES</Link></li>
                        <li><Link href="#" className="hover:text-white">STORE LOCATOR</Link></li>
                        <li><Link href="/brands" className="hover:text-white">BRANDS</Link></li>
                        <li><Link href="#" className="hover:text-white">BLOGS</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-4 tracking-wider">IMPORTANT LINKS</h3>
                    <ul className="space-y-2 text-sm text-gray-400">
                        <li><Link href="#" className="hover:text-white">HELP CENTER</Link></li>
                        <li><Link href="#" className="hover:text-white">FAQ</Link></li>
                        <li><Link href="#" className="hover:text-white">PRIVACY POLICY</Link></li>
                        <li><Link href="#" className="hover:text-white">COLLABORATE WITH US</Link></li>
                        <li><Link href="#" className="hover:text-white">RETURN & EXCHANGE</Link></li>
                        <li><Link href="#" className="hover:text-white">TERMS & CONDITIONS</Link></li>
                        <li><Link href="#" className="hover:text-white">ORDER & SHIPPING</Link></li>
                        <li><Link href="#" className="hover:text-white">GIFT CARD</Link></li>
                    </ul>
                </div>
                <div>
                    <h3 className="font-bold text-lg mb-4 tracking-wider">NEWSLETTER</h3>
                    <p className="text-sm text-gray-400 mb-4">GET TO KNOW MORE ABOUT TRENDS & STYLE</p>
                    <form className="flex" onSubmit={handleSubscribe}>
                        <Input 
                            type="email" 
                            placeholder="EMAIL" 
                            className="bg-white text-black rounded-none flex-grow" 
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                        />
                        <Button type="submit" className="bg-red-600 text-white rounded-none px-6">SUBSCRIBE</Button>
                    </form>
                    <h3 className="font-bold text-lg mt-8 mb-4 tracking-wider">SOCIAL MEDIA</h3>
                    <div className="flex gap-4">
                        <Link href="#" aria-label="Instagram"><Instagram className="h-6 w-6 text-gray-400 hover:text-white" /></Link>
                        <Link href="#" aria-label="Facebook"><Facebook className="h-6 w-6 text-gray-400 hover:text-white" /></Link>
                    </div>
                </div>
            </div>
        </footer>
    );
}