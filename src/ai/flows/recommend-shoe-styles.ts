'use server';

/**
 * @fileOverview A flow to recommend shoe styles based on product information.
 *
 * - recommendShoeStyles - A function that recommends shoe styles.
 * - RecommendShoeStylesInput - The input type for the recommendShoeStyles function.
 * - RecommendShoeStylesOutput - The return type for the recommendShoeStyles function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const RecommendShoeStylesInputSchema = z.object({
  productName: z.string().describe('The name of the product.'),
  productDescription: z.string().describe('The description of the product.'),
});
export type RecommendShoeStylesInput = z.infer<typeof RecommendShoeStylesInputSchema>;

const RecommendShoeStylesOutputSchema = z.object({
  recommendedStyles: z
    .string()
    .describe('A list of recommended shoe styles based on the product information.'),
});
export type RecommendShoeStylesOutput = z.infer<typeof RecommendShoeStylesOutputSchema>;

export async function recommendShoeStyles(input: RecommendShoeStylesInput): Promise<RecommendShoeStylesOutput> {
  return recommendShoeStylesFlow(input);
}

const prompt = ai.definePrompt({
  name: 'recommendShoeStylesPrompt',
  input: {schema: RecommendShoeStylesInputSchema},
  output: {schema: RecommendShoeStylesOutputSchema},
  prompt: `You are a personal stylist specializing in recommending shoe styles.

  Based on the product name and description, recommend similar or complementary shoe styles.

  Product Name: {{{productName}}}
  Product Description: {{{productDescription}}}

  Consider the product's features, target audience, and intended use when making your recommendations.
  Format the output as a list of shoe styles.`,
});

const recommendShoeStylesFlow = ai.defineFlow(
  {
    name: 'recommendShoeStylesFlow',
    inputSchema: RecommendShoeStylesInputSchema,
    outputSchema: RecommendShoeStylesOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
