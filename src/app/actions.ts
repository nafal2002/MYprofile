
'use server';

import { portfolioReview, type PortfolioReviewInput } from '@/ai/flows/portfolio-review';
import { projectExplainer, type ProjectExplainerInput, type ProjectExplainerOutput } from '@/ai/flows/project-explainer';
import { z } from 'zod';
import { Resend } from 'resend';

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

const ProjectExplainerInputSchema = z.object({
  githubUrl: z.string().url().describe('The URL of the public GitHub repository.'),
});

export async function explainProject(input: ProjectExplainerInput): Promise<{ success: boolean, data?: ProjectExplainerOutput | null, error?: string }> {
  try {
    const validatedInput = ProjectExplainerInputSchema.parse(input);
    const result = await projectExplainer(validatedInput);
    return { success: true, data: result };
  } catch (error: any) {
    console.error('Error in project explainer action:', error);
    if (error instanceof z.ZodError) {
      return { success: false, error: 'URL GitHub yang Anda masukkan tidak valid.' };
    }
    return { success: false, error: error.message || 'Terjadi kesalahan pada server saat memproses permintaan Anda.' };
  }
}

const contactFormSchema = z.object({
  name: z.string().min(2, { message: "Nama harus memiliki setidaknya 2 karakter." }),
  email: z.string().email({ message: "Harap masukkan alamat email yang valid." }),
  message: z.string().min(10, { message: "Pesan harus memiliki setidaknya 10 karakter." }),
});

export async function sendContactMessage(data: z.infer<typeof contactFormSchema>): Promise<{ success: boolean, error?: string }> {
    try {
        if (!process.env.RESEND_API_KEY) {
          console.error("Missing RESEND_API_KEY environment variable. Contact form will not work.");
          throw new Error("Resend API key is not configured.");
        }
        
        const resend = new Resend(process.env.RESEND_API_KEY);
        const validatedData = contactFormSchema.parse(data);

        const { data: emailData, error } = await resend.emails.send({
          from: 'onboarding@resend.dev', // Ganti dengan domain Anda jika sudah diverifikasi
          to: 'nafalmumtaz93@gmail.com', // Ini adalah email Anda
          subject: `Pesan Baru dari Portofolio - ${validatedData.name}`,
          reply_to: validatedData.email,
          html: `
            <h1>Pesan Baru dari Formulir Kontak Portofolio</h1>
            <p><strong>Nama Pengirim:</strong> ${validatedData.name}</p>
            <p><strong>Email Pengirim:</strong> ${validatedData.email}</p>
            <hr />
            <h2>Pesan:</h2>
            <p>${validatedData.message}</p>
          `
        });

        if (error) {
          console.error('Error sending email with Resend:', error);
          return { success: false, error: 'Gagal mengirim email.' };
        }

        return { success: true };
    } catch (error) {
        console.error('Error sending contact message:', error);
        if (error instanceof z.ZodError) {
            return { success: false, error: 'Data yang Anda masukkan tidak valid.' };
        }
        return { success: false, error: 'Terjadi kesalahan pada server saat mengirim pesan.' };
    }
}
