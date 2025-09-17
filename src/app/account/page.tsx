
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Header } from '@/components/header';
import { useRouter } from 'next/navigation';
import { ForgotPasswordModal } from '@/components/forgot-password-modal';
import { Footer } from '@/components/footer';


const DiamondIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M11.83 2.52a2.4 2.4 0 0 1 2.34 0l7.66 4.42a2.4 2.4 0 0 1 1.17 2.08v8.8a2.4 2.4 0 0 1-1.17 2.08l-7.66 4.42a2.4 2.4 0 0 1-2.34 0l-7.66-4.42a2.4 2.4 0 0 1-1.17-2.08v-8.8a2.4 2.4 0 0 1 1.17-2.08l7.66-4.42Z"/>
    </svg>
);


export default function AccountPage() {
    const router = useRouter();
    const [isModalOpen, setIsModalOpen] = useState(false);

    const handleSignIn = () => {
        router.push('/');
    };

  return (
    <>
    <Header />
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-background text-foreground">
        <div className="flex flex-col justify-center p-8 md:p-16">
             <div className="w-full max-w-sm mx-auto">
                <div className="flex items-center gap-2 mb-8">
                    <DiamondIcon className="w-6 h-6"/>
                    <h1 className="text-2xl font-semibold tracking-wider">SUPERKICKS</h1>
                </div>

                <h2 className="text-4xl font-serif mb-2">Welcome back.</h2>
                <p className="text-muted-foreground mb-8 uppercase">Shoes are the first step to making an impression.</p>

                <form className="space-y-4" onSubmit={(e) => { e.preventDefault(); handleSignIn(); }}>
                    <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">Full Name</label>
                        <Input id="name" type="text" placeholder="Enter your full name" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">Email</label>
                        <Input id="email" type="email" placeholder="Enter your email" />
                    </div>
                    <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium">Password</label>
                        <Input id="password" type="password" placeholder="********" />
                    </div>
                    <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                            <Checkbox id="remember-me" />
                            <label htmlFor="remember-me" className="text-sm">Remember me</label>
                        </div>
                        <button type="button" onClick={() => setIsModalOpen(true)} className="text-sm hover:underline">Forgot Password</button>
                    </div>

                    <div className="space-y-4 pt-4">
                        <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700 text-white font-bold">Sign In</Button>
                    </div>
                </form>
            </div>
        </div>
        <div className="hidden md:block relative">
            <Image 
                src="https://images.unsplash.com/photo-1543163521-1bf539c55dd2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80"
                alt="Fashionable person"
                fill
                className="object-cover"
                data-ai-hint="fashion style"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 p-8 flex flex-col justify-between text-white">
            </div>
        </div>
    </div>
    <ForgotPasswordModal isOpen={isModalOpen} onOpenChange={setIsModalOpen} />
    <Footer />
    </>
  );
}
