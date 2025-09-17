import data from './placeholder-images.json';

export type ImagePlaceholder = {
  id: string;
  description: string;
  imageUrl: string;
  imageHint: string;
};

export const PlaceHolderImages: ImagePlaceholder[] = [
    {
      "id": "shoe-1",
      "description": "A pair of modern sneakers.",
      "imageUrl": "https://images.unsplash.com/photo-1739132268693-8ba353f0959c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwzfHxicmlnaHQlMjBzaG9lfGVufDB8fHx8MTc1ODAxMzY0MHww&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "bright shoe"
    },
    {
      "id": "shoe-2",
      "description": "Close up of a running shoe.",
      "imageUrl": "https://images.unsplash.com/photo-1562255510-9efec03296c8?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw1fHxjb2xvcmZ1bCUyMHNob2V8ZW58MHx8fHwxNzU4MDEzNjQwfDA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "colorful shoe"
    },
    {
      "id": "shoe-3",
      "description": "A person wearing stylish sneakers.",
      "imageUrl": "https://images.unsplash.com/photo-1741783873370-0aa88947c15f?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHw0fHxzdHlsaXNoJTIwc25lYWtlcnxlbnwwfHx8fDE3NTgwMTM1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "stylish sneaker"
    },
    {
      "id": "shoe-4",
      "description": "A pair of basketball shoes.",
      "imageUrl": "https://images.unsplash.com/photo-1623816874982-aab879ea7073?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3NDE5ODJ8MHwxfHNlYXJjaHwyfHxiYXNrZXRiYWxsJTIwc2hvZXxlbnwwfHx8fDE3NTgwMTM1NDh8MA&ixlib=rb-4.1.0&q=80&w=1080",
      "imageHint": "basketball shoe"
    }
  ];
