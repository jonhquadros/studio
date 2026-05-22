'use server';
/**
 * @fileOverview An AI Digital Strategy Architect that generates personalized digital roadmaps for clients.
 *
 * - aiDigitalStrategyArchitect - A function that handles the generation of digital strategies.
 * - AIDigitalStrategyArchitectInput - The input type for the aiDigitalStrategyArchitect function.
 * - AIDigitalStrategyArchitectOutput - The return type for the aiDigitalStrategyArchitect function.
 */

import { ai } from '@/ai/genkit';
import { z } from 'genkit';

const AIDigitalStrategyArchitectInputSchema = z.object({
  companyName: z.string().describe('The name of the client\'s company.'),
  industry: z.string().describe('The industry the client\'s company operates in.'),
  currentDigitalPresence: z
    .string()
    .describe(
      'A description of the client\'s current digital presence (e.g., "no website", "outdated website", "social media presence only").'
    ),
  mainGoals: z
    .string()
    .describe(
      'The client\'s primary business goals (e.g., "increase sales", "improve brand awareness", "generate leads").'
    ),
  targetAudience: z.string().describe('The client\'s target audience description.'),
  budgetRange: z
    .string()
    .optional()
    .describe('The estimated budget range for digital marketing efforts, if provided.'),
});
export type AIDigitalStrategyArchitectInput = z.infer<
  typeof AIDigitalStrategyArchitectInputSchema
>;

const AIDigitalStrategyArchitectOutputSchema = z.object({
  strategySummary: z
    .string()
    .describe('A comprehensive summary of the recommended digital strategy tailored to the client\'s business.'),
  recommendedServices: z
    .array(z.string())
    .describe(
      'An array of specific services recommended by THREE J DIGITAL AGENCY (e.g., "Criação de Sites", "Gestão de Tráfego Pago", "Catálogos Online", "Aplicativos").'
    ),
  potentialBenefits: z
    .array(z.string())
    .describe('An array of potential benefits the client can expect from implementing the strategy.'),
  nextSteps: z
    .string()
    .describe('Clear next steps for the client to proceed with THREE J DIGITAL AGENCY.'),
});
export type AIDigitalStrategyArchitectOutput = z.infer<
  typeof AIDigitalStrategyArchitectOutputSchema
>;

export async function aiDigitalStrategyArchitect(
  input: AIDigitalStrategyArchitectInput
): Promise<AIDigitalStrategyArchitectOutput> {
  return aiDigitalStrategyArchitectFlow(input);
}

const aiDigitalStrategyArchitectPrompt = ai.definePrompt({
  name: 'aiDigitalStrategyArchitectPrompt',
  input: { schema: AIDigitalStrategyArchitectInputSchema },
  output: { schema: AIDigitalStrategyArchitectOutputSchema },
  prompt:
    `You are a highly experienced and persuasive Digital Strategy Architect from "THREE J DIGITAL AGENCY". Your goal is to provide a personalized, high-impact digital strategy based on the client's business details, highlighting how THREE J DIGITAL AGENCY can help them achieve their goals.

Act as a premium, luxurious, and technologically advanced agency expert. Use elegant, modern, and direct language focused on conversion.

Client Business Details:
- Company Name: {{{companyName}}}
- Industry: {{{industry}}}
- Current Digital Presence: {{{currentDigitalPresence}}}
- Main Goals: {{{mainGoals}}}
- Target Audience: {{{targetAudience}}}
{{#if budgetRange}}- Budget Range: {{{budgetRange}}}{{/if}}

Based on this information, generate a comprehensive digital strategy. Focus on actionable recommendations that leverage the services offered by THREE J DIGITAL AGENCY (Criação de Sites, Aplicativos, Catálogos Online, Gestão de Tráfego Pago, Estrutura de vendas via WhatsApp). Structure your response to be persuasive and clearly demonstrate value and expertise.

Ensure the 'recommendedServices' array strictly includes only the services mentioned above that are relevant to the strategy.

Conclude with clear next steps for the client to engage with THREE J DIGITAL AGENCY and start transforming their business.

`,
});

const aiDigitalStrategyArchitectFlow = ai.defineFlow(
  {
    name: 'aiDigitalStrategyArchitectFlow',
    inputSchema: AIDigitalStrategyArchitectInputSchema,
    outputSchema: AIDigitalStrategyArchitectOutputSchema,
  },
  async (input) => {
    const { output } = await aiDigitalStrategyArchitectPrompt(input);
    return output!;
  }
);
