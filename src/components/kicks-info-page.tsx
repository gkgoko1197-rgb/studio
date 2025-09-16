
"use client";

import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { ArrowRight } from 'lucide-react';
import { Hero } from './hero';
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from '@/components/ui/carousel';
import { Header } from './header';
import { Footer } from './footer';


const storeLocations = [
  {
    name: 'Hyderabad',
    imageUrl: 'https://picsum.photos/seed/store1/800/600',
    imageHint: 'store interior',
  },
  {
    name: 'Mumbai',
    imageUrl: 'https://picsum.photos/seed/store2/800/600',
    imageHint: 'modern store',
  },
  {
    name: 'Bangalore',
    imageUrl: 'https://picsum.photos/seed/store3/800/600',
    imageHint: 'store graffiti',
  },
  {
    name: 'Tamil Nadu',
    imageUrl: 'https://picsum.photos/seed/tamilnadu/800/600',
    imageHint: 'shoe store',
  },
  {
    name: 'Kerala',
    imageUrl: 'https://picsum.photos/seed/kerala/800/600',
    imageHint: 'urban storefront',
  },
  {
    name: 'Pune',
    imageUrl: 'https://picsum.photos/seed/pune/800/600',
    imageHint: 'sneaker shop',
  },
];


export default function KicksInfoPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />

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

      <section className="py-12 bg-white text-black">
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
          <CarouselPrevious className="absolute left-[-50px] top-1/2 -translate-y-1/2 hidden sm:flex bg-white text-black border-black" />
          <CarouselNext className="absolute right-[-50px] top-1/2 -translate-y-1/2 hidden sm:flex bg-white text-black border-black" />
        </Carousel>
      </section>

      <Footer />
    </div>
  );
}
