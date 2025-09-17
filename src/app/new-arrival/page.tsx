
'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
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
import { newArrivals } from '@/lib/new-arrivals';
import type { Product } from '@/lib/products';
import { ProductCard } from '@/components/product-card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import Image from 'next/image';
import { StarRating } from '@/components/star-rating';


const brands = [...new Set(newArrivals.map(p => p.brand))];

const brandData = [
  { name: 'Nike', logo: 'https://images.unsplash.com/photo-1549298916-b41d501d3772?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxzaG9lc3xlbnwwfHx8fDE3NTgwMjI0MzR8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹15,000+', rating: 5.0 },
  { name: 'Adidas', logo: 'https://images.unsplash.com/photo-1512374382149-233c42b6a83b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxzaG9lc3xlbnwwfHx8fDE3NTgwMjI0MzR8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,500 - ₹12,000+', rating: 4.0 },
  { name: 'Puma', logo: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8c2hvZXN8ZW58MHx8fHwxNzU4MDIyNDM0fDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹10,000+', rating: 2.0 },
  { name: 'Gucci', logo: 'https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxzaG9lc3xlbnwwfHx8fDE3NTgwMjI0MzR8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹35,000 - ₹1,00,000+', rating: 3.0 },
  { name: 'Reebok', logo: 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxyZWVib2slMjBzaG9lfGVufDB8fHx8MTc1ODEwODQ1NHww&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹8,000+', rating: 3.5 },
  { name: 'New Balance', logo: 'https://images.unsplash.com/photo-1600269452121-4f2616e53c64?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxuZXclMjBiYWxhbmNlJTIwc2hvZXxlbnwwfHx8fDE3NTgxMDg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹15,000+', rating: 4.8 },
  { name: 'Vans', logo: 'https://images.unsplash.com/photo-1608231387042-66d1773070a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx2YW5zJTIwc2hvZXxlbnwwfHx8fDE3NTgxMDg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹7,000+', rating: 4.3 },
  { name: 'Skechers', logo: 'https://images.unsplash.com/photo-1603808033192-082d6919d3e1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxza2VjaGVycyUyMHNob2V8ZW58MHx8fHwxNzU4MTA4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,500 - ₹8,000+', rating: 3.8 },
  { name: 'Woodland', logo: 'https://images.unsplash.com/photo-1608231387042-89d0ac72c723?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3b29kbGFuZCUyMHNob2V8ZW58MHx8fHwxNzU4MTA4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹8,000+', rating: 4.0 },
  { name: 'Asics', logo: 'https://images.unsplash.com/photo-1595950653106-60904f39b8f2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxhc2ljcyUyMHNob2V8ZW58MHx8fHwxNzU4MTA4NzMyfDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,500 - ₹15,000+', rating: 4.2 },
];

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

  const filteredProducts = newArrivals.filter(product => {
    if (activeBrands.length === 0) return true;
    return activeBrands.includes(product.brand);
  });

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
    <Header />
    <div className="bg-background text-foreground">
      <div className="container mx-auto px-4 py-8">
        <div className="text-sm text-muted-foreground mb-2">
            <Link href="/" className="hover:underline">Home</Link>
             / 
            <span className="font-medium">New Arrivals</span>
        </div>
        <h1 className="text-3xl font-bold tracking-wider mb-8">NEW ARRIVALS</h1>

        <div className="mb-12 border rounded-lg p-4">
            <h2 className="text-2xl font-bold text-center mb-6 bg-yellow-500 text-black p-4 rounded-lg">Best Shoes Brand</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/4 text-center">LOGO</TableHead>
                  <TableHead className="w-1/4 text-center">Price Range (INR)</TableHead>
                  <TableHead className="w-1/4 text-center">Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {brandData.map((brand) => (
                  <TableRow key={brand.name}>
                    <TableCell className="font-medium text-center">{brand.name}</TableCell>
                    <TableCell className="text-center">{brand.priceRange}</TableCell>
                    <TableCell className="text-center">
                        <div className="flex items-center justify-center">
                            <StarRating rating={brand.rating} />
                            <span className="ml-2 text-muted-foreground">({brand.rating.toFixed(1)}/5)</span>
                        </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        
        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-4">
            <FilterDropdown title="Brand" items={brands} selected={selectedBrands} onFilterChange={handleBrandFilterChange} />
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
