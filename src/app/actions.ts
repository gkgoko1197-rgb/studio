
'use server';

import { z } from 'zod';
import { extractProductDetails, ExtractProductDetailsOutput } from '@/ai/flows/extract-product-details';
import { recommendShoeStyles, RecommendShoeStylesOutput } from '@/ai/flows/recommend-shoe-styles';

const formSchema = z.object({
  url: z.string().url({ message: 'Please enter a valid URL.' }),
});

export type FormState = {
  productDetails: ExtractProductDetailsOutput | null;
  styleRecommendations: RecommendShoeStylesOutput | null;
  error: string | null;
};

export async function getProductInfo(
  // prevState is not used, but is required by useFormState
  prevState: FormState,
  formData: FormData
): Promise<FormState> {
  try {
    const validatedFields = formSchema.safeParse({
      url: formData.get('url'),
    });

    if (!validatedFields.success) {
      return {
        productDetails: null,
        styleRecommendations: null,
        error: validatedFields.error.flatten().fieldErrors.url?.[0] || 'Invalid URL.',
      };
    }

    const { url } = validatedFields.data;

    const productDetails = await extractProductDetails({ url });

    if (!productDetails || !productDetails.name) {
      return {
        productDetails: null,
        styleRecommendations: null,
        error: 'Could not extract product details from the URL. Please check the URL or try another one.',
      };
    }
    
    // Using a generic description as it's not extracted by the first flow
    const productDescription = `A shoe named ${productDetails.name}.`;

    const styleRecommendations = await recommendShoeStyles({
      productName: productDetails.name,
      productDescription: productDescription,
    });

    // Don't fail the whole request if recommendations fail
    if (!styleRecommendations) {
       return {
        productDetails,
        styleRecommendations: null,
        error: null,
      };
    }

    return {
      productDetails,
      styleRecommendations,
      error: null,
    };
  } catch (e) {
    console.error(e);
    return {
      productDetails: null,
      styleRecommendations: null,
      error: 'An unexpected error occurred. The AI model might be busy. Please try again.',
    };
  }
}
