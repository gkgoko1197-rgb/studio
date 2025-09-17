
'use client';

import { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";

const GoogleIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48" width="24px" height="24px" {...props}>
      <path fill="#FFC107" d="M43.611,20.083H42V20H24v8h11.303c-1.649,4.657-6.08,8-11.303,8c-6.627,0-12-5.373-12-12s5.373-12,12-12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C12.955,4,4,12.955,4,24s8.955,20,20,20s20-8.955,20-20C44,22.659,43.862,21.35,43.611,20.083z" />
      <path fill="#FF3D00" d="M6.306,14.691l6.571,4.819C14.655,15.108,18.961,12,24,12c3.059,0,5.842,1.154,7.961,3.039l5.657-5.657C34.046,6.053,29.268,4,24,4C16.318,4,9.656,8.337,6.306,14.691z" />
      <path fill="#4CAF50" d="M24,44c5.166,0,9.86-1.977,13.409-5.192l-6.19-5.238C29.211,35.091,26.715,36,24,36c-5.222,0-9.619-3.317-11.283-7.946l-6.522,5.025C9.505,39.556,16.227,44,24,44z" />
...
    </svg>
);


const DiamondIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="M2.7 10.3a2.4 2.4 0 0 0 0 3.4l7.6 7.6c.9.9 2.5.9 3.4 0l7.6-7.6a2.4 2.4 0 0 0 0-3.4L13.7 2.7c-.9-.9-2.5-.9-3.4 0Z"/>
  </svg>
);


export default function AccountPage() {

  return (
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 bg-background text-foreground">
        <div className="flex flex-col justify-center p-8 md:p-16">
             <div className="w-full max-w-sm mx-auto">
                <div className="flex items-center gap-2 mb-8">
                    <DiamondIcon className="w-6 h-6"/>
                    <h1 className="text-2xl font-semibold tracking-wider">SUPERKICKS</h1>
                </div>

                <h2 className="text-4xl font-serif mb-2">Welcome back.</h2>
                <p className="text-muted-foreground mb-8">The faster you fill up, the faster you get a ticket.</p>

                <form className="space-y-4">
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
                        <Link href="#" className="text-sm hover:underline">Forgot Password</Link>
                    </div>

                    <div className="space-y-4 pt-4">
                        <Button className="w-full bg-black hover:bg-gray-800 text-white font-bold">Sign In</Button>
                        <Button variant="outline" className="w-full">
                            <GoogleIcon className="mr-2" />
                            Sign In with Google
                        </Button>
                    </div>
                </form>

                <p className="text-center text-sm text-muted-foreground mt-8">
                    Don't have an account? <Link href="#" className="font-semibold hover:underline">Sign up</Link>
                </p>
            </div>
        </div>
        <div className="hidden md:block relative">
            <Image 
                src="https://picsum.photos/seed/aespa/1200/1800"
                alt="Promotional image of Aespa"
                fill
                className="object-cover"
                data-ai-hint="female model"
            />
             <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-black/20 p-8 flex flex-col justify-between text-white">
                <div>
                  <h3 className="text-5xl font-serif tracking-wider">Aespa</h3>
                </div>
                <div className="text-right">
                  <h3 className="text-5xl font-serif">Karina 카리나</h3>
                  <p className="max-w-md ml-auto mt-2 text-sm">aespa (에스파)는 대한민국의 SM 엔터테인먼트 소속 4인조 다국적 걸그룹이다. SMCU 프로젝트의 첫 주자로 나서게 되며</p>
                </div>
            </div>
        </div>
    </div>
  );
}
