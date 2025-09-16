
'use client';

import { useState } from 'react';
import Image from 'next/image';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Heart, Star } from 'lucide-react';
import Link from 'next/link';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuCheckboxItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Header } from '@/components/header';
import { Footer } from '@/components/footer';
import { cn } from '@/lib/utils';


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
  },
  {
    id: 'air-jordan-1-low',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 LOW',
    color: 'SAIL/DEEP ROYAL BLUE-STADIUM...',
    price: '8,995',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1709421115591-5a82a71ae813?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxtdWx0aWNvbG9yJTIwc25lYWtlcnxlbnwwfHx8fDE3NTgwMzI4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'colorful sneaker',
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
  },
];

const FilterDropdown = ({ title, items }: { title: string; items: string[] }) => {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline">{title}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56">
        <DropdownMenuLabel>{title}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        {items.map(item => (
            <DropdownMenuCheckboxItem
            key={item}
            checked={selected[item] || false}
            onCheckedChange={(checked) => setSelected(prev => ({...prev, [item]: !!checked}))}
          >
            {item}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}

const ProductCard = ({ product }: { product: typeof products[0] }) => {
    const [isFavorite, setIsFavorite] = useState(false);

    const toggleFavorite = (e: React.MouseEvent) => {
        e.preventDefault();
        e.stopPropagation();
        setIsFavorite(!isFavorite);
        // Here you would also add the product to the favorites page/context
    };

    return (
        <Link href={`/footwear/${product.id}`} passHref>
        <Card className="bg-card border-border overflow-hidden group">
            <CardContent className="p-0 relative">
            <div className="aspect-square bg-muted flex items-center justify-center">
                <Image
                src={product.imageUrl}
                alt={product.name}
                width={400}
                height={400}
                className="object-contain w-full h-full p-4"
                data-ai-hint={product.imageHint}
                />
            </div>
            </CardContent>
            <div className="p-4">
            <div className="flex justify-between items-start">
                <div>
                    <p className="text-sm text-muted-foreground">{product.brand}</p>
                    <h3 className="font-bold text-lg">{product.name}</h3>
                </div>
                <Button variant="ghost" size="icon" onClick={toggleFavorite} className="h-8 w-8 shrink-0">
                    <Heart className={cn("h-5 w-5", isFavorite ? "text-red-500 fill-current" : "text-foreground")} />
                </Button>
            </div>
             <p className="text-sm text-muted-foreground truncate">{product.color}</p>
             <div className="flex items-center mt-2">
                {[...Array(5)].map((_, i) => (
                    <Star key={i} className={cn("h-4 w-4", i < product.rating ? "text-yellow-400 fill-current" : "text-muted-foreground")} />
                ))}
             </div>
            <p className="font-bold mt-2">₹{product.price}</p>
            </div>
        </Card>
        </Link>
    )
}

export default function FootwearPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
    <Header />
    <div className="bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="text-sm text-muted-foreground mb-2">
            <Link href="/" className="hover:underline">Home</Link>
             / 
            <span className="font-medium">Footwear For Men & Women</span>
        </div>
        <h1 className="text-3xl font-bold tracking-wider mb-8">FOOTWEAR FOR MEN & WOMEN</h1>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-4">
            <FilterDropdown title="Brand" items={["Adidas", "Nike", "Puma", "Prada"]} />
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm font-medium">Sort by:</span>
            <Select defaultValue="featured">
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Featured" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="featured">Featured</SelectItem>
                <SelectItem value="newest">Newest</SelectItem>
                <SelectItem value="price-asc">Price: Low to High</SelectItem>
                <SelectItem value="price-desc">Price: High to Low</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
}
