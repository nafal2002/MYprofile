'use server';
/**
 * @fileOverview An AI agent for providing feedback on a portfolio.
 *
 * - portfolioReview - A function that handles the portfolio review process.
 * - PortfolioReviewInput - The input type for the portfolioReview function.
 * - PortfolioReviewOutput - The return type for the portfolioReview function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const PortfolioReviewInputSchema = z.object({
  portfolioDetails: z
    .string()
    .describe('The details of the portfolio to be reviewed.'),
});
export type PortfolioReviewInput = z.infer<typeof PortfolioReviewInputSchema>;

const PortfolioReviewOutputSchema = z.object({
  feedback: z.string().describe('The feedback on the portfolio.'),
});
export type PortfolioReviewOutput = z.infer<typeof PortfolioReviewOutputSchema>;

export async function portfolioReview(input: PortfolioReviewInput): Promise<PortfolioReviewOutput> {
  return portfolioReviewFlow(input);
}

const prompt = ai.definePrompt({
  name: 'portfolioReviewPrompt',
  input: {schema: PortfolioReviewInputSchema},
  output: {schema: PortfolioReviewOutputSchema},
  prompt: `You are an expert career coach specializing in IT and computer science portfolios.

You will use this information to provide feedback on the portfolio, and provide actionable advice on how to improve its content and presentation to better highlight strengths and appeal to potential employers.

Portfolio Details: {{{portfolioDetails}}}`,
});

const portfolioReviewFlow = ai.defineFlow(
  {
    name: 'portfolioReviewFlow',
    inputSchema: PortfolioReviewInputSchema,
    outputSchema: PortfolioReviewOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
