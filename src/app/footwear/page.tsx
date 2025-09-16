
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
import { Plus } from 'lucide-react';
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


const products = [
  {
    brand: 'adidas Originals',
    name: 'SAMBA OG',
    color: 'DARK BROWN/OFF WHITE/GUM',
    price: '13,999',
    imageUrl: 'https://images.unsplash.com/photo-1698278138023-4b3ea545369c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzbmltYWwlMjBwcmludCUyMHNob2V8ZW58MHx8fHwxNzU4MDMyNzYxfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'animal print shoe',
  },
  {
    brand: 'Jordan',
    name: 'AIR JORDAN 1 LOW SE',
    color: 'OIL GREY/WHITE-CAVE STONE-ARCTI...',
    price: '11,495',
    imageUrl: 'https://images.unsplash.com/photo-1709421115137-33a7266a4f5f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxtdWx0aWNvbG9yJTIwc25lYWtlcnxlbnwwfHx8fDE3NTgwMzI4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'multicolor sneaker',
  },
  {
    brand: 'Jordan',
    name: 'AIR JORDAN 1 LOW',
    color: 'SAIL/DEEP ROYAL BLUE-STADIUM...',
    price: '8,995',
    imageUrl: 'https://images.unsplash.com/photo-1709421115591-5a82a71ae813?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxtdWx0aWNvbG9yJTIwc25lYWtlcnxlbnwwfHx8fDE3NTgwMzI4NDN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'colorful sneaker',
  },
  {
    brand: 'Jordan',
    name: 'AIR JORDAN 1 MID',
    color: 'BLACK/STARFISH-WHITE-SAIL',
    price: '11,495',
    imageUrl: 'https://images.unsplash.com/photo-1623816874982-aab879ea7073?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxiYXNrZXRiYWxsJTIwc2hvZXxlbnwwfHx8fDE3NTgwMTM1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'basketball shoe',
  },
];

const FilterDropdown = ({ title, items }: { title: string; items: string[] }) => {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="outline" className="bg-white text-black border-gray-300">{title}</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56 bg-white">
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

export default function FootwearPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
    <Header />
    <div className="bg-white text-black">
      <div className="container mx-auto px-4 py-8">
        <div className="text-sm text-gray-500 mb-2">
            <Link href="/" className="hover:underline">Home</Link>
             / 
            <span className="font-medium">Footwear For Men & Women</span>
        </div>
        <h1 className="text-3xl font-bold tracking-wider mb-8">FOOTWEAR FOR MEN & WOMEN</h1>

        <div className="flex flex-wrap items-center gap-4 mb-8">
          <div className="flex flex-wrap gap-4">
            <FilterDropdown title="Shoe Size (UK)" items={["6", "7", "8", "9", "10", "11"]} />
            <FilterDropdown title="Brand" items={["adidas Originals", "Jordan", "Nike"]} />
            <FilterDropdown title="Franchise" items={["Samba", "Air Jordan 1", "Air Force 1"]} />
            <FilterDropdown title="Color" items={["Black", "White", "Red", "Blue", "Green"]} />
            <FilterDropdown title="Gender" items={["Men", "Women", "Unisex"]} />
            <FilterDropdown title="Price" items={["Under ₹10,000", "₹10,000 - ₹15,000", "Over ₹15,000"]} />
            <FilterDropdown title="Product type" items={["Sneakers", "Running", "Basketball"]} />
          </div>
          <div className="flex items-center gap-2 ml-auto">
            <span className="text-sm font-medium">Sort by:</span>
            <Select defaultValue="featured">
              <SelectTrigger className="w-[180px] bg-white border-gray-300">
                <SelectValue placeholder="Featured" />
              </SelectTrigger>
              <SelectContent className="bg-white">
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
            <Card key={product.name} className="bg-white border-gray-200 overflow-hidden group">
              <CardContent className="p-0 relative">
                <div className="aspect-square bg-gray-100 flex items-center justify-center">
                    <Image
                    src={product.imageUrl}
                    alt={product.name}
                    width={400}
                    height={400}
                    className="object-contain w-full h-full p-4"
                    data-ai-hint={product.imageHint}
                    />
                </div>
                <Button variant="ghost" size="icon" className="absolute top-2 right-2 bg-gray-900/50 text-white hover:bg-gray-900 h-8 w-8">
                    <Plus className="h-5 w-5" />
                </Button>
              </CardContent>
              <div className="p-4">
                <p className="text-sm text-gray-600">{product.brand}</p>
                <h3 className="font-bold text-lg">{product.name}</h3>
                <p className="text-sm text-gray-500 truncate">{product.color}</p>
                <p className="font-bold mt-2">₹{product.price}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>
    </div>
    <Footer />
    </div>
  );
}
