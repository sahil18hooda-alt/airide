import { DemandForecasting } from "@/components/driver/demand-forecasting";
import { DynamicPricing } from "@/components/driver/dynamic-pricing";

export default function DriverDashboard() {
  return (
    <div className="grid gap-6">
       <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Driver Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, Driver Dan! Let's maximize your earnings with AI.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DemandForecasting />
        <DynamicPricing />
      </div>
    </div>
  );
}
