'use server';

/**
 * @fileOverview A product detail extraction AI agent.
 *
 * - extractProductDetails - A function that handles the product detail extraction process.
 * - ExtractProductDetailsInput - The input type for the extractProductDetails function.
 * - ExtractProductDetailsOutput - The return type for the extractProductDetails function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const ExtractProductDetailsInputSchema = z.object({
  url: z.string().describe('The URL of the product page.'),
});
export type ExtractProductDetailsInput = z.infer<typeof ExtractProductDetailsInputSchema>;

const ExtractProductDetailsOutputSchema = z.object({
  name: z.string().describe('The name of the product.'),
  price: z.string().describe('The price of the product.'),
  sizes: z.array(z.string()).optional().describe('The available sizes of the product.'),
});
export type ExtractProductDetailsOutput = z.infer<typeof ExtractProductDetailsOutputSchema>;

export async function extractProductDetails(input: ExtractProductDetailsInput): Promise<ExtractProductDetailsOutput> {
  return extractProductDetailsFlow(input);
}

const prompt = ai.definePrompt({
  name: 'extractProductDetailsPrompt',
  input: {schema: ExtractProductDetailsInputSchema},
  output: {schema: ExtractProductDetailsOutputSchema},
  prompt: `You are an expert product detail extractor. Extract the name, price, and available sizes of the product from the following URL. Return the sizes as an array of strings.

URL: {{{url}}}`,
});

const extractProductDetailsFlow = ai.defineFlow(
  {
    name: 'extractProductDetailsFlow',
    inputSchema: ExtractProductDetailsInputSchema,
    outputSchema: ExtractProductDetailsOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
