'use server';

import { portfolioReview, type PortfolioReviewInput } from '@/ai/flows/portfolio-review';
import { z } from 'zod';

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

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Nama harus memiliki setidaknya 2 karakter." }),
  email: z.string().email({ message: "Harap masukkan alamat email yang valid." }),
  message: z.string().min(10, { message: "Pesan harus memiliki setidaknya 10 karakter." }),
});

export async function sendContactMessage(data: z.infer<typeof contactFormSchema>): Promise<{ success: boolean, error?: string }> {
    try {
        const validatedData = contactFormSchema.parse(data);
        // TODO: Implement actual email sending logic here (e.g., using Nodemailer, Resend, SendGrid)
        // For now, we'll just log it to the server console.
        console.log("===================================");
        console.log("Pesan Baru Diterima (Kontak Form):");
        console.log(`Nama: ${validatedData.name}`);
        console.log(`Email: ${validatedData.email}`);
        console.log(`Pesan: ${validatedData.message}`);
        console.log("===================================");

        // Simulate a successful sending process
        return { success: true };
    } catch (error) {
        console.error('Error sending contact message:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: 'Data yang Anda masukkan tidak valid.' };
        }
        return { success: false, error: 'Terjadi kesalahan pada server saat mengirim pesan.' };
    }
}