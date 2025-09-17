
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
      "imageUrl": "https://images.unsplash.com/photo-1542291026-7eec264c27ff?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80",
      "imageHint": "bright shoe"
    },
    {
      "id": "shoe-2",
      "description": "Close up of a running shoe.",
      "imageUrl": "https://images.unsplash.com/photo-1595950653106-60904f39b8f2?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80",
      "imageHint": "colorful shoe"
    },
    {
      "id": "shoe-3",
      "description": "A person wearing stylish sneakers.",
      "imageUrl": "https://images.unsplash.com/photo-1515955656352-a1fa3ffcd111?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80",
      "imageHint": "stylish sneaker"
    },
    {
      "id": "shoe-4",
      "description": "A pair of basketball shoes.",
      "imageUrl": "https://images.unsplash.com/photo-1560769629-975ec94e6a86?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=1200&q=80",
      "imageHint": "basketball shoe"
    }
  ];

    
