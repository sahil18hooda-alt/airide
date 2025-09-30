import { DemandForecasting } from "@/components/driver/demand-forecasting";
import { DynamicPricing } from "@/components/driver/dynamic-pricing";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Map, Zap, ArrowRight } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";

export default function DriverDashboard() {
  return (
    <div className="grid gap-6">
       <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Driver Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, Driver Dan! Let's maximize your earnings with AI.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Map className="text-primary" />
              <span>Demand Forecaster</span>
            </CardTitle>
            <CardDescription>
              Predict where the highest demand will be.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-muted-foreground">
              Use our AI to find hotspots for ride requests based on time of day, local events, and historical data. Drive smarter, not harder.
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild>
                <Link href="/dashboard/driver/demand">
                    Find Hotspots <ArrowRight className="ml-2" />
                </Link>
            </Button>
          </CardFooter>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Zap className="text-primary" />
              <span>Dynamic Pricing</span>
            </CardTitle>
            <CardDescription>
              Get optimal price suggestions for any ride.
            </CardDescription>
          </CardHeader>
          <CardContent>
             <p className="text-sm text-muted-foreground">
              Our AI calculates the best price based on distance, duration, demand, and weather to ensure you're compensated fairly for every trip.
            </p>
          </CardContent>
          <CardFooter>
            <Button asChild>
                <Link href="/dashboard/driver/pricing">
                    Suggest a Price <ArrowRight className="ml-2" />
                </Link>
            </Button>
          </CardFooter>
        </Card>
      </div>
    </div>
  );
}
