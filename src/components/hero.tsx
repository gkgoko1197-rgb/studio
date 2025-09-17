
"use client";

import * as React from "react";
import Image from "next/image";
import Autoplay from "embla-carousel-autoplay";
import { useActionState } from "react";
import { useFormStatus } from "react-dom";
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
import { searchProducts } from "@/app/actions/search-products";
import { ProductCard } from "@/components/product-card";
import Link from "next/link";


function SearchButton() {
    const { pending } = useFormStatus();
    return (
        <Button type="submit" className="absolute right-0 top-1/2 -translate-y-1/2 h-full px-4 text-black z-10 hover:opacity-75 transition-opacity" aria-label="Search" disabled={pending}>
            <Search className="h-5 w-5" />
        </Button>
    );
}

export function Hero() {
  const plugin = React.useRef(
    Autoplay({ delay: 3000, stopOnInteraction: false })
  );

  const [state, formAction] = useActionState(searchProducts, { products: [], error: null });
  const [favorites, setFavorites] = React.useState<any[]>([]);

  React.useEffect(() => {
    const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(storedFavorites);
  }, []);

  const handleToggleFavorite = (product: any) => {
    const isCurrentlyFavorite = favorites.some(fav => fav.id === product.id);
    let updatedFavorites;

    if (isCurrentlyFavorite) {
      updatedFavorites = favorites.filter(fav => fav.id !== product.id);
    } else {
      updatedFavorites = [...favorites, product];
    }
    
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    window.dispatchEvent(new Event('storage'));
  };

  return (
    <>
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
                  className="object-cover rounded-md"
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
            <form action={formAction} className="relative w-full">
                <SearchButton />
                <Input
                name="query"
                type="search"
                placeholder="Search for kicks..."
                className="w-full pr-12 h-12 text-lg bg-white text-black border-transparent"
                />
            </form>
          <Button asChild className="bg-yellow-500 text-white hover:bg-yellow-600 text-base font-bold px-8 py-4">
            <Link href="/footwear">Shop Now</Link>
          </Button>
        </div>
      </div>
    </section>
     {state?.products && state.products.length > 0 && (
        <section className="py-12 px-4 md:px-6">
            <div className="container mx-auto">
                <h2 className="text-2xl font-bold mb-8">Search Results</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {state.products.map(product => (
                    <ProductCard
                    key={product.id}
                    product={product}
                    isFavorite={favorites.some(fav => fav.id === product.id)}
                    onToggleFavorite={handleToggleFavorite}
                    />
                ))}
                </div>
            </div>
        </section>
    )}
    {state?.error && <p className="text-red-500 text-center py-4">{state.error}</p>}
    </>
  );
}
