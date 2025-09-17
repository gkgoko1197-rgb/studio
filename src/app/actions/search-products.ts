
'use server';

import { z } from 'zod';
import { allProducts, Product } from '@/lib/products';
import { newArrivals } from '@/lib/new-arrivals';

const searchSchema = z.object({
  query: z.string(),
});

export type SearchState = {
  products: Product[];
  error: string | null;
};

const allSiteProducts = [...allProducts, ...newArrivals];

export async function searchProducts(
  prevState: SearchState,
  formData: FormData
): Promise<SearchState> {
  try {
    const validatedFields = searchSchema.safeParse({
      query: formData.get('query'),
    });

    if (!validatedFields.success) {
      return {
        products: [],
        error: 'Invalid search query.',
      };
    }

    const { query } = validatedFields.data;

    if (!query) {
      return {
        products: [],
        error: null,
      };
    }

    const lowerCaseQuery = query.toLowerCase();

    const filteredProducts = allSiteProducts.filter(product => 
        product.name.toLowerCase().includes(lowerCaseQuery) ||
        product.brand.toLowerCase().includes(lowerCaseQuery) ||
        product.color.toLowerCase().includes(lowerCaseQuery)
    );

    if (filteredProducts.length === 0) {
        return {
            products: [],
            error: "No products found for your search.",
        }
    }


    return {
      products: filteredProducts,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      products: [],
      error: 'An unexpected error occurred during search. Please try again.',
    };
  }
}
