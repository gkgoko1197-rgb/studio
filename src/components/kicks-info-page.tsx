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
import { Sparkles, Link as LinkIcon, Loader2, Bot } from 'lucide-react';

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
    <div className="flex flex-col min-h-screen bg-background">
      <header className="p-4 border-b bg-card">
        <h1 className="text-2xl font-bold text-center font-headline">Kicks Info</h1>
        <p className="text-center text-muted-foreground">
          Paste a shoe URL to extract details and get style recommendations.
        </p>
      </header>

      <main className="flex-1 w-full max-w-4xl px-4 py-8 mx-auto md:px-6">
        <Card className="mb-8 shadow-md">
          <CardContent className="p-6">
            <form action={formAction} className="flex flex-col sm:flex-row gap-4">
              <div className="relative flex-grow">
                <LinkIcon className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                <Input
                  type="url"
                  name="url"
                  placeholder="https://www.example.com/shoe-product-page"
                  required
                  className="pl-10 h-11 text-base"
                />
              </div>
              <SubmitButton />
            </form>
          </CardContent>
        </Card>

        {state.productDetails && (
          <div className="grid gap-8 md:grid-cols-2 animate-in fade-in-50">
            <Card className="shadow-lg">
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
              <Card className="shadow-lg">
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
