import Link from 'next/link';

export default function FavouritePage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <h1 className="text-4xl font-bold mb-4">Favourites</h1>
      <p className="text-lg mb-8">You have no favourite items yet.</p>
      <Link href="/" className="text-primary hover:underline">
        Discover Products
      </Link>
    </div>
  );
}
