
export type Product = {
  id: string;
  brand: string;
  name: string;
  color: string;
  price: number;
  rating: number;
  imageUrl: string;
  imageHint: string;
  description: string;
  availableColors: string[];
  availableSizes: string[];
};

export const newArrivals: Product[] = [
  {
    id: 'air-jordan-1-low-se',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 LOW SE',
    color: 'OIL GREY/WHITE-CAVE STONE-ARCTI...',
    price: 11495,
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1676951575453-a62957ae4559?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxncmV5JTIwam9yZGFuJTIwc2hvZXxlbnwwfHx8fDE3NTgwOTE4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'grey jordan shoe',
    description: 'Inspired by the original that debuted in 1985, the Air Jordan 1 Low offers a clean, classic look that\'s familiar yet always fresh.',
    availableColors: ['#808080', '#FFFFFF', '#A9A9A9'],
    availableSizes: ['7', '8', '9', '10', '11'],
  },
  {
    id: 'air-jordan-1-mid',
    brand: 'Jordan',
    name: 'AIR JORDAN 1 MID',
    color: 'BLACK/STARFISH-WHITE-SAIL',
    price: 11495,
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1595909236612-9fd30b476365?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMHx8b3JhbmdlJTIwam9yZGFuJTIwc2hvZXxlbnwwfHx8fDE3NTgwOTE4ODR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'orange jordan shoe',
    description: 'The Air Jordan 1 Mid shoe is inspired by the first AJ1, offering fans of Jordan retros a chance to follow in the footsteps of greatness.',
    availableColors: ['#000000', '#FFA500', '#FFFFFF'],
    availableSizes: ['8', '9', '10', '11', '12', '13'],
  },
  {
    id: 'adidas-ultraboost-22',
    brand: 'Adidas',
    name: 'Adidas Ultraboost 22',
    color: 'Core Black with Solar Red accents',
    price: 14999,
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxMXx8c2hvZXN8ZW58MHx8fHwxNzU4MDIyNDM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'adidas ultraboost',
    description: 'Premium running shoe with Boost cushioning for comfort and energy return.',
    availableColors: ['#000000', '#FF0000', '#FFFFFF'],
    availableSizes: ['7', '8', '9', '10', '11', '12'],
  },
  {
    id: 'nike-dunk-low-retro',
    brand: 'Nike',
    name: 'Nike Dunk Low Retro',
    color: 'White base with Varsity Blue overlays',
    price: 9499,
    rating: 4,
    imageUrl: 'https://images.unsplash.com/photo-1623684225794-a8f1f5037f5c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxfHxuaWtlJTIwZHVuayUyMGxvd3xlbnwwfHx8fDE3NTgxMDg3MzJ8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'nike dunk low',
    description: 'Popular streetwear sneaker, originally designed for basketball.',
    availableColors: ['#FFFFFF', '#0000CD', '#000000'],
    availableSizes: ['7', '8', '9', '10', '11', '12'],
  },
  {
    id: 'nike-zoomx-vaporfly-next-2',
    brand: 'Nike',
    name: 'Nike ZoomX Vaporfly NEXT% 2',
    color: 'Bright Volt Green with White midsole',
    price: 19999,
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1511556532299-8f662fc26c06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8c2hvZXN8ZW58MHx8fHwxNzU4MDIyNDM0fDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'nike vaporfly',
    description: 'Elite running shoe designed for speed and marathon performance.',
    availableColors: ['#ADFF2F', '#FFFFFF', '#000000'],
    availableSizes: ['8', '9', '10', '11'],
  },
  {
    id: 'prada-cloudbust-thunder',
    brand: 'Prada',
    name: 'Prada Cloudbust Thunder',
    color: 'Black with White midsole',
    price: 69999,
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1574565083763-40de4ea4cd9b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwxNXx8bG92YSUyMHNob2V8ZW58MHx8fHwxNzU4MTEwMDQzfDA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'prada sneaker',
    description: 'Bold futuristic sneaker with chunky sole and technical design.',
    availableColors: ['#000000', '#FFFFFF'],
    availableSizes: ['7', '8', '9', '10'],
  },
  {
    id: 'prada-downtown-high-top',
    brand: 'Prada',
    name: 'Prada Downtown High-Top',
    color: 'White with Black details',
    price: 72999,
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1584590069631-1c180f90a54c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw3fHxhbGwlMjBzaG9lc3xlbnwwfHx8fDE3NTgxMDk2Nzl8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'female shoes',
    description: 'Luxury high-top sneaker for urban streetwear styling.',
    availableColors: ['#FFFFFF', '#000000'],
    availableSizes: ['8', '9', '10', '11', '12'],
  },
  {
    id: 'prada-technical-knit-sneaker',
    brand: 'Prada',
    name: 'Prada Technical Knit Sneaker',
    color: 'White with Grey detailing',
    price: 70499,
    rating: 5,
    imageUrl: 'https://images.unsplash.com/photo-1560769629-975ec94e6a86?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxzaG9lc3xlbnwwfHx8fDE3NTgwMjI0MzR8MA&ixlib=rb-4.1.0&q=80&w=1080',
    imageHint: 'prada sneaker',
    description: 'Futuristic sneaker with flexible knit upper and thick rubber sole.',
    availableColors: ['#FFFFFF', '#808080'],
    availableSizes: ['7', '8', '9', '10'],
  }
];
