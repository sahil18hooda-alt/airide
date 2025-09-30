'use client';
import { useState, useEffect } from 'react';
import { ArrowRight, Bot, Car, Languages, MapPin, MessageSquare, Sparkles, User, Wallet, CheckCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Skeleton } from '@/components/ui/skeleton';
import { useToast } from '@/hooks/use-toast';
import { generateOptimalRoute, OptimalRouteOutput } from '@/ai/flows/optimal-route-generation';
import { matchRiderWithDriver, MatchRiderWithDriverOutput } from '@/ai/flows/driver-rider-matchmaking';
import { Chat } from '@/components/common/chat';
import { Alert, AlertDescription, AlertTitle } from '../ui/alert';

const availableDrivers = [
    { driverId: 'd-001', languageSpoken: 'English', gender: 'male', safetyRating: 4.9, estimatedArrivalTime: 5 },
    { driverId: 'd-002', languageSpoken: 'Spanish', gender: 'female', safetyRating: 4.7, estimatedArrivalTime: 8 },
    { driverId: 'd-003', languageSpoken: 'English', gender: 'male', safetyRating: 5.0, estimatedArrivalTime: 3 },
    { driverId: 'd-004', languageSpoken: 'English', gender: 'female', safetyRating: 4.8, estimatedArrivalTime: 6 },
];

