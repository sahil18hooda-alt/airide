import { DynamicPricing } from "@/components/driver/dynamic-pricing";

export default function DriverPricingPage() {
  return (
    <div className="grid gap-6">
       <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">AI Dynamic Pricing</h1>
        <p className="text-muted-foreground">
          Get fair and transparent price suggestions for any ride.
        </p>
      </div>
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        <DynamicPricing />
      </div>
    </div>
  );
}
