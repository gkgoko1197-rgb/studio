
'use client'

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Star, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Product } from '@/lib/products';
import { useToast } from '@/hooks/use-toast';

const ProductCard = ({ product, onRemoveFavorite }: { product: Product; onRemoveFavorite: (product: Product) => void; }) => {
    
    const { toast } = useToast();

    const handleRemove = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onRemoveFavorite(product);
        toast({
            title: "Removed from Favourites",
            description: product.name,
            variant: 'destructive'
        });
    };

    return (
        <Card className="bg-card border-border overflow-hidden group relative rounded-md">
             <Button variant="ghost" size="icon" onClick={handleRemove} className="absolute top-2 right-2 h-8 w-8 shrink-0 z-10 bg-background/50 hover:bg-background/80">
                <X className="h-5 w-5 text-foreground" />
            </Button>
            <Link href={`/footwear/${product.id}`} passHref>
                <CardContent className="p-0 relative">
                    <div className="aspect-square bg-muted flex items-center justify-center">
                        <Image
                        src={product.imageUrl}
                        alt={product.name}
                        width={400}
                        height={400}
                        className="object-cover w-full h-full rounded-md"
                        data-ai-hint={product.imageHint}
                        />
                    </div>
                </CardContent>
                <div className="p-4">
                    <p className="text-sm text-muted-foreground">{product.brand}</p>
                    <h3 className="font-bold text-lg">{product.name}</h3>
                    <p className="text-sm text-muted-foreground truncate">{product.color}</p>
                    <div className="flex items-center mt-2">
                        {[...Array(5)].map((_, i) => (
                            <Star key={i} className={cn("h-4 w-4", i < product.rating ? "text-yellow-400 fill-current" : "text-muted-foreground")} />
                        ))}
                    </div>
                    <p className="font-bold mt-2">₹{product.price.toLocaleString()}</p>
                </div>
            </Link>
        </Card>
    )
}


export default function FavouritePage() {
    const [favoriteItems, setFavoriteItems] = useState<Product[]>([]);

    useEffect(() => {
        const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setFavoriteItems(storedFavorites);

        const handleStorageChange = () => {
            const updatedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
            setFavoriteItems(updatedFavorites);
        };
        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);
    }, []);

    const handleRemoveFavorite = (productToRemove: Product) => {
        const updatedFavorites = favoriteItems.filter(item => item.id !== productToRemove.id);
        setFavoriteItems(updatedFavorites);
        localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
        window.dispatchEvent(new Event('storage'));
    };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <h1 className="text-4xl font-bold mb-8 uppercase">Favourites</h1>
        {favoriteItems.length === 0 ? (
            <div className="flex flex-col items-center justify-center text-center py-20">
                <p className="text-lg mb-8">You have no favourite items yet.</p>
                <Button asChild>
                    <Link href="/footwear">Discover Products</Link>
                </Button>
            </div>
        ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                {favoriteItems.map((item) => (
                    <ProductCard key={item.id} product={item} onRemoveFavorite={handleRemoveFavorite} />
                ))}
            </div>
        )}
      </main>
      <Footer />
    </div>
  );
}
