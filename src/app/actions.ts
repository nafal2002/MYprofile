'use server';

import { portfolioReview, type PortfolioReviewInput } from '@/ai/flows/portfolio-review';

export async function getPortfolioReview(input: PortfolioReviewInput): Promise<{ success: boolean, feedback?: string | null, error?: string }> {
  try {
    const result = await portfolioReview(input);
    if (!result.feedback) {
       return { success: false, error: 'AI tidak dapat memberikan feedback saat ini. Coba lagi nanti.' };
    }
    return { success: true, feedback: result.feedback };
  } catch (error) {
    console.error('Error in portfolio review action:', error);
    return { success: false, error: 'Terjadi kesalahan pada server saat memproses permintaan Anda.' };
  }
}
