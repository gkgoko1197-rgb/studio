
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
    imageUrl: 'https://images.unsplash.com/photo-1651506439842-d233c54a3626?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxzdG9yZSUyMGludGVyaW9yfGVufDB8fHx8MTc1ODAxNjIxNHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'store interior',
  },
  {
    name: 'Mumbai',
    imageUrl: 'https://images.unsplash.com/photo-1654796374480-65940eaf0df2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtb2Rlcm4lMjBzdG9yZXxlbnwwfHx8MTc1ODAxNjIxM3ww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'modern store',
  },
  {
    name: 'Bangalore',
    imageUrl: 'https://images.unsplash.com/photo-1608869302296-e502092f8a94?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxzdG9yZSUyMGdyYWZmaXRpfGVufDB8fHx8MTc1ODAxNjIxNXww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'store graffiti',
  },
  {
    name: 'Tamil Nadu',
    imageUrl: 'https://images.unsplash.com/photo-1527090526205-beaac8dc3c62?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxzaG9lJTIwc3RvcmV8ZW58MHx8fHwxNzU4MDE2MjEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'shoe store',
  },
  {
    name: 'Kerala',
    imageUrl: 'https://images.unsplash.com/photo-1631192933275-63ca64bd0728?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHx1cmJhbiUyMHN0b3JlZnJvbnR8ZW58MHx8fHwxNzU4MDE2MjEzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'urban storefront',
  },
  {
    name: 'Pune',
    imageUrl: 'https://images.unsplash.com/photo-1715001374698-dea6311634fe?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxzbmVha2VyJTIwc2hvcHxlbnwwfHx8fDE3NTgwMTYyMTN8MA&ixlib=rb-4.1.0&q=80&w=1080',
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
            <div className="relative col-span-1 row-span-1 flex items-center justify-center p-4 bg-white rounded-md">
               <Image src="https://images.unsplash.com/photo-1575537302964-96cd47c06b1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxyZWQlMjBzaG9lfGVufDB8fHx8MTc1ODAxNDY4OHww&ixlib=rb-4.1.0&q=80&w=1080" alt="Red snake pattern shoe" width={600} height={400} className="object-contain max-h-full rounded-md" data-ai-hint="red shoe" />
            </div>
            <div className="relative col-span-1 row-span-1 flex flex-col items-center justify-center p-8 bg-white text-black text-center rounded-md">
              <h3 className="text-lg font-bold">NIKE AIR FORCE 1 LOW CANVAS</h3>
              <p className="text-sm">In a sea of basic AF1s, stand out a bit more.</p>
            </div>
            <div className="relative col-span-1 row-span-1 flex flex-col items-center justify-center p-8 bg-white text-black text-center rounded-md">
               <h3 className="text-lg font-bold uppercase">ADIDAS ORIGINALS SUPERSTAR II</h3>
              <p className="text-sm">The Year of the Snake catches the eye every time.</p>
            </div>
             <div className="relative col-span-1 row-span-1 flex items-center justify-center p-4 bg-white rounded-md">
              <Image src="https://images.unsplash.com/photo-1726200335263-f2c5be07c3bc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHx0YW4lMjBzaG9lfGVufDB8fHx8MTc1ODAxNDY4OHww&ixlib=rb-4.1.0&q=80&w=1080" alt="Tan suede shoe" width={600} height={400} className="object-contain max-h-full rounded-md" data-ai-hint="tan shoe" />
            </div>
          </div>
          <div className="relative min-h-[400px] md:min-h-0 rounded-md overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1635104782894-09ddfc0360cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzdHlsaXNoJTIwc2hvZXMlMjBmYXNoaW9ufGVufDB8fHx8MTc1ODAxNDY4OXww&ixlib=rb-4.1.0&q=80&w=1080" alt="Model wearing standout shoes" fill className="object-cover rounded-md" data-ai-hint="stylish shoes fashion" />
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
          <div className="relative min-h-[400px] md:min-h-0 rounded-md overflow-hidden">
            <Image src="https://images.unsplash.com/photo-1533533639008-1cff74fc84e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxjbGFzc2ljJTIwc25lYWtlcnN8ZW58MHx8fHwxNzU4MDE0OTUxfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Timeless classic sneakers" fill className="object-cover rounded-md" data-ai-hint="classic sneakers" />
            <div className="absolute inset-0 bg-black/40 flex flex-col justify-center items-start p-12 text-white">
              <h2 className="text-5xl font-bold">TIMELESS CLASSICS</h2>
              <p className="text-lg mt-2">SNEAKERS THAT ARE NEVER OUT OF STYLE</p>
              <Button variant="link" className="text-white mt-4 p-0">EXPLORE <ArrowRight className="ml-2" /></Button>
            </div>
          </div>
          <div className="grid grid-cols-2 grid-rows-2 gap-4">
            <div className="relative col-span-1 row-span-1 flex items-center justify-center p-4 bg-white rounded-md">
               <Image src="https://images.unsplash.com/photo-1595805737846-ab795bc2c782?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8d2hpdGUlMjBzbmVha2VyfGVufDB8fHx8MTc1ODAwMTA2Nnww&ixlib=rb-4.1.0&q=80&w=1080" alt="Nike Air Force 1 '07" width={600} height={400} className="object-contain max-h-full rounded-md" data-ai-hint="white sneaker" />
            </div>
            <div className="relative col-span-1 row-span-1 flex flex-col items-center justify-center p-8 bg-white text-black text-center rounded-md">
              <h3 className="text-lg font-bold uppercase">ADIDAS ORIGINALS SAMBA OG</h3>
              <p className="text-sm">Real ones know the Samba wave is never over.</p>
            </div>
            <div className="relative col-span-1 row-span-1 flex flex-col items-center justify-center p-8 bg-white text-black text-center rounded-md">
               <h3 className="text-lg font-bold">NIKE AIR FORCE 1 '07</h3>
              <p className="text-sm">Every rotation needs one.</p>
            </div>
             <div className="relative col-span-1 row-span-1 flex items-center justify-center p-4 bg-white rounded-md">
              <Image src="https://images.unsplash.com/photo-1695552837550-5751313ee8ba?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxjbGFzc2ljJTIwYWRpZGFzfGVufDB8fHx8MTc1ODAxNDk1MXww&ixlib=rb-4.1.0&q=80&w=1080" alt="adidas Originals SUPERSTAR II" width={600} height={400} className="object-contain max-h-full rounded-md" data-ai-hint="classic adidas" />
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
                  <Card className="overflow-hidden border-0 rounded-md">
                    <CardContent className="p-0 relative aspect-video">
                      <Image
                        src={store.imageUrl}
                        alt={`Superkicks store in ${store.name}`}
                        fill
                        className="object-cover rounded-md"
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
