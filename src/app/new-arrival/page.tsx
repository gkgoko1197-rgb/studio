

'use client';

import { useState, useEffect } from 'react';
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
import { allProducts, Product } from '@/lib/products';
import { ProductCard } from '@/components/product-card';

const brands = [...new Set(allProducts.map(p => p.brand))];


const FilterDropdown = ({ title, items, selected, onFilterChange }: { title: string; items: string[]; selected: Record<string, boolean>; onFilterChange: (item: string, checked: boolean) => void }) => {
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
            onCheckedChange={(checked) => onFilterChange(item, !!checked)}
          >
            {item}
          </DropdownMenuCheckboxItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}


export default function NewArrivalPage() {
    const [selectedBrands, setSelectedBrands] = useState<Record<string, boolean>>({});
    const [favorites, setFavorites] = useState<Product[]>([]);

    useEffect(() => {
        const storedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
        setFavorites(storedFavorites);

        const handleStorageChange = () => {
            const updatedFavorites = JSON.parse(localStorage.getItem('favorites') || '[]');
            setFavorites(updatedFavorites);
        };

        window.addEventListener('storage', handleStorageChange);
        return () => window.removeEventListener('storage', handleStorageChange);

    }, []);

    const handleBrandFilterChange = (brand: string, checked: boolean) => {
        setSelectedBrands(prev => ({...prev, [brand]: checked}));
    };
    
    const handleToggleFavorite = (product: Product) => {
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

    const activeBrands = Object.keys(selectedBrands).filter(b => selectedBrands[b]);

    const filteredProducts = allProducts.filter(product => {
        if (activeBrands.length === 0) return true;
        return activeBrands.includes(product.brand);
    });

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
    <Header />
    <div className="bg-background text-foreground">
      <div className="container mx-auto px-4 pt-8">
        <div className="text-sm text-muted-foreground mb-2">
            <Link href="/" className="hover:underline">Home</Link>
             / 
            <span className="font-medium">New Arrivals</span>
        </div>
        <h1 className="text-3xl font-bold tracking-wider mb-8">NEW ARRIVALS</h1>
      </div>

        <section className="mb-8 w-full bg-white text-black py-8">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
              <div className="flex justify-around">
                <div>
                  <h3 className="text-red-600 font-bold mb-2">VIEW ALL</h3>
                  <ul className="space-y-1">
                    <li><Link href="#" className="hover:underline text-black">MEN</Link></li>
                    <li><Link href="#" className="hover:underline text-black">WOMEN</Link></li>
                  </ul>
                </div>
                <div>
                  <h3 className="text-red-600 font-bold mb-2">VIEW ALL BRANDS</h3>
                  <ul className="space-y-1">
                    <li><Link href="#" className="hover:underline text-black">NIKE</Link></li>
                    <li><Link href="#" className="hover:underline text-black">ADIDAS ORIGINALS</Link></li>
                    <li><Link href="#" className="hover:underline text-black">JORDAN</Link></li>
                    <li><Link href="#" className="hover:underline text-black">NEW BALANCE</Link></li>
                    <li><Link href="#" className="hover:underline text-black">ASICS</Link></li>
                    <li><Link href="#" className="hover:underline text-black">PUMA</Link></li>
                    <li><Link href="#" className="hover:underline text-black">CONVERSE</Link></li>
                    <li><Link href="#" className="hover:underline text-black">REEBOK</Link></li>
                  </ul>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                  <Image src="https://images.unsplash.com/photo-1636228886328-361b1472358f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8bWFsZSUyMG1vZGVsJTIwZmFzaGlvbnxlbnwwfHx8fDE3NTgwMjM2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Men's Fashion" fill className="object-cover rounded-md" data-ai-hint="male model fashion" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-4">
                    <h3 className="text-white font-bold text-2xl">MEN</h3>
                  </div>
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                  <Image src="https://images.unsplash.com/photo-1639676758076-4b2438fb65f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxmZW1hbGUlMjBtb2RlbCUyMGZhc2hpb258ZW58MHx8fHwxNzU4MDIzNjA0fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Women's Fashion" fill className="object-cover rounded-md" data-ai-hint="female model fashion" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-4">
                    <h3 className="text-white font-bold text-2xl">WOMEN</h3>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      <div className="container mx-auto px-4 pb-8">
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-4">
            <FilterDropdown title="Brand" items={brands} selected={selectedBrands} onFilterChange={handleBrandFilterChange}/>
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
          {filteredProducts.map((product) => (
            <ProductCard 
                key={product.id} 
                product={product}
                isFavorite={favorites.some(fav => fav.id === product.id)}
                onToggleFavorite={handleToggleFavorite}
            />
          ))}
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
}
