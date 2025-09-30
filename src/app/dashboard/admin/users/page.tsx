import { UserList } from "@/components/admin/user-list";

export default function AdminUsersPage() {
  return (
    <div className="grid gap-6">
       <div className="space-y-2">
        <h1 className="text-3xl font-bold tracking-tight">Manage Users</h1>
        <p className="text-muted-foreground">
          View and manage all users on the platform.
        </p>
      </div>
      <UserList />
    </div>
  );
}
