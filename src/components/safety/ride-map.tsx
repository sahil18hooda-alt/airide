// src/components/safety/ride-map.tsx
'use client';

import Image from 'next/image';
import { MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface RideMapProps {
  progress: number;
}

const rideMapImage = PlaceHolderImages.find((img) => img.id === 'ride-map');

export function RideMap({ progress }: RideMapProps) {
  return (
    <Card>
      <CardContent className="p-4">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
          {rideMapImage && (
            <Image
              src={rideMapImage.imageUrl}
              alt={rideMapImage.description}
              fill
              className="object-cover"
              data-ai-hint={rideMapImage.imageHint}
            />
          )}
          <div
            className="absolute top-0 left-0 h-full w-full"
            style={{
              background: 'linear-gradient(to right, transparent, hsl(var(--background)) 90%)',
            }}
          />
           <div className="absolute top-1/2 left-1/4 w-1/2 h-1 bg-muted-foreground/30 rounded-full">
                <div className="h-1 bg-primary rounded-full" style={{ width: `${progress}%` }}></div>
                <MapPin className="absolute top-1/2 -translate-y-[120%] text-primary fill-primary/30" style={{ left: `calc(${progress}% - 12px)`}} />
            </div>
            <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-background/80 p-4 backdrop-blur-sm">
                <p className="text-sm font-medium">Ride Progress</p>
                <Progress value={progress} className="mt-2 h-2" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>456 Oak Ln</span>
                    <span>101 Pine Rd</span>
                </div>
            </div>
        </div>
      </CardContent>
    </Card>
  );
}
