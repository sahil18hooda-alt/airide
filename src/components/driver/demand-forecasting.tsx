'use client';
import { useState, useEffect } from 'react';
import Image from 'next/image';
import { Map, Sparkles, Clock } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { predictHighDemandZones, PredictHighDemandZonesOutput } from '@/ai/flows/high-demand-zone-prediction';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const mapPlaceholder = PlaceHolderImages.find((img) => img.id === 'map-placeholder');

export function DemandForecasting() {
  const [loading, setLoading] = useState(false);
  const [prediction, setPrediction] = useState<PredictHighDemandZonesOutput | null>(null);
  const { toast } = useToast();
  const [currentTime, setCurrentTime] = useState('');

  useEffect(() => {
    setCurrentTime(new Date().toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }));
  }, []);

  const handlePrediction = async () => {
    setLoading(true);
    setPrediction(null);
    try {
      const result = await predictHighDemandZones({
        currentLocation: 'Downtown Cityville',
        time: currentTime,
      });
      setPrediction(result);
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Prediction Failed',
        description: 'Could not forecast demand. Please try again later.',
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Map className="text-primary" />
          <span>AI Demand Forecaster</span>
        </CardTitle>
        <CardDescription>
          Find out where your next ride is waiting.
        </CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        {mapPlaceholder && (
          <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
            <Image
              src={mapPlaceholder.imageUrl}
              alt="Map placeholder"
              fill
              className="object-cover"
              data-ai-hint={mapPlaceholder.imageHint}
            />
          </div>
        )}

        {loading && (
          <div className="space-y-2">
            <Skeleton className="h-6 w-3/4" />
            <Skeleton className="h-4 w-full" />
            <Skeleton className="h-4 w-5/6" />
          </div>
        )}

        {prediction && (
          <div className="space-y-4 rounded-lg border bg-secondary/30 p-4">
            <div>
              <h3 className="font-semibold">Predicted High-Demand Zones:</h3>
              <ul className="mt-2 list-disc list-inside space-y-1 text-sm">
                {prediction.highDemandZones.map((zone) => (
                  <li key={zone}>{zone}</li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="font-semibold">AI Reasoning:</h3>
              <p className="mt-1 text-sm text-muted-foreground">{prediction.reasoning}</p>
            </div>
          </div>
        )}

        <Button onClick={handlePrediction} disabled={loading || !currentTime} className="w-full">
          <Sparkles className="mr-2" />
          {loading ? 'Analyzing...' : `Predict Hotspots (for ${currentTime})`}
        </Button>
      </CardContent>
    </Card>
  );
}
