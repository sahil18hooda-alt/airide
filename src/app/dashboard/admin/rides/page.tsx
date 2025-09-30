import { RecentRides } from "@/components/admin/recent-rides";

export default function AdminRidesPage() {
  return (
    <div className="grid gap-6">
       <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Manage Rides</h1>
        <p className="text-muted-foreground">
          View and manage all rides on the platform.
        </p>
      </div>
      <RecentRides />
    </div>
  );
}
