import Link from 'next/link';
import Image from 'next/image';
import { Car, User, Shield } from 'lucide-react';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Icons } from '@/components/icons';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const loginBg = PlaceHolderImages.find((img) => img.id === 'login-bg');

export default function LoginPage() {
  return (
    <div className="relative flex min-h-screen flex-col items-center justify-center">
      {loginBg && (
        <Image
          src={loginBg.imageUrl}
          alt={loginBg.description}
          fill
          className="absolute inset-0 z-0 h-full w-full object-cover"
          data-ai-hint={loginBg.imageHint}
        />
      )}
      <div className="absolute inset-0 z-10 bg-background/80 backdrop-blur-sm"></div>
      <div className="relative z-20 flex flex-col items-center space-y-8">
        <div className="flex items-center space-x-4">
          <Icons.logo className="h-16 w-16 text-primary" />
          <h1 className="font-headline text-6xl font-bold tracking-tighter text-foreground">
            AiRide
          </h1>
        </div>
        <p className="max-w-2xl text-center text-lg text-muted-foreground">
          The future of mobility is here. Experience the smartest, safest, and
          most efficient way to travel, powered by AI.
        </p>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
          <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <User className="text-primary" />
                <span>Rider</span>
              </CardTitle>
              <CardDescription>
                Find the perfect ride, optimized just for you.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/dashboard">Login as Rider</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Car className="text-primary" />
                <span>Driver</span>
              </CardTitle>
              <CardDescription>
                Maximize your earnings with AI-powered insights.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/dashboard/driver">Login as Driver</Link>
              </Button>
            </CardContent>
          </Card>

          <Card className="transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Shield className="text-primary" />
                <span>Admin</span>
              </CardTitle>
              <CardDescription>
                Monitor and manage the entire platform.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button asChild className="w-full">
                <Link href="/dashboard/admin">Login as Admin</Link>
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
