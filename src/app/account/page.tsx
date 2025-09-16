import Link from 'next/link';

export default function AccountPage() {
  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-background text-foreground">
      <h1 className="text-4xl font-bold mb-4">My Account</h1>
      <p className="text-lg mb-8">Manage your account settings and view your order history.</p>
       <div className="space-y-4">
        <Link href="/login" className="block text-primary hover:underline">Login</Link>
        <Link href="/signup" className="block text-primary hover:underline">Sign Up</Link>
      </div>
    </div>
  );
}
