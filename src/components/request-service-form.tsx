"use client";

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { LoaderCircle, MapPin } from 'lucide-react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';

const formSchema = z.object({
  issueDescription: z.string().min(10, {
    message: 'Please describe your issue in at least 10 characters.',
  }),
});

type UserLocation = { latitude: number; longitude: number };

interface RequestServiceFormProps {
  onSubmit: (
    issueDescription: string,
    userLocation: UserLocation | null
  ) => void;
  isLoading: boolean;
}

export function RequestServiceForm({
  onSubmit,
  isLoading,
}: RequestServiceFormProps) {
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [isLocating, setIsLocating] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      issueDescription: '',
    },
  });

  const handleGetLocation = () => {
    if (!navigator.geolocation) {
      toast({
        variant: 'destructive',
        title: 'Geolocation Not Supported',
        description: "Your browser doesn't support geolocation.",
      });
      return;
    }

    setIsLocating(true);
    navigator.geolocation.getCurrentPosition(
      (position) => {
        setUserLocation({
          latitude: position.coords.latitude,
          longitude: position.coords.longitude,
        });
        setIsLocating(false);
        toast({
          title: 'Location Found!',
          description: 'Your location has been successfully acquired.',
        });
      },
      () => {
        toast({
          variant: 'destructive',
          title: 'Unable to Retrieve Location',
          description:
            'Please ensure location services are enabled in your browser and try again.',
        });
        setIsLocating(false);
      }
    );
  };

  const handleSubmit = (values: z.infer<typeof formSchema>) => {
    onSubmit(values.issueDescription, userLocation);
  };

  return (
    <Card className="w-full border-2 border-primary/20 shadow-lg">
      <CardHeader>
        <CardTitle>Request Assistance</CardTitle>
      </CardHeader>
      <CardContent>
        <Form {...form}>
          <form onSubmit={form.handleSubmit(handleSubmit)} className="space-y-6">
            <FormField
              control={form.control}
              name="issueDescription"
              render={({ field }) => (
                <FormItem>
                  <FormLabel>Describe your vehicle&apos;s issue</FormLabel>
                  <FormControl>
                    <Textarea
                      placeholder="e.g., 'My car won't start, I hear a clicking sound when I turn the key...'"
                      className="resize-none"
                      rows={4}
                      {...field}
                    />
                  </FormControl>
                  <FormMessage />
                </FormItem>
              )}
            />

            <div className="space-y-2">
                <FormLabel>Your Location</FormLabel>
                <div className='flex items-center gap-4'>
                <Button type="button" variant="outline" onClick={handleGetLocation} disabled={isLocating}>
                    {isLocating ? (
                        <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
                    ) : (
                        <MapPin className="mr-2 h-4 w-4" />
                    )}
                    {userLocation ? "Refresh Location" : "Get My Location"}
                </Button>
                {userLocation && <p className='text-sm text-muted-foreground'>Location acquired!</p>}
                </div>
            </div>

            <Button
              type="submit"
              className="w-full"
              disabled={isLoading || !userLocation}
              size="lg"
            >
              {isLoading && (
                <LoaderCircle className="mr-2 h-4 w-4 animate-spin" />
              )}
              Find a Mechanic
            </Button>
            {!userLocation && <p className='text-xs text-center text-destructive'>Please provide your location to proceed.</p>}
          </form>
        </Form>
      </CardContent>
    </Card>
  );
}
