import { DemandForecasting } from "@/components/driver/demand-forecasting";

export default function DriverDemandPage() {
  return (
    <div className="grid gap-6">
       <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Demand Forecaster</h1>
        <p className="text-muted-foreground">
          Find out where your next ride is waiting.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DemandForecasting />
      </div>
    </div>
  );
}
