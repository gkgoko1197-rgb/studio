"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search } from "lucide-react";

export function Hero() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  return (
    <section className="w-full relative">
      <Carousel
        plugins={[plugin.current]}
        className="w-full"
        opts={{
          loop: true,
        }}
      >
        <CarouselContent>
          {PlaceHolderImages.map((placeholder) => (
            <CarouselItem key={placeholder.id}>
              <div className="relative h-[300px] md:h-[500px]">
                <Image
                  src={placeholder.imageUrl}
                  alt={placeholder.description}
                  fill
                  className="object-cover"
                  data-ai-hint={placeholder.imageHint}
                />
                <div className="absolute inset-0 bg-black/40" />
              </div>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="absolute left-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
        <CarouselNext className="absolute right-4 top-1/2 -translate-y-1/2 z-10 hidden sm:flex" />
      </Carousel>
      <div className="absolute inset-0 flex items-center justify-center z-20">
        <div className="w-full max-w-md flex flex-col items-center gap-4 p-4">
          <div className="relative w-full">
            <button className="absolute right-3 top-1/2 -translate-y-1/2 h-full px-2 text-black z-10 hover:opacity-75 transition-opacity" aria-label="Search">
              <Search className="h-5 w-5" />
            </button>
            <Input
              type="search"
              placeholder="Search for kicks..."
              className="w-full pr-10 h-12 text-lg bg-white text-black border-transparent"
            />
          </div>
          <Button className="bg-yellow-500 text-white hover:bg-yellow-600 rounded-full text-base font-bold px-8 py-4">
            Shop Now
          </Button>
        </div>
      </div>
    </section>
  );
}
