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

const driverLocation = { lat: 34.022235, lng: -118.283683 };
const pickupLocation = { lat: 34.052235, lng: -118.243683 }; // Los Angeles City Hall (original origin)
const destinationLocation = { lat: 34.062235, lng: -118.253683 };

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
                    origin: new google.maps.LatLng(pickupLocation.lat, pickupLocation.lng),
                    destination: new google.maps.LatLng(destinationLocation.lat, destinationLocation.lng),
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
        if (!directions) return pickupLocation;

        const route = directions.routes[0];
        if (!route || !route.overview_path) return pickupLocation;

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
                    center={pickupLocation}
                    zoom={14}
                    options={{ disableDefaultUI: true, styles: mapStyles }}
                >
                    {directions && <DirectionsRenderer directions={directions} options={{ suppressMarkers: true, preserveViewport: true, polylineOptions: { strokeColor: 'hsl(var(--primary))', strokeWeight: 4, strokeOpacity: 0.8 } }} />}
                    {carPosition && (
                        <Marker 
                            position={carPosition} 
                            icon={{
                                path: 'M18.92 6.01C18.72 5.42 18.16 5 17.5 5h-11c-.66 0-1.21.42-1.42 1.01L3 12v8c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-1h12v1c0 .55.45 1 1 1h1c.55 0 1-.45 1-1v-8l-2.08-5.99zM6.5 16c-.83 0-1.5-.67-1.5-1.5S5.67 13 6.5 13s1.5.67 1.5 1.5S7.33 16 6.5 16zm11 0c-.83 0-1.5-.67-1.5-1.5s.67-1.5 1.5-1.5 1.5.67 1.5 1.5-.67 1.5-1.5 1.5zM5 11l1.5-4.5h11L19 11H5z',
                                scale: 1.2,
                                rotation: directions && progress < 100 && carPosition ? google.maps.geometry.spherical.computeHeading(carPosition, directions.routes[0].overview_path.find(p => google.maps.geometry.spherical.computeDistanceBetween(p, carPosition) > 10) || destinationLocation) : 0,
                                fillColor: 'hsl(var(--primary))',
                                fillOpacity: 1,
                                strokeColor: 'hsl(var(--primary-foreground))',
                                strokeWeight: 1,
                                anchor: new google.maps.Point(12, 12),
                            }}
                        />
                    )}
                    <Marker position={pickupLocation} label="P" title="Pickup" />
                    <Marker position={destinationLocation} label="D" title="Destination" />
                </GoogleMap>
            ) : <Skeleton className="h-full w-full" />}
         
            <div className="absolute bottom-4 left-4 right-4 rounded-lg bg-background/80 p-4 backdrop-blur-sm">
                <p className="text-sm font-medium">Ride to Destination in progress</p>
                <Progress value={progress} className="mt-2 h-2" />
                <div className="flex justify-between text-xs text-muted-foreground mt-1">
                    <span>Pickup Point</span>
                    <span>Destination</span>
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
