// src/components/safety/ride-map.tsx
'use client';
import { useState, useEffect, useMemo } from 'react';
import { GoogleMap, useJsApiLoader, DirectionsRenderer, Marker } from '@react-google-maps/api';
import { MapPin } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { Skeleton } from '../ui/skeleton';

interface RideMapProps {
  progress: number;
}

const origin = { lat: 34.052235, lng: -118.243683 }; // Los Angeles
const destination = { lat: 34.152235, lng: -118.343683 }; // A bit north of LA

const mapContainerStyle = {
  width: '100%',
  height: '100%',
};

export function RideMap({ progress }: RideMapProps) {
    const { isLoaded, loadError } = useJsApiLoader({
        googleMapsApiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || "",
    });

    const [directions, setDirections] = useState<google.maps.DirectionsResult | null>(null);

    useEffect(() => {
        if (isLoaded) {
            const directionsService = new google.maps.DirectionsService();
            directionsService.route(
                {
                    origin: new google.maps.LatLng(origin.lat, origin.lng),
                    destination: new google.maps.LatLng(destination.lat, destination.lng),
                    travelMode: google.maps.TravelMode.DRIVING,
                },
                (result, status) => {
                    if (status === google.maps.DirectionsStatus.OK) {
                        setDirections(result);
                    } else {
                        console.error(`error fetching directions ${result}`);
                    }
                }
            );
        }
    }, [isLoaded]);

    const carPosition = useMemo(() => {
        if (!directions) return origin;

        const route = directions.routes[0];
        if (!route || !route.overview_path) return origin;

        const path = route.overview_path;
        const totalDistance = google.maps.geometry.spherical.computeLength(path);
        const distanceCovered = totalDistance * (progress / 100);

        let currentDistance = 0;
        for (let i = 0; i < path.length - 1; i++) {
            const segmentDistance = google.maps.geometry.spherical.computeDistanceBetween(path[i], path[i+1]);
            if (currentDistance + segmentDistance >= distanceCovered) {
                const fraction = (distanceCovered - currentDistance) / segmentDistance;
                return google.maps.geometry.spherical.interpolate(path[i], path[i+1], fraction);
            }
            currentDistance += segmentDistance;
        }

        return path[path.length -1];
    }, [progress, directions]);

    if (loadError) {
        return <Card><CardContent className="p-4">Error loading map. Please ensure your API key is correct.</CardContent></Card>;
    }


  return (
    <Card>
      <CardContent className="p-4">
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-lg">
            {isLoaded ? (
                 <GoogleMap
                    mapContainerStyle={mapContainerStyle}
                    center={origin}
                    zoom={12}
                    options={{ disableDefaultUI: true, styles: mapStyles }}
                >
                    {directions && <DirectionsRenderer directions={directions} options={{ suppressMarkers: true, preserveViewport: true }} />}
                    {carPosition && (
                        <Marker 
                            position={carPosition} 
                            icon={{
                                path: google.maps.SymbolPath.FORWARD_CLOSED_ARROW,
                                scale: 5,
                                rotation: directions ? google.maps.geometry.spherical.computeHeading(directions.routes[0].overview_path[Math.floor(directions.routes[0].overview_path.length * progress / 100)], directions.routes[0].overview_path[Math.floor(directions.routes[0].overview_path.length * progress / 100) + 1] || directions.routes[0].overview_path[directions.routes[0].overview_path.length -1]) : 0,
                                fillColor: 'hsl(var(--primary))',
                                fillOpacity: 1,
                                strokeColor: 'hsl(var(--primary-foreground))',
                                strokeWeight: 2,
                            }}
                        />
                    )}
                    <Marker position={origin} label="A" />
                    <Marker position={destination} label="B" />
                </GoogleMap>
            ) : <Skeleton className="h-full w-full" />}
         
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


const mapStyles = [
    {
        "featureType": "all",
        "elementType": "labels.text.fill",
        "stylers": [
            {
                "color": "hsl(var(--muted-foreground))"
            }
        ]
    },
    {
        "featureType": "all",
        "elementType": "labels.text.stroke",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "all",
        "elementType": "labels.icon",
        "stylers": [
            {
                "visibility": "off"
            }
        ]
    },
    {
        "featureType": "administrative",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "hsl(var(--card))"
            }
        ]
    },
    {
        "featureType": "administrative",
        "elementType": "geometry.stroke",
        "stylers": [
            {
                "color": "hsl(var(--border))"
            },
            {
                "weight": 1.2
            }
        ]
    },
    {
        "featureType": "landscape",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "hsl(var(--secondary))"
            }
        ]
    },
    {
        "featureType": "poi",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "hsl(var(--muted))"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry.fill",
        "stylers": [
            {
                "color": "hsl(var(--border))"
            }
        ]
    },
    {
        "featureType": "road.highway",
        "elementType": "geometry.stroke",
        "stylers": [
            {
                "color": "hsl(var(--border))"
            },
            {
                "lightness": -40
            }
        ]
    },
    {
        "featureType": "road.arterial",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "hsl(var(--border))"
            }
        ]
    },
    {
        "featureType": "road.local",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "hsl(var(--border))"
            }
        ]
    },
    {
        "featureType": "transit",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "hsl(var(--muted))"
            }
        ]
    },
    {
        "featureType": "water",
        "elementType": "geometry",
        "stylers": [
            {
                "color": "hsl(var(--background))"
            }
        ]
    }
];
