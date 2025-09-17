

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
import { allProducts } from '@/lib/products';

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

const ProductCard = ({ product }: { product: typeof allProducts[0] }) => {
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
                className="object-cover w-full h-full rounded-md"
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
            <p className="font-bold mt-2">₹{product.price.toLocaleString()}</p>
            </div>
        </Card>
        </Link>
    )
}

export default function NewArrivalPage() {
    const [selectedBrands, setSelectedBrands] = useState<Record<string, boolean>>({});

    const handleBrandFilterChange = (brand: string, checked: boolean) => {
        setSelectedBrands(prev => ({...prev, [brand]: checked}));
    };

    const activeBrands = Object.keys(selectedBrands).filter(b => selectedBrands[b]);

    const filteredProducts = allProducts.filter(product => {
        if (activeBrands.length === 0) return true;
        const productBrand = product.brand.toLowerCase().includes('adidas') ? 'Adidas' : product.brand;
        return activeBrands.includes(productBrand);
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
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
}
