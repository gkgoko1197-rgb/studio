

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
    imageUrl: 'https://images.unsplash.com/photo-1534211269469-314ffbac5b34?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxhbmltYWwlMjBwcmludCUyMHNob2V8ZW58MHx8fHwxNzU4MDIxODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'animal print shoe',
  },
  {
    id: 'air-jordan-1-low-se',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 LOW SE',
    color: 'OIL GREY/WHITE-CAVE STONE-ARCTI...',
    price: '11,495',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1580894529572-79b20170f355?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxtdWx0aWNvbG9yJTIwc25lYWtlcnxlbnwwfHx8fDE3NTgwMjE4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'multicolor sneaker',
  },
  {
    id: 'air-jordan-1-low',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 LOW',
    color: 'SAIL/DEEP ROYAL BLUE-STADIUM...',
    price: '8,995',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1724921195452-7b41ada6256d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxjb2xvcmZ1bCUyMHNuZWFrZXJ8ZW58MHx8fHwxNzU4MDIxODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'colorful sneaker',
  },
  {
    id: 'air-jordan-1-mid',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 MID',
    color: 'BLACK/STARFISH-WHITE-SAIL',
    price: '11,495',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1728637690618-6f3fc7d7d015?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8YmFza2V0YmFsbCUyMHNob2V8ZW58MHx8fHwxNzU4MDEzNTQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'basketball shoe',
  },
  {
    id: 'adidas-ultraboost-22',
    brand: 'Adidas',
    name: 'Adidas Ultraboost 22',
    color: 'Core Black with Solar Red accents',
    price: '14,999',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1517452825680-cb26a85d7215?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxhZGlkYXMlMjB1bHRyYWJvb3N0fGVufDB8fHx8MTc1ODAyMTg0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1576707179422-784a2a841426?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8YWRpZGFzJTIwc3RhbiUyMHNtaXRofGVufDB8fHx8MTc1ODAyMTg0OHww&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1639572604550-7b958a14eaa9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxhZGlkYXMlMjBubWR8ZW58MHx8fHwxNzU4MDIxODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1589178698744-b0c65639636e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxhZGlkYXMlMjBwcmVkYXRvcnxlbnwwfHx8fDE3NTgwMjE4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1586021924063-4aa1c5080c33?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxhZGlkYXMlMjB0ZXJyZXh8ZW58MHx8fHwxNzU4MDIxODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'adidas terrex',
    description: 'Durable outdoor hiking shoe with waterproof Gore-Tex lining.'
  },
   {
    id: 'adidas-gazelle',
    brand: 'Adidas',
    name: 'Adidas Gazelle',
    color: 'Collegiate Green with White stripes',
    price: '7,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1729122309374-c16dd6ed8c81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxhZGlkYXMlMjBnYXplbGxlfGVufDB8fHx8MTc1ODAyNDkyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'adidas gazelle',
    description: 'Retro-inspired suede sneaker, lightweight and stylish for daily wear.'
  },
  {
    id: 'adidas-forum-low',
    brand: 'Adidas',
    name: 'Adidas Forum Low',
    color: 'Cloud White with Blue accents',
    price: '9,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1558917622-a5df5c5118a0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxhZGlkYXMlMjBmb3J1bSUyMGxvd3xlbnwwfHx8fDE3NTgwMjQ5MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'adidas forum low',
    description: '80s basketball classic reimagined with modern comfort.'
  },
  {
    id: 'adidas-yeezy-boost-350-v2',
    brand: 'Adidas',
    name: 'Adidas Yeezy Boost 350 V2',
    color: 'Light Beige with Grey tint',
    price: '21,999',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1501803294363-0c7199756920?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxhZGlkYXMlMjB5ZWV6eSUyMGJvb3N0fGVufDB8fHx8MTc1ODAyNDkyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'adidas yeezy boost',
    description: 'Iconic lifestyle sneaker designed with Primeknit and Boost sole.'
  },
  {
    id: 'adidas-ozweego',
    brand: 'Adidas',
    name: 'Adidas OZWEEGO',
    color: 'Black with Neon Green highlights',
    price: '10,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1656849425463-aaa9f77bddd4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8YWRpZGFzJTIwb3p3ZWVnb3xlbnwwfHx8fDE3NTgwMjQ5MjN8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'adidas ozweego',
    description: 'Chunky sneaker with futuristic design and Adiprene cushioning.'
  },
  {
    id: 'adidas-adilette-slides',
    brand: 'Adidas',
    name: 'Adidas Adilette Slides',
    color: 'Navy Blue with White stripes',
    price: '3,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1518002171953-a080ee817e1f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8YWRpZGFzJTIwYWRpbGV0dGUlMjBzbGlkZXN8ZW58MHx8fHwxNzU4MDI0OTI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'adidas adilette slides',
    description: 'Casual slip-on slides, simple yet iconic.'
  },
  {
    id: 'nike-air-force-1-07',
    brand: 'Nike',
    name: 'Nike Air Force 1 ’07',
    color: 'Triple White (all white classic)',
    price: '8,999',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1636718281370-b5e3f51a5af2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxuaWtlJTIwYWlyJTIwZm9yY2V8ZW58MHx8fHwxNzU4MDIxODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1660633777105-9521b3757393?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxuaWtlJTIwYWlyJTIwbWF4fGVufDB8fHx8MTc1ODAyMTg0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1739138054456-0aca1b90e4a9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxuaWtlJTIwdmFwb3JmbHl8ZW58MHx8fHwxNzU4MDIxODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1592962879424-fab5e296b7d9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxuaWtlJTIwZHVuayUyMGxvd3xlbnwwfHx8fDE3NTgwMjE4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1711466084162-a2d716817c81?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxuaWtlJTIwcGVnYXN1cyUyMHRyYWlsfGVufDB8fHx8MTc1ODAyMTg0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'nike pegasus trail',
    description: 'Trail running shoe with waterproof Gore-Tex for outdoor adventures.'
  },
  {
    id: 'nike-blazer-mid-77-vintage',
    brand: 'Nike',
    name: 'Nike Blazer Mid ’77 Vintage',
    color: 'White with Black swoosh',
    price: '8,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1596727673606-500a903fb8e2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxuaWtlJTIwYmxhemVyfGVufDB8fHx8MTc1ODAyNDkyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'nike blazer',
    description: 'Retro basketball sneaker with old-school vibe and suede details.'
  },
  {
    id: 'nike-air-jordan-1-mid-new',
    brand: 'Nike',
    name: 'Nike Air Jordan 1 Mid',
    color: 'Red/Black/White (Chicago edition)',
    price: '13,999',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1750421594839-ea84df211512?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8YWlyJTIwam9yZGFuJTIwMSUyMG1pZHxlbnwwfHx8fDE3NTgwMjQ5MjR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'air jordan 1 mid',
    description: 'Iconic Jordan sneaker blending style and basketball heritage.'
  },
  {
    id: 'nike-react-infinity-run-flyknit-3',
    brand: 'Nike',
    name: 'Nike React Infinity Run Flyknit 3',
    color: 'White with Orange accents',
    price: '14,499',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1739132268718-53d64165d29a?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxuaWtlJTIwcnVubmluZyUyMHNob2V8ZW58MHx8fHwxNzU4MDI0OTIzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'nike running shoe',
    description: 'High-performance running shoe with React foam cushioning.'
  },
  {
    id: 'nike-air-max-90',
    brand: 'Nike',
    name: 'Nike Air Max 90',
    color: 'Grey with Infrared highlights',
    price: '10,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1603036050855-0d77c10e1eb2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxuaWtlJTIwYWlyJTIwbWF4JTIwOTB8ZW58MHx8fHwxNzU4MDI0OTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'nike air max 90',
    description: 'Classic lifestyle runner with visible Air unit and timeless design.'
  },
  {
    id: 'nike-lebron-witness-7',
    brand: 'Nike',
    name: 'Nike LeBron Witness 7',
    color: 'Black with Gold details',
    price: '11,499',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1617813255749-1e03c33c718e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxuaWtlJTIwbGVicm9uJTIwc2hvZXxlbnwwfHx8fDE3NTgwMjQ5MjV8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'nike lebron shoe',
    description: 'Basketball shoe built for speed, power, and lightweight stability.'
  },
  {
    id: 'puma-rs-x3-puzzle',
    brand: 'Puma',
    name: 'Puma RS-X³ Puzzle',
    color: 'White with Multicolor overlays (Blue, Red, Yellow accents)',
    price: '8,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8c2hvZXMlMjB8ZW58MHx8fHwxNzU4MDI1MTY1fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1589705871144-28789357cd30?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwdW1hJTIwZnV0dXJlJTIwcmlkZXJ8ZW58MHx8fHwxNzU4MDI0OTI1fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1704949871220-3f4f4488623e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxwdW1hJTIwc3VlZGV8ZW58MHx8fHwxNzU4MDIxODQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1702569801740-478e819df85f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8cHVtYSUyMHVsdHJhJTIwbWF0Y2h8ZW58MHx8fHwxNzU4MDIxODQ4fDA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1716796446243-47cf9bb29428?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxwdW1hJTIwdm95YWdlJTIwbml0cm98ZW58MHx8fHwxNzU4MDIxODQ3fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'puma voyage nitro',
    description: 'Trail running shoe with Nitro cushioning for comfort on rough terrain.'
  },
  {
    id: 'puma-cali-star',
    brand: 'Puma',
    name: 'Puma Cali Star',
    color: 'White with Gold logo details',
    price: '7,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1655476546240-d25fcff696bf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw2fHxwdW1hJTIwY2FsaSUyMHNuZWFrZXJ8ZW58MHx8fHwxNzU4MDI0OTI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'puma cali sneaker',
    description: 'Casual sneaker with clean leather look, inspired by California vibes.'
  },
  {
    id: 'puma-mb-02-basketball',
    brand: 'Puma',
    name: 'Puma MB.02 Basketball',
    color: 'Purple with Red accents',
    price: '12,999',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1615204318936-5fb910ff2de3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwdW1hJTIwYmFza2V0YmFsbCUyMHNob2V8ZW58MHx8fHwxNzU4MDI0OTI0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'puma basketball shoe',
    description: 'LaMelo Ball’s signature basketball shoe with bold futuristic style.'
  },
  {
    id: 'puma-smash-v2',
    brand: 'Puma',
    name: 'Puma Smash v2',
    color: 'Navy Blue with White formstrip',
    price: '4,999',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1602504968646-5e26fd0725d4?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxwdW1hJTIwc21hc2glMjBzaG9lfGVufDB8fHx8MTc1ODAyNDkyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'puma smash shoe',
    description: 'Everyday lifestyle sneaker with suede finish and simple design.'
  },
  {
    id: 'puma-deviate-nitro-2',
    brand: 'Puma',
    name: 'Puma Deviate Nitro 2',
    color: 'Bright Orange with Black details',
    price: '13,499',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1715693754047-4c0b56576495?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwdW1hJTIwcnVubmluZyUyMHNob2V8ZW58MHx8fHwxNzU4MDI0OTI2fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'puma running shoe',
    description: 'Performance running shoe with responsive Nitro foam.'
  },
  {
    id: 'puma-future-z-1-4-fg-ag',
    brand: 'Puma',
    name: 'Puma Future Z 1.4 FG/AG',
    color: 'Yellow with Black accents',
    price: '15,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1551224197-50f10009befa?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxwdW1hJTIwZm9vdGJhbGwlMjBib290fGVufDB8fHx8MTc1ODAyNDkyNHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'puma football boot',
    description: 'High-tech football boot built for agility and control.'
  },
  {
    id: 'prada-cloudbust-thunder',
    brand: 'Prada',
    name: 'Prada Cloudbust Thunder',
    color: 'Black with White midsole',
    price: '69,999',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1726323190035-f8e4dca4f6bd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxwcmFkYSUyMGNsb3VkYnVzdHxlbnwwfHx8fDE3NTgwMjE4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1708073136249-2cdd02393a6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxwcmFkYSUyMGFtZXJpY2FzJTIwY3VwfGVufDB8fHx8MTc1ODAyMTg0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1757762632951-4a47f19590e8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxwcmFkYSUyMG1vbm9saXRoJTIwbG9hZmVyfGVufDB8fHx8MTc1ODAyMTg0N3ww&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1517553671890-501b4f29ea61?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw4fHxwcmFkYSUyMGRvd250b3duJTIwc25lYWtlcnxlbnwwfHx8fDE3NTgwMjE4NDd8MA&ixlib=rb-4.1.0&q=80&w=1080',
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
    imageUrl: 'https://images.unsplash.com/photo-1529810313688-44ea1c2d81d3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNHx8c2hvZXN8ZW58MHx8fHwxNzU4MDIyNDM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'prada high top',
    description: 'High-top sneaker crafted in nylon with thick rubber sole for modern streetwear.'
  },
  {
    id: 'prada-linea-rossa-runner',
    brand: 'Prada',
    name: 'Prada Linea Rossa Runner',
    color: 'Grey with Red Prada stripe',
    price: '65,999',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwcmFkYSUyMHJ1bm5lciUyMHNob2V8ZW58MHx8fHwxNzU4MzIxNTI4fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'prada runner shoe',
    description: 'Sporty yet luxury sneaker from the Linea Rossa collection.'
  },
  {
    id: 'prada-downtown-high-top',
    brand: 'Prada',
    name: 'Prada Downtown High-Top',
    color: 'White with Black details',
    price: '72,999',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1562183241-b937e95585b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwcmFkYSUyMGhpZ2glMjB0b3AlMjBzaG9lfGVufDB8fHx8MTc1ODMyMTUyOHww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'prada high top shoe',
    description: 'Luxury high-top sneaker for urban streetwear styling.'
  },
  {
    id: 'prada-slip-on-leather-sneaker',
    brand: 'Prada',
    name: 'Prada Slip-On Leather Sneaker',
    color: 'Polished Black',
    price: '66,499',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1608231387042-89d0ac72c839?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwcmFkYSUyMHNsaXBvbiUyMHNob2V8ZW58MHx8fHwxNzU4MzI4MjYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'prada slipon shoe',
    description: 'Minimal luxury slip-on crafted in fine Italian leather.'
  },
  {
    id: 'prada-technical-knit-sneaker',
    brand: 'Prada',
    name: 'Prada Technical Knit Sneaker',
    color: 'White with Grey detailing',
    price: '70,499',
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1543508282-6c1f427f732f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwcmFkYSUyMGtuaXQlMjBzaG9lfGVufDB8fHx8MTc1ODMyODI2M3ww&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'prada knit shoe',
    description: 'Futuristic sneaker with flexible knit upper and thick rubber sole.'
  },
  {
    id: 'prada-derby-lace-up-shoe',
    brand: 'Prada',
    name: 'Prada Derby Lace-Up Shoe',
    color: 'Glossy Black',
    price: '78,999',
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1549497531-64f19541a547?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxwcmFkYSUyMGxhY2V1cCUyMHNob2V8ZW58MHx8fHwxNzU4MzI4MjYzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'prada laceup shoe',
    description: 'Formal-meets-street shoe crafted in premium leather with chunky sole.'
  }
];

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
                  <Image src="https://images.unsplash.com/photo-1636228886328-361b1472358f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8bWFsZSUyMG1vZGVsJTIwZmFzaGlvbnxlbnwwfHx8fDE3NTgwMjM2MDR8MA&ixlib=rb-4.1.0&q=80&w=1080" alt="Men's Fashion" fill className="object-cover" data-ai-hint="male model fashion" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent flex items-end justify-center p-4">
                    <h3 className="text-white font-bold text-2xl">MEN</h3>
                  </div>
                </div>
                <div className="relative aspect-[3/4] overflow-hidden rounded-lg">
                  <Image src="https://images.unsplash.com/photo-1639676758076-4b2438fb65f1?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw5fHxmZW1hbGUlMjBtb2RlbCUyMGZhc2hpb258ZW58MHx8fHwxNzU4MDIzNjA0fDA&ixlib=rb-4.1.0&q=80&w=1080" alt="Women's Fashion" fill className="object-cover" data-ai-hint="female model fashion" />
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


    

    


