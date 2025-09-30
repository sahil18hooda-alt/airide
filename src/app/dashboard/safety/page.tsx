// src/app/dashboard/safety/page.tsx
'use client';
import { useState, useEffect } from 'react';
import { Shield, Sparkles, AlertTriangle, CheckCircle, Bot } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useToast } from '@/hooks/use-toast';
import { monitorRideSafety, MonitorRideSafetyOutput } from '@/ai/flows/ride-safety-monitoring';
import { Skeleton } from '@/components/ui/skeleton';
import { RideMap } from '@/components/safety/ride-map';

export default function SafetyPage() {
    const [loading, setLoading] = useState(false);
    const [safetyCheck, setSafetyCheck] = useState<MonitorRideSafetyOutput | null>(null);
    const [rideProgress, setRideProgress] = useState(0);
    const { toast } = useToast();

    useEffect(() => {
        const interval = setInterval(() => {
            setRideProgress(prev => (prev < 100 ? prev + 10 : 100));
        }, 2000);

        return () => clearInterval(interval);
    }, []);

    const handleSafetyCheck = async () => {
        setLoading(true);
        setSafetyCheck(null);
        try {
            const result = await monitorRideSafety({
                rideId: 'R-002',
                currentLocation: `Route progress ${rideProgress}%`,
                expectedRoute: 'Direct route from 456 Oak Ln to 101 Pine Rd',
                timestamp: new Date().toISOString()
            });
            setSafetyCheck(result);
            if (!result.isSafe) {
                toast({
                    variant: 'destructive',
                    title: 'Safety Alert!',
                    description: result.reason,
                });
            }
        } catch (error) {
            console.error(error);
            toast({
                variant: 'destructive',
                title: 'Safety Check Failed',
                description: 'Could not complete the safety check. Please try again.',
            });
        } finally {
            setLoading(false);
        }
    }


  return (
    <div className="grid gap-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Ride Safety Guardian</h1>
        <p className="text-muted-foreground">
          Your safety is our priority, monitored in real-time.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <RideMap progress={rideProgress} />
        </div>
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                <Shield className="text-primary" />
                <span>Real-time Monitoring</span>
                </CardTitle>
                <CardDescription>
                The AI guardian actively monitors for anomalies.
                </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex items-center justify-between rounded-lg border p-4">
                    <div>
                        <p className="font-medium">Current Ride Status</p>
                        <p className="text-sm text-muted-foreground">Ride R-002: In Progress</p>
                    </div>
                    <div className="flex items-center gap-2">
                        <div className={`h-2.5 w-2.5 rounded-full ${safetyCheck && !safetyCheck.isSafe ? 'bg-destructive' : 'bg-green-500'}`} />
                        <span>{safetyCheck && !safetyCheck.isSafe ? 'Alert' : 'Safe'}</span>
                    </div>
                </div>
                
                {loading && (
                    <div className="space-y-2 pt-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                )}
                
                {safetyCheck && (
                    <Card className={safetyCheck.isSafe ? 'bg-green-50/50' : 'bg-destructive/10'}>
                        <CardHeader>
                            <CardTitle className="flex items-center gap-2 text-lg">
                                {safetyCheck.isSafe ? <CheckCircle className="text-green-600" /> : <AlertTriangle className="text-destructive" />}
                                <span>Safety Check Result</span>
                            </CardTitle>
                        </CardHeader>
                        <CardContent className="space-y-2">
                            <p className="text-sm">{safetyCheck.isSafe ? "Everything looks good." : "Potential safety issue detected."}</p>
                            <p className="text-xs text-muted-foreground flex items-start gap-2 pt-2"><Bot size={16} className="flex-shrink-0" /> {safetyCheck.reason}</p>
                        </CardContent>
                    </Card>
                )}

                <Button onClick={handleSafetyCheck} disabled={loading} className="w-full">
                    <Sparkles className="mr-2" />
                    {loading ? 'Running Safety Scan...' : 'Manual Safety Check'}
                </Button>
            </CardContent>
            </Card>
      </div>
    </div>
  );
}
