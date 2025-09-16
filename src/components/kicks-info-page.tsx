"use client";

import { useFormState, useFormStatus } from 'react-dom';
import { useEffect } from 'react';
import { getProductInfo } from '@/app/actions';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import Image from 'next/image';
import { useToast } from '@/hooks/use-toast';
import { Sparkles, Loader2, Bot, Search, Heart, User, ShoppingCart } from 'lucide-react';
import { Hero } from './hero';

const initialState = {
  productDetails: null,
  styleRecommendations: null,
  error: null,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending} className="w-full sm:w-auto">
      {pending ? <Loader2 className="animate-spin mr-2" /> : <Sparkles className="mr-2" />}
      {pending ? 'Analyzing...' : 'Get Info'}
    </Button>
  );
}

const NavLink = ({ href, children, sale = false }: { href: string; children: React.ReactNode, sale?: boolean }) => (
  <a href={href} className={`text-sm font-medium uppercase tracking-wider ${sale ? 'text-primary' : 'text-foreground'} hover:text-primary transition-colors`}>
    {children}
  </a>
);

export default function KicksInfoPage() {
  const [state, formAction] = useFormState(getProductInfo, initialState);
  const { toast } = useToast();

  useEffect(() => {
    if (state.error) {
      toast({
        variant: 'destructive',
        title: 'Uh oh! Something went wrong.',
        description: state.error,
      });
    }
  }, [state, toast]);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <header className="py-4 px-4 sm:px-6 lg:px-8 border-b border-border/50">
        <div className="flex justify-between items-center mb-4">
          <div className="flex-1"></div>
          <h1 className="text-3xl font-bold text-center tracking-widest flex-1">SUPERKICKS</h1>
          <div className="flex items-center justify-end gap-4 flex-1">
            <Search className="h-6 w-6" />
            <Heart className="h-6 w-6" />
            <User className="h-6 w-6" />
            <ShoppingCart className="h-6 w-6" />
          </div>
        </div>
        <nav className="flex justify-center items-center gap-6">
          <NavLink href="#">New Arrival</NavLink>
          <NavLink href="#">Footwear</NavLink>
          <NavLink href="#">Apparel</NavLink>
          <NavLink href="#">Accessories</NavLink>
          <NavLink href="#">Brands</NavLink>
          <NavLink href="#">Blogs</NavLink>
          <NavLink href="#" sale>Sale</NavLink>
        </nav>
      </header>

      <Hero />

      <main className="flex-1 w-full px-4 py-8 mx-auto md:px-6 flex flex-col items-center justify-center">
        <div className="w-full max-w-2xl">
          <p className="text-center text-muted-foreground mb-8 text-lg">
            Paste a shoe URL to extract details and get style recommendations.
          </p>
          <Card className="mb-8 shadow-md bg-card border-border">
            <CardContent className="p-6">
              <form action={formAction} className="flex flex-col sm:flex-row gap-4">
                <Input
                  type="url"
                  name="url"
                  placeholder="https://www.example.com/shoe-product-page"
                  required
                  className="flex-grow h-12 text-base bg-input border-border/50"
                />
                <SubmitButton />
              </form>
            </CardContent>
          </Card>
        </div>

        {state.productDetails && (
          <div className="w-full max-w-4xl grid gap-8 md:grid-cols-2 animate-in fade-in-50">
            <Card className="shadow-lg bg-card border-border">
              <CardHeader>
                <CardTitle className="text-2xl font-bold font-headline">{state.productDetails.name}</CardTitle>
                <CardDescription className="text-xl font-semibold text-primary">{state.productDetails.price}</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="relative w-full mb-6 overflow-hidden rounded-lg aspect-square">
                  <Image
                    src="https://picsum.photos/seed/shoe1/600/600"
                    alt={state.productDetails.name || 'Product Image'}
                    fill
                    className="object-cover transition-transform duration-300 hover:scale-105"
                    data-ai-hint="shoe sneaker"
                  />
                </div>
                {state.productDetails.sizes && state.productDetails.sizes.length > 0 && (
                  <div>
                    <h3 className="mb-2 font-semibold">Available Sizes:</h3>
                    <div className="flex flex-wrap gap-2">
                      {state.productDetails.sizes.map((size) => (
                        <Badge key={size} variant="secondary" className="text-sm">{size}</Badge>
                      ))}
                    </div>
                  </div>
                )}
              </CardContent>
            </Card>

            {state.styleRecommendations && (
              <Card className="shadow-lg bg-card border-border">
                <CardHeader>
                  <CardTitle className="flex items-center gap-2 font-headline">
                    <Bot />
                    Style Recommendations
                  </CardTitle>
                  <CardDescription>AI-powered suggestions based on this product.</CardDescription>
                </CardHeader>
                <CardContent>
                  <div className="p-4 rounded-lg bg-secondary/50">
                    <p className="text-secondary-foreground whitespace-pre-wrap">
                      {state.styleRecommendations.recommendedStyles}
                    </p>
                  </div>
                </CardContent>
              </Card>
            )}
          </div>
        )}
      </main>

      <footer className="p-4 text-center text-sm text-muted-foreground border-t bg-card">
        <p>Powered by Generative AI. Built with Next.js and Firebase.</p>
      </footer>
    </div>
  );
}
