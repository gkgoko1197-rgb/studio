
import Link from 'next/link';
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Header } from '@/components/header';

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
      <path d="M4.4 16.6 3 15" />
      <path d="M4.4 16.6 3 15" />
      <path d="M14 18.5V13" />
      <path d="m5 17-1-2" />
      <path d="m19 17 1-2" />
      <path d="M12 19H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2v6a2 2 0 0 1-2 2h-3.5" />
      <path d="m14 13-1.5-3" />
      <path d="M9.5 13 8 10" />
      <path d="M18.5 13H17" />
      <path d="M7 13H5.5" />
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
  return (
    <>
    <Header />
    <div className="min-h-screen grid grid-cols-1 md:grid-cols-5 bg-background text-foreground">
      {/* Left Column */}
      <div className="hidden md:flex md:col-span-2 bg-black text-white p-12 flex-col justify-between" style={{clipPath: 'polygon(0 0, 80% 0, 100% 100%, 0% 100%)'}}>
        <div className="relative z-10">
          <div className="my-16 flex justify-center">
            <SuperkicksLogo />
          </div>
          <p className="text-sm font-bold uppercase text-center">
            Shoes are the first step to making an impression.
          </p>
        </div>
        <div></div>
      </div>

      {/* Right Column */}
      <div className="col-span-1 md:col-span-3 bg-white text-black flex flex-col justify-center p-8 md:p-16">
        <div className="w-full max-w-sm mx-auto">
            <div className="md:hidden mb-12 flex justify-center">
                 <div className="flex flex-col items-center gap-2 text-black">
                    <div className="bg-black rounded-full p-4">
                    <SneakerIcon className="w-10 h-10 text-white" />
                    </div>
                    <span className="text-2xl font-bold tracking-wider">SUPERKICKS</span>
                </div>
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
              <Button className="w-full bg-black hover:bg-gray-800 text-white rounded-full">Sign Up</Button>
              <Button variant="outline" className="w-full rounded-full">Sign In</Button>
            </div>
          </form>
        </div>
      </div>
    </div>
    </>
  );
}