export function RequestRide() {
  const [loading, setLoading] = useState(false);
  const [route, setRoute] = useState<OptimalRouteOutput | null>(null);
  const [match, setMatch] = useState<MatchRiderWithDriverOutput | null>(null);
  const [step, setStep] = useState<'form' | 'result' | 'pending' | 'confirmed'>('form');
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);


  const { toast } = useToast();

  const handleConfirmRide = () => {
    setStep('pending');
    toast({
        title: "Request Sent!",
        description: "We've sent your request to the driver. Waiting for confirmation."
    })
    // In a real app, you'd listen for a response from the driver.
    // We'll simulate the driver accepting after a delay.
    setTimeout(() => {
        setStep('confirmed');
        toast({
            title: "Ride Confirmed!",
            description: "Your driver has accepted the ride. You can now chat with them.",
        });
    }, 5000);
  }

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLoading(true);
    setRoute(null);
    setMatch(null);

    const formData = new FormData(event.currentTarget);
    const startLocation = formData.get('startLocation') as string;
    const endLocation = formData.get('endLocation') as string;
    const languagePreference = formData.get('language') as string;
    const genderPreference = formData.get('gender') as 'male' | 'female' | 'any';

    try {
        const [routeResult, matchResult] = await Promise.all([
            generateOptimalRoute({
                startLocation,
                endLocation,
                trafficConditions: 'Moderate',
                accidentHistory: 'Low',
                roadQuality: 'Good',
                pollutionLevels: 'Low',
            }),
            matchRiderWithDriver({
                riderPreferences: {
                    languagePreference,
                    genderPreference,
                    minimumSafetyRating: 4.5
                },
                availableDrivers,
            })
        ]);

        setRoute(routeResult);
        setMatch(matchResult);
        setStep('result');
    } catch (error) {
        console.error(error);
        toast({
            variant: 'destructive',
            title: 'Error',
            description: 'Failed to find a ride. Please try again.',
        });
    } finally {
        setLoading(false);
    }
  };

  if (step === 'pending' || step === 'confirmed') {
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    {step === 'pending' ? 'Waiting for Driver...' : 'Ride in Progress'}
                </CardTitle>
                <CardDescription>
                    {step === 'pending' ? 'The driver has been notified. Please wait for them to accept.' : 'You can chat with your driver below.'}
                </CardDescription>
            </CardHeader>
            <CardContent>
                {step === 'pending' && (
                     <div className="flex items-center justify-center p-8 flex-col gap-4 text-center">
                        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary"></div>
                        <p className="text-muted-foreground">Contacting driver...</p>
                    </div>
                )}
                {step === 'confirmed' && isClient && (
                    <div className="space-y-4">
                        <Alert variant="default" className="bg-green-50/50">
                            <CheckCircle className="h-4 w-4 text-green-600" />
                            <AlertTitle>Driver Accepted!</AlertTitle>
                            <AlertDescription>
                                Your driver is on their way.
                            </AlertDescription>
                        </Alert>
                         <Chat participant="Rider" />
                    </div>
                )}
            </CardContent>
        </Card>
    );
  }


  if (step === 'result' && route && match) {
    const matchedDriver = availableDrivers.find(d => d.driverId === match.driverId);
    return (
        <Card>
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Sparkles className="text-primary" />
                    <span>Your AI-Optimized Ride</span>
                </CardTitle>
                <CardDescription>We've found the best route and driver for you.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2"><MapPin size={16} /> Route Details</h3>
                    <div className="p-4 rounded-lg bg-secondary/50 space-y-2 text-sm">
                        <p><strong>Route:</strong> {route.route}</p>
                        <p><strong>Travel Time:</strong> {route.travelTime}</p>
                        <p><strong>Distance:</strong> {route.distance}</p>
                        <p><strong>Safety Score:</strong> {route.safetyScore}/100</p>
                        <p><strong>Environmental Impact:</strong> <span className="text-green-600">{route.environmentalImpact}</span></p>
                    </div>
                </div>
                <div>
                    <h3 className="font-semibold mb-2 flex items-center gap-2"><Car size={16} /> Matched Driver</h3>
                     {matchedDriver ? (
                         <div className="p-4 rounded-lg bg-secondary/50 space-y-2 text-sm">
                            <p><strong>Driver ID:</strong> {matchedDriver.driverId}</p>
                            <p><strong>ETA:</strong> {matchedDriver.estimatedArrivalTime} minutes</p>
                            <p><strong>Safety Rating:</strong> {matchedDriver.safetyRating} / 5</p>
                            <div className="pt-2">
                                <p className="text-xs text-muted-foreground flex items-center gap-1"><Bot size={12} /> {match.reason}</p>
                            </div>
                        </div>
                     ) : (
                        <p className="p-4 rounded-lg bg-destructive/10 text-destructive-foreground">{match.reason}</p>
                     )}
                </div>
                <div className="flex justify-between items-center">
                    <Button variant="outline" onClick={() => setStep('form')}>Back</Button>
                    <Button onClick={handleConfirmRide}>Confirm Ride <ArrowRight className="ml-2" /></Button>
                </div>
            </CardContent>
        </Card>
    )
  }

  return (
    <Card>
        <CardHeader>
        <CardTitle className="flex items-center gap-2">
            <Car className="text-primary" />
            <span>Where to?</span>
        </CardTitle>
        <CardDescription>
            Let our AI find the smartest, safest, and most compatible ride for you.
        </CardDescription>
        </CardHeader>
        <CardContent>
            <form onSubmit={handleSubmit} className="space-y-6">
                <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                    <div className="space-y-2">
                        <Label htmlFor="startLocation">Pickup Location</Label>
                        <Input id="startLocation" name="startLocation" defaultValue="123 Main St, Cityville" required />
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="endLocation">Destination</Label>
                        <Input id="endLocation" name="endLocation" defaultValue="789 Market Ave, Townburg" required />
                    </div>
                </div>
                <div>
                    <h3 className="text-sm font-medium mb-2">Driver Preferences</h3>
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                        <div className="space-y-2">
                            <Label htmlFor="language" className="flex items-center gap-1"><Languages size={14} /> Language</Label>
                             <Select name="language" defaultValue="English">
                                <SelectTrigger>
                                <SelectValue placeholder="Select language" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="English">English</SelectItem>
                                    <SelectItem value="Spanish">Spanish</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="gender" className="flex items-center gap-1"><User size={14} /> Gender</Label>
                             <Select name="gender" defaultValue="any">
                                <SelectTrigger>
                                <SelectValue placeholder="Select gender preference" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="any">Any</SelectItem>
                                    <SelectItem value="male">Male</SelectItem>
                                    <SelectItem value="female">Female</SelectItem>
                                </SelectContent>
                            </Select>
                        </div>
                    </div>
                </div>
                
                {loading ? (
                    <div className="space-y-4 pt-4">
                        <Skeleton className="h-10 w-full" />
                        <Skeleton className="h-20 w-full" />
                    </div>
                ) : (
                    <Button type="submit" className="w-full" size="lg">
                        <Sparkles className="mr-2" /> Find My AI Ride
                    </Button>
                )}
            </form>
        </CardContent>
    </Card>
  );
}

    