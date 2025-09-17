
'use client';

import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import Link from 'next/link';
import { Button } from '@/components/ui/button';

export default function NewArrivalPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 flex flex-col items-center justify-center text-center">
        <h1 className="text-4xl font-bold mb-4">New Arrivals</h1>
        <p className="text-lg text-muted-foreground mb-8">This page is currently empty. Check back later for new products!</p>
        <Button asChild>
            <Link href="/footwear">Explore Footwear</Link>
        </Button>
      </main>
      <Footer />
    </div>
  );
}
