

'use client'

import { useState, useEffect } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { ArrowLeft, Star } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from "@/hooks/use-toast"
import { allProducts, Product } from '@/lib/products';
import { ProductCard } from '@/components/product-card';
import { newArrivals } from '@/lib/new-arrivals';

const allSiteProducts = [...allProducts, ...newArrivals];

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const { toast } = useToast();
  const product = allSiteProducts.find(p => p.id === params.id);
  const [selectedColor, setSelectedColor] = useState(product?.availableColors[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);
  const [favorites, setFavorites] = useState<Product[]>([]);

  const otherProducts = allProducts.filter(p => p.id !== params.id);

  useEffect(() => {
    if (!product) return;

    // Check cart status
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    if (selectedSize) {
      const itemInCart = cart.some((item: any) => item.id === product.id && item.size === selectedSize);
      setIsAdded(itemInCart);
    } else {
      setIsAdded(false);
    }

    // Load favorites
    const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
    setFavorites(storedFavorites);

     const handleStorageChange = () => {
        const updatedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setFavorites(updatedFavorites);
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);

  }, [product, selectedSize]);

  if (!product) {
    return (
      <div className="flex flex-col min-h-screen bg-background text-foreground">
        <Header />
        <div className="flex-grow flex items-center justify-center">
          <p>Product not found.</p>
        </div>
        <Footer />
      </div>
    );
  }

  const handleToggleFavorite = (productToToggle: Product) => {
    const isCurrentlyFavorite = favorites.some(fav => fav.id === productToToggle.id);
    let updatedFavorites;

    if (isCurrentlyFavorite) {
      updatedFavorites = favorites.filter(fav => fav.id !== productToToggle.id);
    } else {
      updatedFavorites = [...favorites, productToToggle];
    }
    
    setFavorites(updatedFavorites);
    localStorage.setItem('favorites', JSON.stringify(updatedFavorites));
    window.dispatchEvent(new Event('storage'));
  };

  const handleAddToCart = () => {
    if (!selectedSize) {
       toast({
        title: "Please select a size",
        variant: "destructive",
      })
      return;
    }
    
    const cartItem = {
      ...product,
      price: product.price,
      size: selectedSize,
      quantity: 1,
    };
    
    const existingCart = JSON.parse(localStorage.getItem('cart') || '[]');
    const existingProductIndex = existingCart.findIndex((item: any) => item.id === cartItem.id && item.size === cartItem.size);

    if (existingProductIndex > -1) {
      existingCart[existingProductIndex].quantity += 1;
    } else {
      existingCart.push(cartItem);
    }
    
    localStorage.setItem('cart', JSON.stringify(existingCart));
    window.dispatchEvent(new Event('storage'));
    setIsAdded(true);
    toast({
        title: "Added to Cart",
        description: `${product.name} (Size: ${selectedSize})`,
    });
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow">
        <div className="container mx-auto px-4 py-8">
            <div className="mb-8">
                <Button asChild variant="outline">
                    <Link href="/footwear">
                        <ArrowLeft className="mr-2 h-4 w-4" />
                        Back to Products
                    </Link>
                </Button>
            </div>
            <div className="grid md:grid-cols-2 gap-12 items-start">
            <div className="flex justify-center items-start sticky top-8">
                <div className="aspect-square w-full max-w-md bg-black rounded-xl flex items-center justify-center p-4">
                <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={500}
                    height={500}
                    className="object-contain rounded-md"
                    data-ai-hint={product.imageHint}
                />
                </div>
            </div>
            <div>
                <h1 className="text-3xl font-bold">{product.name}</h1>
                <p className="text-muted-foreground text-lg mb-2">{product.brand}</p>
                <div className="flex items-center mb-4">
                    {[...Array(5)].map((_, i) => (
                        <Star key={i} className={cn("h-5 w-5", i < product.rating ? "text-yellow-400 fill-current" : "text-muted-foreground")} />
                    ))}
                </div>
                <p className="text-2xl font-bold mb-4">₹{product.price.toLocaleString()}</p>
                <p className="mb-6 text-base">{product.description}</p>

                <div className="mb-6">
                <h3 className="font-semibold mb-2 text-sm">Color</h3>
                <div className="flex gap-2">
                    {product.availableColors.map(color => (
                    <button
                        key={color}
                        onClick={() => setSelectedColor(color)}
                        className={cn(
                        "h-8 w-8 rounded-full border-2 transition-transform transform",
                        selectedColor === color ? 'scale-110 border-primary' : 'border-border'
                        )}
                        style={{ backgroundColor: color }}
                        aria-label={`Select color ${color}`}
                    />
                    ))}
                </div>
                </div>

                <div className="mb-8">
                <h3 className="font-semibold mb-2 text-sm">Size (UK)</h3>
                <RadioGroup value={selectedSize || ''} onValueChange={setSelectedSize} className="flex flex-wrap gap-2">
                    {product.availableSizes.map(size => (
                    <div key={size}>
                        <RadioGroupItem value={size} id={`size-${size}`} className="sr-only" />
                        <Label
                        htmlFor={`size-${size}`}
                        className={cn(
                            "flex items-center justify-center rounded-md border-2 w-12 h-12 cursor-pointer transition-colors text-sm",
                            selectedSize === size
                            ? "bg-primary text-primary-foreground border-primary"
                            : "bg-background hover:bg-accent"
                        )}
                        >
                        {size}
                        </Label>
                    </div>
                    ))}
                </RadioGroup>
                </div>

                <Button 
                    onClick={handleAddToCart} 
                    size="lg" 
                    className="w-full bg-yellow-500 hover:bg-yellow-600 text-black font-bold disabled:bg-green-500 disabled:text-white disabled:opacity-100"
                    disabled={isAdded}
                >
                {isAdded ? 'Added' : 'Add to Cart'}
                </Button>
            </div>
            </div>
        </div>
        <div className="mt-24 py-12 bg-white text-black">
            <div className="container mx-auto px-4">
                <h2 className="text-3xl font-bold mb-8 text-center uppercase">More Suggestions</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
                    {otherProducts.map((p) => (
                        <ProductCard 
                            key={p.id}
                            product={p}
                            isFavorite={favorites.some(fav => fav.id === p.id)}
                            onToggleFavorite={handleToggleFavorite}
                        />
                    ))}
                </div>
            </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}

