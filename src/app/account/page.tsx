
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Rocket } from 'lucide-react';
import { Header } from '@/components/header';

const SpacerLogo = () => (
  <div className="flex flex-col items-center gap-2">
    <div className="bg-white rounded-full p-4">
      <Rocket className="w-10 h-10 text-blue-800" />
    </div>
    <span className="text-2xl font-bold tracking-wider">Spacer</span>
  </div>
);


export default function AccountPage() {
  return (
    <>
    <Header />
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-5 bg-background text-foreground">
      {/* Left Column */}
      <div className="col-span-1 md:col-span-3 bg-white text-black flex flex-col justify-center p-8 md:p-16">
        <div className="w-full max-w-sm mx-auto">
            <div className="md:hidden mb-12">
                 <SpacerLogo />
            </div>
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
            <div className="flex items-center gap-4 pt-4">
              <Button className="w-full bg-blue-800 hover:bg-blue-900 text-white rounded-full">Sign Up</Button>
              <Button variant="outline" className="w-full rounded-full">Sign In</Button>
            </div>
          </form>
        </div>
      </div>

      {/* Right Column */}
      <div className="hidden md:flex md:col-span-2 bg-blue-800 text-white p-12 flex-col justify-between relative" style={{clipPath: 'url(#edge-clip)'}}>
         <svg className="absolute w-0 h-0">
          <defs>
            <clipPath id="edge-clip" clipPathUnits="objectBoundingBox">
               <path d="M 0.1,0 C 0.05,0.05, 0.05,0.15, 0.1,0.2 L 0.1,0.8 C 0.05,0.85, 0.05,0.95, 0.1,1 H 1 V 0 Z" />
            </clipPath>
          </defs>
        </svg>
        <div className="relative z-10">
          <h1 className="text-2xl font-semibold">Welcome to</h1>
          <div className="my-16 flex justify-center">
            <SpacerLogo />
          </div>
          <p className="text-sm text-blue-200">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit, sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.
          </p>
        </div>
        <div className="text-xs text-blue-200 flex justify-center gap-4 relative z-10">
          <Link href="#" className="hover:text-white">CREATOR HERE</Link>
          <span>|</span>
          <Link href="#" className="hover:text-white">DESIGNER HERE</Link>
        </div>
      </div>
    </div>
    </>
  );
}
