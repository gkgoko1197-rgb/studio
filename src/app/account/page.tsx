
'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { cn } from '@/lib/utils';

const SneakerIcon = ({ className }: { className?: string }) => (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
    >
        <path d="M14.2 11.05a2.4 2.4 0 1 0-3.4-3.4" />
        <path d="M12 21a9 9 0 0 0-9-9" />
        <path d="m21 12-9-9" />
        <path d="M16 16c-1.5 1.5-3.5 2.5-5.5 2.5" />
        <path d="M9.8 19.5c-1.5-2-2.3-4-2.3-6.5" />
    </svg>
);

const SuperkicksLogo = () => (
  <div className="flex flex-col items-center gap-2 text-white">
    <div className="bg-white rounded-full p-4">
      <SneakerIcon className="w-10 h-10 text-black" />
    </div>
    <span className="text-2xl font-bold tracking-wider">SUPERKICKS</span>
  </div>
);


export default function AccountPage() {
    const [isFormVisible, setIsFormVisible] = useState(false);

    const showForm = () => {
        setIsFormVisible(true);
    };

  return (
    <div className="min-h-screen bg-background text-foreground overflow-hidden relative">
        {/* Sign-up Form Panel (Initially hidden on the left) */}
        <div className={cn(
            "absolute top-0 left-0 h-full w-full md:w-[60%] bg-background transition-transform duration-700 ease-in-out z-10",
            isFormVisible ? 'translate-x-0' : '-translate-x-full'
        )}>
            <div className="flex flex-col justify-center h-full p-8 md:p-16">
                 <div className="w-full max-w-sm mx-auto">
                    <h2 className="text-3xl font-bold mb-8">Create your account</h2>
                    <form className="space-y-6">
                        <div className="space-y-2">
                        <label htmlFor="name" className="text-sm font-medium">Name</label>
                        <Input id="name" placeholder="Enter your name" />
                        </div>
                        <div className="space-y-2">
                        <label htmlFor="email" className="text-sm font-medium">E-mail Address</label>
                        <Input id="email" type="email" placeholder="Enter your e-mail" />
                        </div>
                        <div className="space-y-2">
                        <label htmlFor="password" className="text-sm font-medium">Password</label>
                        <Input id="password" type="password" placeholder="Enter your password" />
                        </div>
                        <div className="flex items-center space-x-2">
                        <Checkbox id="terms" />
                        <label
                            htmlFor="terms"
                            className="text-sm text-gray-600"
                        >
                            By Signing Up I Agree with <Link href="#" className="underline hover:text-blue-600">Terms & Conditions</Link>
                        </label>
                        </div>
                        <div className="pt-4">
                            <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white">Sign Up</Button>
                        </div>
                    </form>
                </div>
            </div>
        </div>

        {/* Superkicks Panel (The sliding panel) */}
        <div className={cn(
            "absolute top-0 left-0 h-full w-full bg-black text-white transition-transform duration-700 ease-in-out z-20",
            isFormVisible ? 'translate-x-[calc(60%+10px)] md:translate-x-[60%]' : 'translate-x-0'
        )}>
            <div className="flex flex-col justify-center items-center h-full text-center p-12">
                 <div className="mb-16">
                    <SuperkicksLogo />
                </div>
                <p className="text-sm font-bold uppercase text-center mb-8">
                    Shoes are the first step to making an impression.
                </p>
                {!isFormVisible && (
                     <div className="pt-4">
                        <Button onClick={showForm} className="w-full bg-blue-600 hover:bg-blue-700 text-white">Sign Up</Button>
                    </div>
                )}
            </div>
        </div>
    </div>
  );
}
