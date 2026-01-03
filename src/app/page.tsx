import { RoadsideRescueClient } from '@/components/roadside-rescue-client';
import { Icons } from '@/components/icons';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background text-foreground">
      <header className="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-16 max-w-7xl items-center">
          <a href="/" className="flex items-center space-x-2">
            <Icons.logo className="h-8 w-8 text-primary" />
            <span className="font-bold text-lg">Roadside Rescue</span>
          </a>
        </div>
      </header>
      <main className="flex-1">
        <RoadsideRescueClient />
      </main>
      <footer className="bg-background border-t">
        <div className="container py-6 max-w-7xl">
          <p className="text-center text-sm text-muted-foreground">
            Your reliable partner on the road.
          </p>
        </div>
      </footer>
    </div>
  );
}
