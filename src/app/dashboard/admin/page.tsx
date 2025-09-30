import { Analytics } from "@/components/admin/analytics";
import { RecentRides } from "@/components/admin/recent-rides";

export default function AdminDashboard() {
  return (
    <div className="grid gap-6">
       <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Admin Dashboard</h1>
        <p className="text-muted-foreground">
          Monitor platform activity and get AI-powered insights.
        </p>
      </div>

      <Analytics />
      <RecentRides />
    </div>
  );
}
