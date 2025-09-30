'use client';

import { useState, useEffect } from 'react';
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Check, X, MessageSquare, MapPin, User, Clock, Star } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { Chat } from '@/components/common/chat';
import { Alert, AlertTitle, AlertDescription } from '@/components/ui/alert';
import { Badge } from '../ui/badge';

type RideRequest = {
  id: string;
  rider: string;
  origin: string;
  destination: string;
  fare: number;
};

// Simulate a new ride request coming in
const mockRideRequest: RideRequest = {
  id: 'R-006',
  rider: 'Rider Riley',
  origin: '123 Main St, Cityville',
  destination: '789 Market Ave, Townburg',
  fare: 22.5,
};

export function IncomingRide() {
  const [request, setRequest] = useState<RideRequest | null>(null);
  const [status, setStatus] = useState<'pending' | 'accepted' | 'declined' | 'none'>('none');
  const [isChatOpen, setIsChatOpen] = useState(false);
  const { toast } = useToast();

  useEffect(() => {
    // Simulate receiving a request after a delay
    const timer = setTimeout(() => {
        if (status === 'none') {
            setRequest(mockRideRequest);
            setStatus('pending');
        }
    }, 8000); // Show request after 8s from rider confirming

    return () => clearTimeout(timer);
  }, [status]);


  const handleAccept = () => {
    setStatus('accepted');
    toast({
      title: 'Ride Accepted!',
      description: `You are now assigned to ride ${request?.id}.`,
    });
  };

  const handleDecline = () => {
    setStatus('declined');
    setRequest(null);
    toast({
      variant: 'destructive',
      title: 'Ride Declined',
      description: 'The ride request has been declined.',
    });
    // After declining, maybe show a new one after a delay
    setTimeout(() => setStatus('none'), 5000);
  };

  if (status === 'accepted') {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Ride in Progress</CardTitle>
                <CardDescription>You are on your way to pick up {request?.rider}.</CardDescription>
            </CardHeader>
            <CardContent>
                <Chat participant="Driver" />
            </CardContent>
        </Card>
    );
  }

  if (status !== 'pending' || !request) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Looking for rides...</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="flex items-center justify-center p-8 flex-col gap-4 text-center">
                    <div className="animate-pulse text-primary">
                        <MapPin size={48} />
                    </div>
                    <p className="text-muted-foreground">Waiting for the next ride request in your area.</p>
                </div>
            </CardContent>
        </Card>
    );
  }

  return (
    <Card className="border-primary border-2 animate-pulse-slow">
      <CardHeader>
        <CardTitle className="flex items-center justify-between">
          <span>New Ride Request!</span>
           <Badge variant="default" className="text-lg">${request.fare.toFixed(2)}</Badge>
        </CardTitle>
        <CardDescription>A new rider is looking for a trip.</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="space-y-2 text-sm">
            <div className="flex items-center gap-2"><User size={14} /> <strong>Rider:</strong> {request.rider}</div>
            <div className="flex items-start gap-2"><MapPin size={14} className="mt-0.5" /> <strong>From:</strong> {request.origin}</div>
            <div className="flex items-start gap-2"><MapPin size={14} className="mt-0.5" /> <strong>To:</strong> {request.destination}</div>
        </div>
      </CardContent>
      <CardFooter className="flex justify-between">
        <Button variant="destructive" onClick={handleDecline}>
          <X className="mr-2" /> Decline
        </Button>
        <div className="flex gap-2">
            <Button variant="outline" onClick={() => setIsChatOpen(prev => !prev)}>
                <MessageSquare className="mr-2" /> Chat
            </Button>
            <Button onClick={handleAccept}>
                <Check className="mr-2" /> Accept
            </Button>
        </div>
      </CardFooter>
      {isChatOpen && (
        <CardContent>
            <Chat participant="Driver" />
        </CardContent>
      )}
    </Card>
  );
}

// Add a subtle pulse animation for the border
const styles = `
    @keyframes pulse-slow {
        50% {
            border-color: hsl(var(--primary) / 0.5);
        }
    }
    .animate-pulse-slow {
        animation: pulse-slow 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }
`;
const styleSheet = typeof document !== 'undefined' ? document.createElement("style") : null;
if (styleSheet) {
    styleSheet.type = "text/css";
    styleSheet.innerText = styles;
    document.head.appendChild(styleSheet);
}
