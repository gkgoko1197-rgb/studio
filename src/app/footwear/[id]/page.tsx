

'use client'

import { useState } from 'react';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { Star, Check } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useToast } from "@/hooks/use-toast"


const products = [
  {
    id: 'samba-og',
    brand: 'adidas Originals',
    name: 'SAMBA OG',
    color: 'DARK BROWN/OFF WHITE/GUM',
    price: '13,999',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1698278138023-4b3ea545369c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzbmltYWwlMjBwcmludCUyMHNob2V8ZW58MHx8fHwxNzU4MDMyNzYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'animal print shoe',
    description: 'A modern take on a classic silhouette, the Samba OG features a premium leather upper with suede overlays and the iconic 3-Stripes.',
    availableColors: ['#4A2A2A', '#F5F5F5', '#3B3B3B'],
    availableSizes: ['6', '7', '8', '9', '10', '11', '12'],
  },
  {
    id: 'air-jordan-1-low-se',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 LOW SE',
    color: 'OIL GREY/WHITE-CAVE STONE-ARCTI...',
    price: '11,495',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1709421115137-33a7266a4f5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxtdWx0aWNvbG9yJTIwc25lYWtlcnxlbnwwfHx8fDE3NTgwMzI4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'multicolor sneaker',
    description: 'Inspired by the original that debuted in 1985, the Air Jordan 1 Low offers a clean, classic look that\'s familiar yet always fresh.',
    availableColors: ['#808080', '#FFFFFF', '#A9A9A9'],
    availableSizes: ['7', '8', '9', '10', '11'],
  },
  {
    id: 'air-jordan-1-low',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 LOW',
    color: 'SAIL/DEEP ROYAL BLUE-STADIUM...',
    price: '8,995',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1709421115591-5a82a71ae813?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxtdWx0aWNvbG9yJTIwc25lYWtlcnxlbnwwfHx8fDE3NTgwMzI_4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'colorful sneaker',
    description: 'The Air Jordan 1 Low is a lifestyle sneaker from Jordan Brand, a subsidiary of Nike. It is a low-top version of the iconic Air Jordan 1 High.',
    availableColors: ['#F5F5DC', '#00008B', '#FFD700'],
    availableSizes: ['6', '7', '8', '9', '10', '11', '12'],
  },
  {
    id: 'air-jordan-1-mid',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 MID',
    color: 'BLACK/STARFISH-WHITE-SAIL',
    price: '11,495',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1623816874982-aab879ea7073?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxiYXNrZXRiYWxsJTIwc2hvZXxlbnwwfHx8fDE3NTgwMTM1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'basketball shoe',
    description: 'The Air Jordan 1 Mid shoe is inspired by the first AJ1, offering fans of Jordan retros a chance to follow in the footsteps of greatness.',
    availableColors: ['#000000', '#FFA500', '#FFFFFF'],
    availableSizes: ['8', '9', '10', '11', '12', '13'],
  },
];

export default function ProductDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const { toast } = useToast();
  const product = products.find(p => p.id === params.id);
  const [selectedColor, setSelectedColor] = useState(product?.availableColors[0]);
  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [isAdded, setIsAdded] = useState(false);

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

  const handleAddToCart = () => {
    if (!selectedSize) {
       toast({
        title: "Please select a size",
        variant: "destructive",
      })
      return;
    }
    // In a real app, you would add the product to a cart state/context
    setIsAdded(true);
    // You can optionally still navigate, or let the user navigate manually
    // router.push('/cart'); 
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8">
        <div className="grid md:grid-cols-2 gap-12">
          <div className="flex justify-center items-start">
            <div className="aspect-square w-full max-w-md bg-muted rounded-lg flex items-center justify-center p-4">
              <Image
                src={product.imageUrl}
                alt={product.name}
                width={500}
                height={500}
                className="object-contain"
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
            <p className="text-2xl font-bold mb-4">₹{product.price}</p>
            <p className="mb-6">{product.description}</p>

            <div className="mb-6">
              <h3 className="font-semibold mb-2">Color</h3>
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
              <h3 className="font-semibold mb-2">Size (UK)</h3>
              <RadioGroup value={selectedSize || ''} onValueChange={(size) => {
                setSelectedSize(size);
                setIsAdded(false); // Reset when size changes
              }} className="flex flex-wrap gap-2">
                {product.availableSizes.map(size => (
                  <div key={size}>
                    <RadioGroupItem value={size} id={`size-${size}`} className="sr-only" />
                    <Label
                      htmlFor={`size-${size}`}
                      className={cn(
                        "flex items-center justify-center rounded-md border-2 w-12 h-12 cursor-pointer transition-colors",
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
              className={cn("w-full font-bold", isAdded ? "bg-green-600 hover:bg-green-700 text-white" : "bg-yellow-500 hover:bg-yellow-600 text-black")}
              disabled={isAdded}
            >
              {isAdded ? (
                <>
                  <Check className="mr-2 h-5 w-5" />
                  Added
                </>
              ) : (
                'Add to Cart'
              )}
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
