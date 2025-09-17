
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
      "imageUrl": "/images/hero-shoe-1.jpg",
      "imageHint": "bright shoe"
    },
    {
      "id": "shoe-2",
      "description": "Close up of a running shoe.",
      "imageUrl": "/images/hero-shoe-2.jpg",
      "imageHint": "colorful shoe"
    },
    {
      "id": "shoe-3",
      "description": "A person wearing stylish sneakers.",
      "imageUrl": "/images/hero-shoe-3.jpg",
      "imageHint": "stylish sneaker"
    },
    {
      "id": "shoe-4",
      "description": "A pair of basketball shoes.",
      "imageUrl": "/images/hero-shoe-4.jpg",
      "imageHint": "basketball shoe"
    }
  ];
