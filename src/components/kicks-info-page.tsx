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
import { Sparkles, Loader2, Bot, Search, Heart, User, ShoppingCart, ArrowRight, Instagram, Facebook } from 'lucide-react';
import { Hero } from './hero';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';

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

const storeLocations = [
  {
    name: 'Hyderabad',
    imageUrl: 'https://picsum.photos/seed/hyderabad/800/600',
    imageHint: 'store interior',
  },
  {
    name: 'Mumbai',
    imageUrl: 'https://picsum.photos/seed/mumbai/800/600',
    imageHint: 'modern store',
  },
  {
    name: 'Bangalore',
    imageUrl: 'https://picsum.photos/seed/bangalore/800/600',
    imageHint: 'store graffiti',
  },
];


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

      <section className="py-12 px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-4 max-w-7xl mx-auto">
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <div className="relative col-span-1 row-span-1 flex items-center justify-center p-4 bg-white">
               <Image src="https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxyZWQlMjBzaG9lfGVufDB8fHx8MTc1ODAxNDY4OHww&ixlib=rb-4.1.0&q=80&w=1080" alt="Red snake pattern shoe" width={600} height={400} className="object-contain max-h-full" data-ai-hint="red shoe" />
            </div>
            <div className="relative col-span-1 row-span-1 flex flex-col items-center justify-center p-8 bg-white text-black text-center">
              <h3 className="text-lg font-bold">NIKE AIR FORCE 1 LOW CANVAS</h3>
              <p className="text-sm">In a sea of basic AF1s, stand out a bit more.</p>
            </div>
            <div className="relative col-span-1 row-span-1 flex flex-col items-center justify-center p-8 bg-white text-black text-center">
               <h3 className="text-lg font-bold uppercase">ADIDAS ORIGINALS SUPERSTAR II</h3>
              <p className="text-sm">The Year of the Snake catches the eye every time.</p>
            </div>
             <div className="relative col-span-1 row-span-1 flex items-center justify-center p-4 bg-white">
              <Image src="https://images.unsplash.com/photo-1726200335263-f2c5be07c3bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx0YW4lMjBzaG9lfGVufDB8fHx8MTc1ODAxNDY4OHww&ixlib=rb-4.1.0&q=80&w=1080" alt="Tan suede shoe" width={600} height={400} className="object-contain max-h-full" data-ai-hint="tan shoe" />
            </div>
          </div>
          <div className="relative min-h-[400px] md:min-h-0">
            <Image src="https://images.unsplash.com/photo-1635104782894-09ddfc0360cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzdHlsaXNoJTIwc2hvZXMlMjBmYXNoaW9ufGVufDB8fHx8MTc1ODAxNDY4OXww&ixlib=rb-4.1.0&q=80&w=1080" alt="Model wearing standout shoes" fill className="object-cover" data-ai-hint="stylish shoes fashion" />
            <div className="absolute inset-0 bg-black/30 flex flex-col justify-center items-start p-12 text-white">
              <h2 className="text-5xl font-bold">BEYOND BASICS</h2>
              <p className="text-lg mt-2">UNCOMMON MATERIALS AND STANDOUT TEXTURES</p>
              <Button variant="link" className="text-white mt-4 p-0">EXPLORE <ArrowRight className="ml-2" /></Button>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 px-4 md:px-6">
        <div className="grid md:grid-cols-2 gap-4 max-w-7xl mx-auto">
          <div className="relative min-h-[400px] md:min-h-0">
            <Image src="https://images.unsplash.com/photo-1533533639008-1cff74fc84e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxjbGFzc2ljJTIwc25lYWtlcnN8ZW58MHx8fHwxNzU4MDE0OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Timeless classic sneakers" fill className="object-cover" data-ai-hint="classic sneakers" />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start p-12 text-white">
              <h2 className="text-5xl font-bold">TIMELESS CLASSICS</h2>
              <p className="text-lg mt-2">SNEAKERS THAT ARE NEVER OUT OF STYLE</p>
              <Button variant="link" className="text-white mt-4 p-0">EXPLORE <ArrowRight className="ml-2" /></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <div className="relative col-span-1 row-span-1 flex items-center justify-center p-4 bg-white">
               <Image src="https://images.unsplash.com/photo-1595805737846-ab795bc2c782?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8d2hpdGUlMjBzbmVha2VyfGVufDB8fHx8MTc1ODAwMTA2Nnww&ixlib=rb-4.1.0&q=80&w=1080" alt="Nike Air Force 1 '07" width={600} height={400} className="object-contain max-h-full" data-ai-hint="white sneaker" />
            </div>
            <div className="relative col-span-1 row-span-1 flex flex-col items-center justify-center p-8 bg-white text-black text-center">
              <h3 className="text-lg font-bold uppercase">ADIDAS ORIGINALS SAMBA OG</h3>
              <p className="text-sm">Real ones know the Samba wave is never over.</p>
            </div>
            <div className="relative col-span-1 row-span-1 flex flex-col items-center justify-center p-8 bg-white text-black text-center">
               <h3 className="text-lg font-bold">NIKE AIR FORCE 1 '07</h3>
              <p className="text-sm">Every rotation needs one.</p>
            </div>
             <div className="relative col-span-1 row-span-1 flex items-center justify-center p-4 bg-white">
              <Image src="https://images.unsplash.com/photo-1695552837550-5751313ee8ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxjbGFzc2ljJTIwYWRpZGFzfGVufDB8fHx8MTc1ODAxNDk1MXww&ixlib=rb-4.1.0&q=80&w=1080" alt="adidas Originals SUPERSTAR II" width={600} height={400} className="object-contain max-h-full" data-ai-hint="classic adidas" />
            </div>
          </div>
        </div>
      </section>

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

      <section className="py-12 bg-background">
        <h2 className="text-3xl font-bold text-center mb-8 tracking-widest">STORES</h2>
        <Carousel
          opts={{
            align: "center",
            loop: true,
          }}
          className="w-full max-w-6xl mx-auto"
        >
          <CarouselContent>
            {storeLocations.map((store, index) => (
              <CarouselItem key={index} className="md:basis-1/2 lg:basis-1/3">
                <div className="p-1">
                  <Card className="overflow-hidden border-0">
                    <CardContent className="p-0 relative">
                      <Image
                        src={store.imageUrl}
                        alt={`Superkicks store in ${store.name}`}
                        width={800}
                        height={600}
                        className="object-cover w-full h-full"
                        data-ai-hint={store.imageHint}
                      />
                       <div className="absolute inset-0 bg-black/40" />
                       <div className="absolute inset-0 flex items-center justify-center">
                          <h3 className="text-white text-2xl font-bold tracking-widest">{store.name}</h3>
                       </div>
                    </CardContent>
                  </Card>
                </div>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 hidden sm:flex" />
          <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 hidden sm:flex" />
        </Carousel>
      </section>

      <footer className="bg-black text-white py-12 px-4 md:px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
          <div>
            <h3 className="font-bold text-lg mb-4 tracking-wider">INFORMATION</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">ABOUT US</a></li>
              <li><a href="#" className="hover:text-white">CONTACT US</a></li>
              <li><a href="#" className="hover:text-white">RELEASES</a></li>
              <li><a href="#" className="hover:text-white">STORE LOCATOR</a></li>
              <li><a href="#" className="hover:text-white">BRANDS</a></li>
              <li><a href="#" className="hover:text-white">BLOGS</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4 tracking-wider">IMPORTANT LINKS</h3>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white">HELP CENTER</a></li>
              <li><a href="#" className="hover:text-white">FAQ</a></li>
              <li><a href="#" className="hover:text-white">PRIVACY POLICY</a></li>
              <li><a href="#" className="hover:text-white">COLLABORATE WITH US</a></li>
              <li><a href="#" className="hover:text-white">RETURN & EXCHANGE</a></li>
              <li><a href="#" className="hover:text-white">TERMS & CONDITIONS</a></li>
              <li><a href="#" className="hover:text-white">ORDER & SHIPPING</a></li>
              <li><a href="#" className="hover:text-white">GIFT CARD</a></li>
            </ul>
          </div>
          <div>
            <h3 className="font-bold text-lg mb-4 tracking-wider">NEWSLETTER</h3>
            <p className="text-sm text-gray-400 mb-4">GET TO KNOW MORE ABOUT TRENDS & STYLE</p>
            <form className="flex">
              <Input type="email" placeholder="EMAIL" className="bg-white text-black rounded-none flex-grow" />
              <Button type="submit" className="bg-red-600 text-white rounded-none px-6">SUBSCRIBE</Button>
            </form>
            <h3 className="font-bold text-lg mt-8 mb-4 tracking-wider">SOCIAL MEDIA</h3>
            <div className="flex gap-4">
              <a href="#" aria-label="Instagram"><Instagram className="h-6 w-6 text-gray-400 hover:text-white" /></a>
              <a href="#" aria-label="Facebook"><Facebook className="h-6 w-6 text-gray-400 hover:text-white" /></a>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}

    