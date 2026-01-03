"use client";

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { SuggestMechanicsBasedOnQueryOutput } from '@/ai/flows/suggest-mechanics';
import { Clock, Phone, Star, User, X } from 'lucide-react';
import { TrackingMap } from './tracking-map';
import { Badge } from './ui/badge';

type MechanicSuggestion =
  SuggestMechanicsBasedOnQueryOutput['mechanicSuggestions'][0];

interface TrackingViewProps {
  mechanic: MechanicSuggestion;
  onDone: () => void;
}

export function TrackingView({ mechanic, onDone }: TrackingViewProps) {
  return (
    <div className="container py-12 md:py-16">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl font-headline">
          Your Mechanic is On The Way!
        </h2>
        <p className="max-w-[600px] mx-auto text-muted-foreground md:text-xl/relaxed mt-2">
          Track their real-time location below. They will arrive shortly.
        </p>
      </div>
      <div className="grid gap-8 lg:grid-cols-2">
        <Card className="shadow-lg">
          <CardHeader>
            <CardTitle className="text-2xl font-headline">
              Mechanic Details
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center space-x-4">
              <User className="w-10 h-10 text-primary" />
              <div>
                <p className="font-semibold text-lg">{mechanic.mechanicName}</p>
                <div className="flex items-center text-sm text-muted-foreground">
                  <Star className="w-4 h-4 mr-1 fill-accent text-accent" />
                  <span>
                    {mechanic.rating.toFixed(1)} ({Math.floor(Math.random() * 100) + 15} reviews)
                  </span>
                </div>
              </div>
            </div>
            <div className="border-t pt-4">
                <p className='text-lg font-bold text-primary'>Estimated Arrival Time</p>
                <p className="text-4xl font-extrabold text-accent">
                    {mechanic.estimatedArrivalTime} min
                </p>
            </div>
            <div className='flex flex-wrap gap-2'>
                {mechanic.servicesOffered.map(service => (
                    <Badge key={service} variant="outline">{service}</Badge>
                ))}
            </div>
            <div className="flex gap-4 pt-4">
              <Button className="flex-1">
                <Phone className="mr-2 h-4 w-4" />
                Contact: {mechanic.mechanicContact}
              </Button>
              <Button variant="destructive" className="flex-1" onClick={onDone}>
                <X className="mr-2 h-4 w-4" />
                Cancel Service
              </Button>
            </div>
          </CardContent>
        </Card>
        <div className="rounded-lg overflow-hidden">
            <TrackingMap />
        </div>
      </div>
       <div className='text-center mt-8'>
         <Button variant="outline" onClick={onDone}>Service Completed</Button>
       </div>
    </div>
  );
}
