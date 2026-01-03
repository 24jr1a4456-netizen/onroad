// This is a server action.
'use server';

/**
 * @fileOverview This file defines a Genkit flow for suggesting available mechanics based on a service request.
 *
 * The flow takes a description of the user's issue and their location, and returns
 * a list of mechanics, sorted by their suitability for the request.
 *
 * @exports suggestMechanicsBasedOnQuery - The main function to call to suggest mechanics.
 * @exports SuggestMechanicsBasedOnQueryInput - The input type for the suggestMechanicsBasedOnQuery function.
 * @exports SuggestMechanicsBasedOnQueryOutput - The output type for the suggestMechanicsBasedOnQuery function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

/**
 * Input schema for the suggestMechanicsBasedOnQuery function.
 */
const SuggestMechanicsBasedOnQueryInputSchema = z.object({
  issueDescription: z.string().describe('Detailed description of the vehicle issue reported by the user.'),
  userLatitude: z.number().describe('Latitude of the user requesting assistance.'),
  userLongitude: z.number().describe('Longitude of the user requesting assistance.'),
});

export type SuggestMechanicsBasedOnQueryInput = z.infer<
  typeof SuggestMechanicsBasedOnQueryInputSchema
>;

/**
 * Output schema for the suggestMechanicsBasedOnQuery function.
 */
const SuggestMechanicsBasedOnQueryOutputSchema = z.object({
  mechanicSuggestions: z.array(
    z.object({
      mechanicName: z.string().describe('Name of the mechanic or service provider.'),
      mechanicContact: z.string().describe('Contact information of the mechanic.'),
      distance: z
        .number()
        .describe('Distance of the mechanic from the user in kilometers.'),
      rating: z.number().describe('Average rating of the service provided by the mechanic'),
      servicesOffered: z
        .array(z.string())
        .describe('List of services provided by the mechanic.'),
      estimatedArrivalTime: z
        .number()
        .describe('Estimated time of arrival of the mechanic in minutes.'),
    })
  ).describe('List of suggested mechanics, sorted by suitability.'),
});

export type SuggestMechanicsBasedOnQueryOutput = z.infer<
  typeof SuggestMechanicsBasedOnQueryOutputSchema
>;

/**
 * Wrapper function to call the suggestMechanicsBasedOnQueryFlow.
 *
 * @param input - The input object conforming to SuggestMechanicsBasedOnQueryInput.
 * @returns A Promise that resolves to an object conforming to SuggestMechanicsBasedOnQueryOutput.
 */
export async function suggestMechanicsBasedOnQuery(
  input: SuggestMechanicsBasedOnQueryInput
): Promise<SuggestMechanicsBasedOnQueryOutput> {
  return suggestMechanicsBasedOnQueryFlow(input);
}

const suggestMechanicsBasedOnQueryPrompt = ai.definePrompt({
  name: 'suggestMechanicsBasedOnQueryPrompt',
  input: {schema: SuggestMechanicsBasedOnQueryInputSchema},
  output: {schema: SuggestMechanicsBasedOnQueryOutputSchema},
  prompt: `You are an AI assistant designed to suggest the best available mechanics to users in need of roadside assistance. Use the user's description of their issue and their location to provide the most appropriate suggestions.

User Issue Description: {{{issueDescription}}}
User Latitude: {{{userLatitude}}}
User Longitude: {{{userLongitude}}}

Consider the mechanic's proximity to the user, the services they offer, and their average user ratings. Return a list of mechanics sorted by suitability, including their name, contact information, distance, rating, services offered, and estimated arrival time.

Format the response as a JSON object:

{ 
  "mechanicSuggestions": [
    {
      "mechanicName": "Mechanic Name",
      "mechanicContact": "Contact Info",
      "distance": 0.0,
      "rating": 0.0,
      "servicesOffered": ["Service 1", "Service 2"],
      "estimatedArrivalTime": 0
    }
  ]
}`,
});

/**
 * Genkit flow to suggest mechanics based on user query.
 */
const suggestMechanicsBasedOnQueryFlow = ai.defineFlow(
  {
    name: 'suggestMechanicsBasedOnQueryFlow',
    inputSchema: SuggestMechanicsBasedOnQueryInputSchema,
    outputSchema: SuggestMechanicsBasedOnQueryOutputSchema,
  },
  async input => {
    const {output} = await suggestMechanicsBasedOnQueryPrompt(input);
    return output!;
  }
);
