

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
  { name: 'Nike', logo: 'https://img.logoipsum.com/310.svg', priceRange: '₹3,000 - ₹15,000+', rating: 4.5, ratingText: '4.5/5' },
  { name: 'Adidas', logo: 'https://img.logoipsum.com/284.svg', priceRange: '₹2,500 - ₹12,000+', rating: 4.5, ratingText: '4.5/5' },
  { name: 'Puma', logo: 'https://img.logoipsum.com/312.svg', priceRange: '₹2,000 - ₹10,000+', rating: 4.3, ratingText: '4.3/5' },
  { name: 'Gucci', logo: 'https://img.logoipsum.com/260.svg', priceRange: '₹35,000 - ₹1,00,000+', rating: 4.6, ratingText: '4.6/5' },
  { name: 'Reebok', logo: 'https://img.logoipsum.com/313.svg', priceRange: '₹2,000 - ₹8,000+', rating: 4.2, ratingText: '4.2/5' },
  { name: 'New Balance', logo: 'https://img.logoipsum.com/308.svg', priceRange: '₹3,000 - ₹15,000+', rating: 4.4, ratingText: '4.4/5' },
  { name: 'Vans', logo: 'https://img.logoipsum.com/324.svg', priceRange: '₹2,000 - ₹7,000+', rating: 4.3, ratingText: '4.3/5' },
  { name: 'Skechers', logo: 'https://img.logoipsum.com/243.svg', priceRange: '₹2,500 - ₹8,000+', rating: 4.3, ratingText: '4.3/5' },
  { name: 'Woodland', logo: 'https://img.logoipsum.com/255.svg', priceRange: '₹3,000 - ₹8,000+', rating: 4.0, ratingText: '4.0/5' },
  { name: 'Asics', logo: 'https://img.logoipsum.com/285.svg', priceRange: '₹3,500 - ₹15,000+', rating: 4.5, ratingText: '4.5/5' },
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
                            <TableCell className="font-medium">{brand.name}</TableCell>
                            <TableCell className="flex justify-center items-center">
                                <div className="relative w-24 h-12">
                                <Image src={brand.logo} alt={`${brand.name} Logo`} fill className="object-contain" />
                                </div>
                            </TableCell>
                            <TableCell>{brand.priceRange}</TableCell>
                            <TableCell className="flex items-center gap-2">
                                <span>{brand.ratingText}</span>
                                <StarRating rating={brand.rating} />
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
