
'use server';
/**
 * @fileOverview An AI agent for explaining a GitHub project.
 *
 * - projectExplainer - A function that handles the project explanation process.
 * - ProjectExplainerInput - The input type for the projectExplainer function.
 * - ProjectExplainerOutput - The return type for the projectExplainer function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';
import wav from 'wav';

// Define Input and Output Schemas
export const ProjectExplainerInputSchema = z.object({
  githubUrl: z.string().url().describe('The URL of the public GitHub repository.'),
});
export type ProjectExplainerInput = z.infer<typeof ProjectExplainerInputSchema>;

export const ProjectExplainerOutputSchema = z.object({
  title: z.string().describe('A catchy and descriptive title for the project.'),
  description: z.string().describe('A concise, one-sentence summary of the project.'),
  technologies: z.array(z.string()).describe('A list of key technologies, frameworks, or libraries used.'),
  walkthrough: z.string().describe('A detailed but easy-to-understand explanation of the project architecture, features, and purpose. Use Markdown for formatting.'),
  imageUrl: z.string().url().describe('A data URI of a generated image representing the project. Should be in \'data:image/png;base64,...\' format.'),
  audioDataUri: z.string().url().describe('A data URI of a generated audio summary. Should be in \'data:audio/wav;base64,...\' format.'),
});
export type ProjectExplainerOutput = z.infer<typeof ProjectExplainerOutputSchema>;

// Define the main exported function
export async function projectExplainer(input: ProjectExplainerInput): Promise<ProjectExplainerOutput> {
  return projectExplainerFlow(input);
}

// Helper function to convert PCM audio buffer to WAV base64 string
async function toWav(pcmData: Buffer): Promise<string> {
  return new Promise((resolve, reject) => {
    const writer = new wav.Writer({
      channels: 1,
      sampleRate: 24000,
      bitDepth: 16,
    });
    const buffers: any[] = [];
    writer.on('data', (chunk) => buffers.push(chunk));
    writer.on('end', () => resolve(Buffer.concat(buffers).toString('base64')));
    writer.on('error', reject);
    writer.write(pcmData);
    writer.end();
  });
}

// Define Genkit Prompts
const textGenPrompt = ai.definePrompt({
  name: 'projectTextGenPrompt',
  input: { schema: ProjectExplainerInputSchema },
  output: { schema: z.object({
    title: ProjectExplainerOutputSchema.shape.title,
    description: ProjectExplainerOutputSchema.shape.description,
    technologies: ProjectExplainerOutputSchema.shape.technologies,
    walkthrough: ProjectExplainerOutputSchema.shape.walkthrough,
  }) },
  prompt: `You are an expert software engineer and technical writer. Analyze the project from the following GitHub repository and generate a detailed explanation.

GitHub Repository: {{{githubUrl}}}

Based on the repository's README, file structure, and code, provide the following:
1.  A catchy and descriptive title for the project.
2.  A concise, one-sentence summary of what the project does.
3.  A list of the most important technologies, frameworks, or libraries used.
4.  A detailed but easy-to-understand walkthrough of the project. Explain its purpose, key features, and how the code is structured. Use Markdown for formatting, including headers and lists.
`,
});

const imageGenPrompt = ai.definePrompt({
    name: 'projectImageGenPrompt',
    input: { schema: z.object({
        title: z.string(),
        description: z.string(),
    })},
    prompt: `Generate a compelling, high-quality cover image for a software project. The image should be abstract and visually represent the project's concept.

Project Title: {{{title}}}
Project Description: {{{description}}}

Style guidance: digital art, abstract, vibrant colors, futuristic, clean, and professional.`
});

const ttsPrompt = ai.definePrompt({
    name: 'projectTtsPrompt',
    input: { schema: z.string() },
    prompt: `{{{input}}}`
});


// Define Genkit Flow
const projectExplainerFlow = ai.defineFlow(
  {
    name: 'projectExplainerFlow',
    inputSchema: ProjectExplainerInputSchema,
    outputSchema: ProjectExplainerOutputSchema,
  },
  async (input) => {
    // 1. Generate all text content
    const { output: textOutput } = await textGenPrompt(input);
    if (!textOutput) {
        throw new Error('Failed to generate text content from AI.');
    }
    
    // 2. In parallel, generate image and audio
    const [imageResult, audioResult] = await Promise.all([
        // Generate Image
        ai.generate({
            model: 'googleai/gemini-2.0-flash-preview-image-generation',
            prompt: await imageGenPrompt.render({input: {title: textOutput.title, description: textOutput.description}}),
            config: {
                responseModalities: ['TEXT', 'IMAGE'],
            },
        }),
        // Generate Audio
        ai.generate({
            model: 'googleai/gemini-2.5-flash-preview-tts',
            prompt: await ttsPrompt.render({input: `A summary of the project: ${textOutput.title}. ${textOutput.description}`}),
            config: {
                responseModalities: ['AUDIO'],
                speechConfig: {
                  voiceConfig: {
                    prebuiltVoiceConfig: { voiceName: 'Algenib' },
                  },
                },
            },
        })
    ]);

    // 3. Process image result
    const imageMedia = imageResult.media;
    if (!imageMedia?.url) {
        throw new Error('Failed to generate project image.');
    }

    // 4. Process audio result and convert to WAV
    const audioMedia = audioResult.media;
     if (!audioMedia?.url) {
      throw new Error('AI did not return audio media.');
    }
    const pcmBuffer = Buffer.from(
      audioMedia.url.substring(audioMedia.url.indexOf(',') + 1),
      'base64'
    );
    const wavBase64 = await toWav(pcmBuffer);

    // 5. Combine and return the final output
    return {
      ...textOutput,
      imageUrl: imageMedia.url,
      audioDataUri: `data:audio/wav;base64,${wavBase64}`,
    };
  }
);

    