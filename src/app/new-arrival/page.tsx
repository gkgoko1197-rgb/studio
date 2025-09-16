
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


const allProducts = [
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
    {
    id: 'adidas-ultraboost-22',
    brand: 'Adidas',
    name: 'Adidas Ultraboost 22',
    color: 'Core Black with Solar Red accents',
    price: '14,999',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/ultraboost/400/400',
    imageHint: 'adidas ultraboost',
    description: 'Premium running shoe with Boost cushioning for comfort and energy return.'
  },
  {
    id: 'adidas-stan-smith',
    brand: 'Adidas',
    name: 'Adidas Stan Smith',
    color: 'Cloud White with Green heel tab',
    price: '8,499',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/stansmith/400/400',
    imageHint: 'adidas stan smith',
    description: 'Classic lifestyle sneaker, minimalist design, versatile for daily wear.'
  },
  {
    id: 'adidas-nmd-r1',
    brand: 'Adidas',
    name: 'Adidas NMD_R1',
    color: 'Grey Three with Core Black and Solar Yellow highlights',
    price: '12,999',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/nmd/400/400',
    imageHint: 'adidas nmd',
    description: 'Streetwear sneaker with modern knit design and responsive midsole.'
  },
  {
    id: 'adidas-predator-accuracy',
    brand: 'Adidas',
    name: 'Adidas Predator Accuracy',
    color: 'Bright Red with White stripes',
    price: '10,499',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/predator/400/400',
    imageHint: 'adidas predator',
    description: 'Football/soccer shoe designed for precision, grip, and control.'
  },
  {
    id: 'adidas-terrex-swift-r3-gtx',
    brand: 'Adidas',
    name: 'Adidas Terrex Swift R3 GTX',
    color: 'Carbon Black with Blue details',
    price: '13,499',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/terrex/400/400',
    imageHint: 'adidas terrex',
    description: 'Durable outdoor hiking shoe with waterproof Gore-Tex lining.'
  },
  {
    id: 'nike-air-force-1-07',
    brand: 'Nike',
    name: 'Nike Air Force 1 ’07',
    color: 'Triple White (all white classic)',
    price: '8,999',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/airforce1/400/400',
    imageHint: 'nike air force',
    description: 'Timeless basketball-inspired sneaker, versatile for casual wear.'
  },
  {
    id: 'nike-air-max-270',
    brand: 'Nike',
    name: 'Nike Air Max 270',
    color: 'Black with University Red accents',
    price: '12,499',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/airmax270/400/400',
    imageHint: 'nike air max',
    description: 'Lifestyle sneaker with a large visible Air unit for soft cushioning.'
  },
  {
    id: 'nike-zoomx-vaporfly-next-2',
    brand: 'Nike',
    name: 'Nike ZoomX Vaporfly NEXT% 2',
    color: 'Bright Volt Green with White midsole',
    price: '19,999',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/vaporfly/400/400',
    imageHint: 'nike vaporfly',
    description: 'Elite running shoe designed for speed and marathon performance.'
  },
  {
    id: 'nike-dunk-low-retro',
    brand: 'Nike',
    name: 'Nike Dunk Low Retro',
    color: 'White base with Varsity Blue overlays',
    price: '9,499',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/dunklow/400/400',
    imageHint: 'nike dunk low',
    description: 'Popular streetwear sneaker, originally designed for basketball.'
  },
  {
    id: 'nike-pegasus-trail-4-gtx',
    brand: 'Nike',
    name: 'Nike Pegasus Trail 4 GTX',
    color: 'Black with Dark Smoke Grey and Blue details',
    price: '13,999',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/pegasus/400/400',
    imageHint: 'nike pegasus trail',
    description: 'Trail running shoe with waterproof Gore-Tex for outdoor adventures.'
  },
  {
    id: 'puma-rs-x3-puzzle',
    brand: 'Puma',
    name: 'Puma RS-X³ Puzzle',
    color: 'White with Multicolor overlays (Blue, Red, Yellow accents)',
    price: '8,499',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/pumarsx/400/400',
    imageHint: 'puma rsx',
    description: 'Chunky retro-inspired sneaker with bold design and extra comfort.'
  },
  {
    id: 'puma-future-rider-play-on',
    brand: 'Puma',
    name: 'Puma Future Rider Play On',
    color: 'Black base with Neon Green and Red details',
    price: '7,999',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/pumarider/400/400',
    imageHint: 'puma future rider',
    description: 'Lightweight street sneaker inspired by classic 80s running shoes.'
  },
  {
    id: 'puma-suede-classic-xxi',
    brand: 'Puma',
    name: 'Puma Suede Classic XXI',
    color: 'Forest Green with White sole and formstrip',
    price: '6,999',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/pumasuede/400/400',
    imageHint: 'puma suede',
    description: 'Iconic lifestyle sneaker with soft suede upper, casual and timeless.'
  },
  {
    id: 'puma-ultra-match-fg-ag',
    brand: 'Puma',
    name: 'Puma Ultra Match FG/AG',
    color: 'Fiery Orange with Black Puma logo',
    price: '9,499',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/pumaultra/400/400',
    imageHint: 'puma ultra match',
    description: 'Football shoe built for speed and agility on firm/astro grass.'
  },
  {
    id: 'puma-voyage-nitro-2',
    brand: 'Puma',
    name: 'Puma Voyage Nitro 2',
    color: 'Dark Navy with Lime Green accents',
    price: '11,499',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/pumavoyage/400/400',
    imageHint: 'puma voyage nitro',
    description: 'Trail running shoe with Nitro cushioning for comfort on rough terrain.'
  },
  {
    id: 'prada-cloudbust-thunder',
    brand: 'Prada',
    name: 'Prada Cloudbust Thunder',
    color: 'Black with White midsole',
    price: '69,999',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/pradacloudbust/400/400',
    imageHint: 'prada cloudbust',
    description: 'Bold futuristic sneaker with chunky sole and technical design.'
  },
  {
    id: 'prada-americas-cup-sneaker',
    brand: 'Prada',
    name: 'Prada America’s Cup Sneaker',
    color: 'White with Silver detailing',
    price: '55,999',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/pradacup/400/400',
    imageHint: 'prada americas cup',
    description: 'Iconic luxury sneaker originally designed for sailing, now a streetwear classic.'
  },
  {
    id: 'prada-monolith-loafer',
    brand: 'Prada',
    name: 'Prada Monolith Loafer',
    color: 'Polished Black leather',
    price: '74,999',
    rating: 5,
    imageUrl: 'https://picsum.photos/seed/pradamonolith/400/400',
    imageHint: 'prada monolith loafer',
    description: 'Statement leather loafer with oversized sole for a luxury-meets-street vibe.'
  },
  {
    id: 'prada-downtown-sneaker',
    brand: 'Prada',
    name: 'Prada Downtown Sneaker',
    color: 'White with Red Prada logo stripe',
    price: '62,499',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/pradadowntown/400/400',
    imageHint: 'prada downtown sneaker',
    description: 'Sleek low-top sneaker combining luxury and casual everyday style.'
  },
  {
    id: 'prada-wheel-nylon-high-top',
    brand: 'Prada',
    name: 'Prada Wheel Nylon High-Top',
    color: 'Black with White sole',
    price: '68,999',
    rating: 4,
    imageUrl: 'https://picsum.photos/seed/pradawheel/400/400',
    imageHint: 'prada high top',
    description: 'High-top sneaker crafted in nylon with thick rubber sole for modern streetwear.'
  }
];

const brands = [...new Set(allProducts.map(p => p.brand.startsWith('adidas') ? 'Adidas' : p.brand))];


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
                className="object-cover w-full h-full"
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

export default function NewArrivalPage() {
    const [selectedBrands, setSelectedBrands] = useState<Record<string, boolean>>({});

    const handleBrandFilterChange = (brand: string, checked: boolean) => {
        setSelectedBrands(prev => ({...prev, [brand]: checked}));
    };

    const filteredProducts = allProducts.filter(product => {
        const selected = Object.keys(selectedBrands).filter(b => selectedBrands[b]);
        if (selected.length === 0) return true;
        const productBrand = product.brand.startsWith('adidas') ? 'Adidas' : product.brand;
        return selected.includes(productBrand);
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

    