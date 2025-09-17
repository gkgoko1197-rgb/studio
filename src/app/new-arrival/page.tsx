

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
import Image from 'next/image';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { StarRating } from '@/components/star-rating';


const brands = [...new Set(newArrivals.map(p => p.brand))];
const brandData = [
  { name: 'Nike', logo: 'https://images.unsplash.com/photo-1644338912375-f46319e7bf5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxOaWtlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹15,000+', rating: 5, url: 'https://www.nike.com' },
  { name: 'Adidas', logo: 'https://images.unsplash.com/photo-1555274175-75f4056dfd05?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxhZGlkYXN8ZW58MHx8fHwxNzU4MDI2ODQ4fDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,500 - ₹12,000+', rating: 4, url: 'https://www.adidas.com' },
  { name: 'Puma', logo: 'https://images.unsplash.com/photo-1633523154731-d131470565d7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwdW1hJTIwfGVufDB8fHx8MTc1ODExMjExNnww&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹10,000+', rating: 2, url: 'https://puma.com' },
  { name: 'Gucci', logo: 'https://images.unsplash.com/photo-1542841926-2591e033324f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxndWNjaSUyMGxvZ298ZW58MHx8fHwxNzU4MzM5NDUwfDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹35,000 - ₹1,00,000+', rating: 3, url: 'https://www.gucci.com' },
  { name: 'Reebok', logo: 'https://images.unsplash.com/photo-1700700736043-aa02d4678699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxSZWVib2slMjBsb2dvfGVufDB8fHx8MTc1ODExMTk0OHww&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹8,000+', rating: 3.5, url: 'https://www.reebok.com' },
  { name: 'New Balance', logo: 'https://images.unsplash.com/photo-1713471288083-d67cf693f448?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxOZXclMjBCYWxhbmNlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹15,000+', rating: 4.8, url: 'https://www.newbalance.com' },
  { name: 'Vans', logo: 'https://images.unsplash.com/photo-1652954708817-692efcbae8a3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxWYW5zJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹7,000+', rating: 4.3, url: 'https://www.vans.com' },
  { name: 'Skechers', logo: 'https://images.unsplash.com/photo-1594951934994-e74f8f413a40?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxza2VjaGVycyUyMGxvZ298ZW58MHx8fHwxNzU4MzM5NDUwfDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,500 - ₹8,000+', rating: 3.8, url: 'https://www.skechers.com' },
  { name: 'Woodland', logo: 'https://images.unsplash.com/photo-1619363539878-b11d2e1c9e88?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx3b29kbGFuZCUyMGxvZ298ZW58MHx8fHwxNzU4MzM5NDUwfDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹8,000+', rating: 4.0, url: 'https://www.woodlandworldwide.com' },
  { name: 'Asics', logo: 'https://images.unsplash.com/photo-1750816204148-5d02aff367cb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxBc2ljcyUyMGxvZ298ZW58MHx8fHwxNzU4MDE5NTc4fDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,500 - ₹15,000+', rating: 4.2, url: 'https://www.asics.com' },
  { name: 'Under Armour', logo: 'https://images.unsplash.com/photo-1599643478518-a78c86512a8a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHx1bmRlciUyMGFybW91ciUyMGxvZ298ZW58MHx8fHwxNzU4MzQwOTE1fDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹12,000+', rating: 4.5, url: 'https://www.underarmour.com' },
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

        <div className="mb-12 overflow-x-auto">
            <Table>
                <TableHeader>
                    <TableRow className="bg-yellow-500 hover:bg-yellow-500/90">
                        <TableHead className="font-bold text-black">Best Shoes Brand</TableHead>
                        <TableHead className="font-bold text-black text-center">LOGO</TableHead>
                        <TableHead className="font-bold text-black">Price Range (INR)</TableHead>
                        <TableHead className="font-bold text-black">Rating</TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {brandData.map((brand) => (
                        <TableRow key={brand.name}>
                            <TableCell className="font-medium">
                                <Link href={brand.url} target="_blank" rel="noopener noreferrer" className="hover:underline">
                                    {brand.name}
                                </Link>
                            </TableCell>
                            <TableCell className="flex justify-center items-center">
                                <div className="relative w-24 h-12">
                                <Image src={brand.logo} alt={`${brand.name} Logo`} fill className="object-contain" />
                                </div>
                            </TableCell>
                            <TableCell>{brand.priceRange}</TableCell>
                            <TableCell>
                                <div className="flex items-center gap-2">
                                    <StarRating rating={brand.rating} />
                                    <span className='w-12 text-left'>({brand.rating.toFixed(1)}/5)</span>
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
