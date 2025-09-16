import Link from 'next/link';

export default function CartPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <h1 className="text-4xl font-bold mb-4">Cart</h1>
      <p className="text-lg mb-8">Your shopping cart is currently empty.</p>
      <Link href="/" className="text-primary hover:underline">
        Continue Shopping
      </Link>
    </div>
  );
}
