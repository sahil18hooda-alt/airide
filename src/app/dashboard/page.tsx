import { Shield, Sparkles } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { RequestRide } from '@/components/rider/request-ride';

export default function RiderDashboard() {
  return (
    <div className="grid gap-6">
      <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Rider Dashboard</h1>
        <p className="text-muted-foreground">
          Welcome back, Rider Riley! Ready for your next AI-powered journey?
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <RequestRide />
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Shield className="text-primary" />
              <span>AI Ride Safety Guardian</span>
            </CardTitle>
            <CardDescription>
              Your safety is our priority, monitored in real-time.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
             <div className="flex items-center justify-between rounded-lg border p-4">
                <div>
                    <p className="font-medium">Current Ride Status</p>
                    <p className="text-sm text-muted-foreground">No active ride</p>
                </div>
                <div className="h-2.5 w-2.5 rounded-full bg-muted-foreground" />
             </div>
             <p className="text-sm text-muted-foreground">The AI guardian actively monitors for sudden stops, long detours, and abnormal delays. In case of an anomaly, we'll check in and can alert your emergency contacts.</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
