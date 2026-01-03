"use client";

import type { SuggestMechanicsBasedOnQueryOutput } from '@/ai/flows/suggest-mechanics';
import { MechanicCard } from './mechanic-card';
import { Button } from './ui/button';
import { ArrowLeft } from 'lucide-react';

type MechanicSuggestion = SuggestMechanicsBasedOnQueryOutput['mechanicSuggestions'][0];

interface MechanicSuggestionsProps {
  suggestions: MechanicSuggestion[];
  onSelect: (mechanic: MechanicSuggestion) => void;
  onBack: () => void;
}

export function MechanicSuggestions({
  suggestions,
  onSelect,
  onBack,
}: MechanicSuggestionsProps) {
  return (
    <div className="container px-4 md:px-6 py-12 md:py-16">
        <div className="flex items-center mb-8">
            <Button variant="ghost" size="icon" onClick={onBack} className="mr-4">
                <ArrowLeft />
            </Button>
            <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
                Available Mechanics Near You
            </h2>
      </div>

      {suggestions.length > 0 ? (
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {suggestions.map((mechanic, index) => (
            <MechanicCard
              key={index}
              mechanic={mechanic}
              onDispatch={onSelect}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <p className="text-muted-foreground text-lg">
            No mechanics found matching your criteria.
          </p>
          <Button onClick={onBack} className="mt-4">Try again</Button>
        </div>
      )}
    </div>
  );
}
