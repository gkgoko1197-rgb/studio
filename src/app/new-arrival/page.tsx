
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
    { name: 'Nike', logo: 'https://images.unsplash.com/photo-1644338912375-f46319e7bf5e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxOaWtlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹15,000+', rating: 5.0 },
    { name: 'Adidas', logo: 'https://images.unsplash.com/photo-1624196742995-fe4ec25be0a5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxBZGlkYXMlMjBsb2dvfGVufDB8fHx8MTc1ODExMzg1OXww&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,500 - ₹12,000+', rating: 4.0 },
    { name: 'Puma', logo: 'https://images.unsplash.com/photo-1740307952247-9965fe193da1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxQdW1hJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹10,000+', rating: 2.0 },
    { name: 'Gucci', logo: 'https://images.unsplash.com/photo-1601757584452-afeecd9426e5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxHdWNjaSUyMGxvZ298ZW58MHx8fHwxNzU4MTEzODU5fDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹35,000 - ₹1,00,000+', rating: 3.0 },
    { name: 'Reebok', logo: 'https://images.unsplash.com/photo-1700700736043-aa02d4678699?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxSZWVib2slMjBsb2dvfGVufDB8fHx8MTc1ODExMTk0OHww&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹8,000+', rating: 3.5 },
    { name: 'New Balance', logo: 'https://images.unsplash.com/photo-1628760584600-6c31148991e9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxOZXclMjBCYWxhbmNlJTIwbG9nb3xlbnwwfHx8fDE3NTgwMTk1Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹15,000+', rating: 4.8 },
    { name: 'Vans', logo: 'https://images.unsplash.com/photo-1554260570-3d816b83f941?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxWYW5zJTIwbG9nb3xlbnwwfHx8fDE3NTgxMTM4NTl8MA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,000 - ₹7,000+', rating: 4.3 },
    { name: 'Skechers', logo: 'https://images.unsplash.com/photo-1568270932963-2d73682e243f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxTa2VjaGVycyUyMGxvZ298ZW58MHx8fHwxNzU4MTEzODYwfDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹2,500 - ₹8,000+', rating: 3.8 },
    { name: 'Woodland', logo: 'https://images.unsplash.com/photo-1734483671991-a43c37e16d67?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxXb29kbGFuZCUyMGxvZ298ZW58MHx8fHwxNzU4MTEzODU5fDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹8,000+', rating: 4.0 },
    { name: 'Asics', logo: 'https://images.unsplash.com/photo-1641175177514-aa58e2b06d06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8QXNpY3MlMjBsb2dvfGVufDB8fHx8MTc1ODAxOTU3OHww&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,500 - ₹15,000+', rating: 4.2 },
    { name: 'Under Armour', logo: 'https://images.unsplash.com/photo-1732118535748-4692e075a04a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxVbmRlciUyMEFybW91ciUyMGxvZ298ZW58MHx8fHwxNzU4MTEzODYwfDA&ixlib=rb-4.1.0&q=80&w=1080', priceRange: '₹3,000 - ₹12,000+', rating: 4.5 },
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
            <h2 className="text-2xl font-bold text-center mb-6 bg-white text-black p-4 uppercase">BEST SHOES BRAND</h2>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead className="w-1/4 text-center">BRAND</TableHead>
                  <TableHead className="w-1/4 text-center">Price Range (INR)</TableHead>
                  <TableHead className="w-1/4 text-center">Rating</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {brandData.map((brand) => (
                  <TableRow key={brand.name}>
                    <TableCell className="font-medium text-center flex justify-center items-center">
                        <div className="relative w-16 h-16 bg-muted rounded-full flex items-center justify-center p-2 overflow-hidden">
                            <Image src={brand.logo} alt={`${brand.name} logo`} fill className="object-cover" data-ai-hint={`${brand.name} logo`} />
                        </div>
                    </TableCell>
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
        </div>
          <div className="mb-12 bg-white text-black py-12 border-t border-b border-black">
            <div className="container mx-auto px-4">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
                    <div className="space-y-4">
                        <h3 className="font-bold text-red-500">VIEW ALL</h3>
                        <ul className="space-y-2">
                            <li><Link href="/footwear?category=men" className="hover:underline">MEN</Link></li>
                            <li><Link href="/footwear?category=women" className="hover:underline">WOMEN</Link></li>
                        </ul>
                    </div>
                    <div className="space-y-4">
                        <h3 className="font-bold text-red-500">VIEW ALL BRANDS</h3>
                        <ul className="space-y-2">
                            <li><Link href="#" className="hover:underline">REPRESENT</Link></li>
                            <li><Link href="#" className="hover:underline">CARHARTT</Link></li>
                            <li><Link href="#" className="hover:underline">ALMOST GODS</Link></li>
                            <li><Link href="#" className="hover:underline">FDMTL</Link></li>
                            <li><Link href="#" className="hover:underline">SUPERKICKS</Link></li>
                            <li><Link href="#" className="hover:underline">SPORTY & RICH</Link></li>
                            <li><Link href="#" className="hover:underline">EDWIN</Link></li>
                            <li><Link href="#" className="hover:underline">PATTA</Link></li>
                            <li><Link href="#" className="hover:underline">JAYWALKING</Link></li>
                        </ul>
                    </div>
                    <div className="relative">
                        <Image src="https://images.unsplash.com/photo-1669575903350-9a349b411810?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxtYW4lMjBmYXNoaW9ufGVufDB8fHx8MTc1ODExNDYzMnww&ixlib=rb-4.1.0&q=80&w=1080" alt="Men's Fashion" width={400} height={500} className="object-cover w-full h-full rounded-lg" data-ai-hint="man fashion" />
                        <div className="absolute inset-0 bg-black/30 flex items-end justify-center p-4">
                            <h3 className="text-white font-bold text-2xl">MEN</h3>
                        </div>
                    </div>
                    <div className="relative">
                        <Image src="https://images.unsplash.com/photo-1571513800374-df1bbe650e56?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHx3b21hbiUyMGZhc2hpb258ZW58MHx8fHwxNzU4MTE0NjMyfDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Women's Fashion" width={400} height={500} className="object-cover w-full h-full rounded-lg" data-ai-hint="woman fashion" />
                        <div className="absolute inset-0 bg-black/30 flex items-end justify-center p-4">
                            <h3 className="text-white font-bold text-2xl">WOMEN</h3>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        <div className="container mx-auto px-4 py-8">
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
