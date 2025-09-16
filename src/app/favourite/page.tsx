import Link from 'next/link';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';

export default function FavouritePage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow flex flex-col items-center justify-center text-center px-4">
        <h1 className="text-4xl font-bold mb-4">Favourites</h1>
        <p className="text-lg mb-8">You have no favourite items yet.</p>
        <Link href="/footwear" className="text-primary hover:underline">
          Discover Products
        </Link>
      </main>
      <Footer />
    </div>
  );
}
