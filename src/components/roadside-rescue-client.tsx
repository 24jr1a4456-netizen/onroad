"use client";

import { useState } from 'react';
import Image from 'next/image';
import { AnimatePresence, motion } from 'framer-motion';

import type { SuggestMechanicsBasedOnQueryOutput } from '@/ai/flows/suggest-mechanics';
import { useToast } from '@/hooks/use-toast';
import { getMechanicSuggestions } from '@/lib/actions';
import { PlaceHolderImages } from '@/lib/placeholder-images';
import { Button } from '@/components/ui/button';
import { RequestServiceForm } from '@/components/request-service-form';
import { MechanicSuggestions } from '@/components/mechanic-suggestions';
import { TrackingView } from '@/components/tracking-view';
import { Skeleton } from './ui/skeleton';

type Step = 'form' | 'suggestions' | 'tracking';
type UserLocation = { latitude: number; longitude: number };
type MechanicSuggestion = SuggestMechanicsBasedOnQueryOutput['mechanicSuggestions'][0];

export function RoadsideRescueClient() {
  const [step, setStep] = useState<Step>('form');
  const [isLoading, setIsLoading] = useState(false);
  const [suggestions, setSuggestions] = useState<MechanicSuggestion[]>([]);
  const [selectedMechanic, setSelectedMechanic] = useState<MechanicSuggestion | null>(null);
  const { toast } = useToast();
  const heroImage = PlaceHolderImages.find((p) => p.id === 'hero');

  const handleServiceRequest = async (
    issueDescription: string,
    userLocation: UserLocation | null
  ) => {
    if (!userLocation) {
      toast({
        variant: 'destructive',
        title: 'Location Required',
        description: 'Please provide your location to find nearby mechanics.',
      });
      return;
    }

    setIsLoading(true);
    try {
      const result = await getMechanicSuggestions({
        issueDescription,
        userLatitude: userLocation.latitude,
        userLongitude: userLocation.longitude,
      });
      setSuggestions(result.mechanicSuggestions);
      setStep('suggestions');
    } catch (error) {
      toast({
        variant: 'destructive',
        title: 'Error',
        description:
          error instanceof Error ? error.message : 'An unknown error occurred.',
      });
    } finally {
      setIsLoading(false);
    }
  };

  const handleSelectMechanic = (mechanic: MechanicSuggestion) => {
    setSelectedMechanic(mechanic);
    setStep('tracking');
  };
  
  const handleReset = () => {
    setStep('form');
    setSelectedMechanic(null);
    setSuggestions([]);
  }

  const renderContent = () => {
    switch (step) {
      case 'form':
        return (
          <section
            key="form"
            className="w-full py-12 md:py-24 lg:py-32"
          >
            <div className="container px-4 md:px-6">
              <div className="grid gap-6 lg:grid-cols-[1fr_400px] lg:gap-12 xl:grid-cols-[1fr_600px]">
                {heroImage && (
                  <Image
                    alt="Hero"
                    className="mx-auto aspect-video overflow-hidden rounded-xl object-cover sm:w-full lg:order-last lg:aspect-square"
                    data-ai-hint={heroImage.imageHint}
                    height="550"
                    src={heroImage.imageUrl}
                    width="550"
                  />
                )}
                <div className="flex flex-col justify-center space-y-4">
                  <div className="space-y-4">
                    <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none font-headline">
                      Vehicle Trouble? Help is on the way.
                    </h1>
                    <p className="max-w-[600px] text-muted-foreground md:text-xl">
                      Enter your issue, get your location, and we&apos;ll dispatch the nearest qualified mechanic to you in minutes.
                    </p>
                  </div>
                  <div className="w-full max-w-2xl">
                    <RequestServiceForm
                      onSubmit={handleServiceRequest}
                      isLoading={isLoading}
                    />
                  </div>
                </div>
              </div>
            </div>
          </section>
        );
      case 'suggestions':
        return (
          <motion.div
            key="suggestions"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.5 }}
          >
            {isLoading ? 
                <div className="container px-4 md:px-6 py-12">
                    <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl md:text-5xl text-center mb-8">Finding Mechanics Near You...</h2>
                    <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                        <Skeleton className="h-64 rounded-lg" />
                        <Skeleton className="h-64 rounded-lg" />
                        <Skeleton className="h-64 rounded-lg" />
                    </div>
                </div>
                :
                <MechanicSuggestions
                    suggestions={suggestions}
                    onSelect={handleSelectMechanic}
                    onBack={handleReset}
                />
            }
          </motion.div>
        );
      case 'tracking':
        return selectedMechanic && (
            <motion.div
                key="tracking"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
            >
                <TrackingView mechanic={selectedMechanic} onDone={handleReset} />
            </motion.div>
        );
      default:
        return null;
    }
  };

  return <AnimatePresence mode="wait">{renderContent()}</AnimatePresence>;
}
