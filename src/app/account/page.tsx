
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Rocket } from 'lucide-react';
import { Header } from '@/components/header';

const SpacerLogo = () => (
  <div className="flex flex-col items-center gap-2">
    <div className="bg-white rounded-full p-4">
      <Rocket className="w-10 h-10 text-blue-600" />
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
      <div className="hidden md:flex md:col-span-2 bg-blue-600 text-white p-12 flex-col justify-between relative overflow-hidden">
        
        <svg
          className="absolute top-0 right-0 h-full w-[150px] "
          viewBox="0 0 150 1024"
          preserveAspectRatio="none"
        >
          <defs>
            <clipPath id="cloud-edge-path">
                <path d="M 150 0 C 100 50, 100 100, 150 150 C 100 200, 100 250, 150 300 C 100 350, 100 400, 150 450 C 100 500, 100 550, 150 600 C 100 650, 100 700, 150 750 C 100 800, 100 850, 150 900 C 100 950, 100 1000, 150 1024 L 150 0 Z" />
            </clipPath>
          </defs>
        </svg>

        <div 
          className="absolute top-0 right-0 h-full w-[150px] bg-background"
          style={{ clipPath: 'url(#cloud-edge-path)' }}
        ></div>
        <div 
          className="absolute top-0 right-[20px] h-full w-[150px] bg-background opacity-50"
          style={{ clipPath: 'url(#cloud-edge-path)' }}
        ></div>
         <div 
          className="absolute top-0 right-[40px] h-full w-[150px] bg-background opacity-25"
          style={{ clipPath: 'url(#cloud-edge-path)' }}
        ></div>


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

      {/* Right Column */}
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
              <Button className="w-full bg-blue-600 hover:bg-blue-700 text-white rounded-full">Sign Up</Button>
              <Button variant="outline" className="w-full rounded-full">Sign In</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </>
  );
}
