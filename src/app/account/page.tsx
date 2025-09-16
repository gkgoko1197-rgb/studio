import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function AccountPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold mb-4">My Account</h1>
        <p className="text-lg mb-8">Manage your account settings and view your order history.</p>
        <div className="space-y-4">
          <Link href="/login" className="block text-primary hover:underline">Login</Link>
          <Link href="/signup" className="block text-primary hover:underline">Sign Up</Link>
        </div>
      </main>
      <Footer />
    </div>
  );
}
