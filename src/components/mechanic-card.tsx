"use client";

import { Clock, MapPin, Star, Wrench } from 'lucide-react';
import type { SuggestMechanicsBasedOnQueryOutput } from '@/ai/flows/suggest-mechanics';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from './ui/badge';

type MechanicSuggestion = SuggestMechanicsBasedOnQueryOutput['mechanicSuggestions'][0];

interface MechanicCardProps {
  mechanic: MechanicSuggestion;
  onDispatch: (mechanic: MechanicSuggestion) => void;
}

export function MechanicCard({ mechanic, onDispatch }: MechanicCardProps) {
  return (
    <Card className="flex flex-col h-full overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-xl font-headline">
          <Wrench className="w-5 h-5 text-primary" />
          {mechanic.mechanicName}
        </CardTitle>
        <CardDescription>{mechanic.mechanicContact}</CardDescription>
      </CardHeader>
      <CardContent className="flex-grow space-y-4">
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div className="flex items-center gap-2">
            <Star className="w-4 h-4 text-accent" />
            <span className="font-semibold">{mechanic.rating.toFixed(1)} / 5.0</span>
          </div>
          <div className="flex items-center gap-2">
            <MapPin className="w-4 h-4 text-accent" />
            <span className="font-semibold">{mechanic.distance.toFixed(1)} km away</span>
          </div>
          <div className="flex items-center gap-2 col-span-2">
            <Clock className="w-4 h-4 text-accent" />
            <span className="font-semibold">
              ETA: {mechanic.estimatedArrivalTime} minutes
            </span>
          </div>
        </div>
        <div>
            <h4 className="font-semibold mb-2 text-sm">Services:</h4>
            <div className="flex flex-wrap gap-2">
                {mechanic.servicesOffered.slice(0, 3).map((service, index) => (
                    <Badge key={index} variant="secondary">{service}</Badge>
                ))}
            </div>
        </div>
      </CardContent>
      <CardFooter>
        <Button className="w-full" onClick={() => onDispatch(mechanic)}>
          Dispatch Mechanic
        </Button>
      </CardFooter>
    </Card>
  );
}
