

'use client';

import Link from 'next/link';
import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Heart, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { Product } from '@/lib/products';
import { useToast } from '@/hooks/use-toast';

export const ProductCard = ({ product, isFavorite, onToggleFavorite }: { product: Product; isFavorite: boolean; onToggleFavorite: (product: Product) => void; }) => {
    
    const { toast } = useToast();

    const handleToggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        onToggleFavorite(product);
        toast({
            title: isFavorite ? "Removed from Favourites" : "Added to Favourites",
            description: product.name,
        });
    };

    return (
        <Card className="bg-card border-border overflow-hidden group h-full rounded-md transition-transform duration-300 ease-in-out hover:scale-105 hover:shadow-xl">
            <Link href={`/footwear/${product.id}`} passHref legacyBehavior>
                <a className="flex flex-col h-full">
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
                    <div className="p-4 flex flex-col flex-grow">
                        <div className="flex justify-between items-start">
                            <div>
                                <p className="text-sm text-muted-foreground">{product.brand}</p>
                                <h3 className="font-bold text-lg">{product.name}</h3>
                            </div>
                            <Button variant="ghost" size="icon" onClick={handleToggleFavorite} className="h-8 w-8 shrink-0">
                                <Heart className={cn("h-5 w-5", isFavorite ? "text-red-500 fill-current" : "text-foreground")} />
                            </Button>
                        </div>
                        <p className="text-sm text-muted-foreground truncate">{product.color}</p>
                        <div className="flex items-center mt-2">
                            {[...Array(5)].map((_, i) => (
                                <Star key={i} className={cn("h-4 w-4", i < product.rating ? "text-yellow-400 fill-current" : "text-muted-foreground")} />
                            ))}
                        </div>
                        <div className="mt-auto pt-2">
                            <p className="font-bold mt-2">₹{product.price.toLocaleString()}</p>
                        </div>
                    </div>
                </a>
            </Link>
        </Card>
    )
}

    