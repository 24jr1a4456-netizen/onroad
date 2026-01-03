// This is a server action.
'use server';

import {
  suggestMechanicsBasedOnQuery,
  type SuggestMechanicsBasedOnQueryInput,
  type SuggestMechanicsBasedOnQueryOutput,
} from '@/ai/flows/suggest-mechanics';

export async function getMechanicSuggestions(
  input: SuggestMechanicsBasedOnQueryInput
): Promise<SuggestMechanicsBasedOnQueryOutput> {
  try {
    const suggestions = await suggestMechanicsBasedOnQuery(input);
    if (!suggestions || !suggestions.mechanicSuggestions) {
      throw new Error('Received invalid suggestions from AI model.');
    }
    return suggestions;
  } catch (error) {
    console.error('Error getting mechanic suggestions:', error);
    throw new Error('Failed to get mechanic suggestions. Please try again later.');
  }
}
