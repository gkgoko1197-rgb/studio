
'use client';

import { useState } from 'react';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { LoginModal } from '@/components/login-modal';
import { useToast } from '@/hooks/use-toast';

export default function AccountPage() {
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const { toast } = useToast();

  const handleLoginSuccess = () => {
    setIsLoggedIn(true);
    setIsLoginModalOpen(false);
    toast({
      title: 'Login Successful',
      description: 'Welcome back!',
      variant: 'default',
      className: 'bg-green-600 text-white border-green-600'
    });
  };

  const handleLogout = () => {
    setIsLoggedIn(false);
    toast({
        title: 'Logged Out',
        description: 'You have been successfully logged out.',
    });
  }

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex items-center justify-center">
        <div className="w-full max-w-md text-center">
            {isLoggedIn ? (
                <div>
                    <h1 className="text-3xl font-bold mb-4">Welcome Back!</h1>
                    <p className="text-muted-foreground mb-8">You are logged in.</p>
                    <Button onClick={handleLogout} variant="destructive">Logout</Button>
                </div>
            ) : (
                <div>
                    <h1 className="text-3xl font-bold mb-4">My Account</h1>
                    <p className="text-muted-foreground mb-8">Please log in to access your account.</p>
                    <Button onClick={() => setIsLoginModalOpen(true)} size="lg">Login / Sign Up</Button>
                </div>
            )}
        </div>
      </main>
      <Footer />
      <LoginModal
        isOpen={isLoginModalOpen}
        onOpenChange={setIsLoginModalOpen}
        onLoginSuccess={handleLoginSuccess}
      />
    </div>
  );
}
