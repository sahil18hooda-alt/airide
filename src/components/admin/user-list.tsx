import { User } from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Avatar, AvatarFallback, AvatarImage } from '../ui/avatar';
import { PlaceHolderImages } from '@/lib/placeholder-images';

const users = [
  { id: 'U-001', name: 'Rider Riley', email: 'riley.r@airide.com', role: 'rider', avatarId: 'rider-avatar' },
  { id: 'U-002', name: 'Driver Dan', email: 'dan.d@airide.com', role: 'driver', avatarId: 'driver-avatar' },
  { id: 'U-003', name: 'Admin Alice', email: 'alice.a@airide.com', role: 'admin', avatarId: 'admin-avatar' },
  { id: 'U-004', name: 'Sam Smith', email: 'sam.s@example.com', role: 'rider', avatarId: '' },
  { id: 'U-005', name: 'Jane Doe', email: 'jane.d@example.com', role: 'rider', avatarId: '' },
  { id: 'U-006', name: 'Driver Dave', email: 'dave.d@airide.com', role: 'driver', avatarId: '' },
];

export function UserList() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <User className="text-primary" />
          <span>Platform Users</span>
        </CardTitle>
        <CardDescription>
          A list of all registered users.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>User</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Role</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {users.map((user) => {
              const avatar = PlaceHolderImages.find((img) => img.id === user.avatarId);
              return (
              <TableRow key={user.id}>
                <TableCell className="font-medium">
                    <div className="flex items-center gap-3">
                        <Avatar className="h-8 w-8">
                            {avatar && (
                                <AvatarImage
                                    src={avatar.imageUrl}
                                    alt={user.name}
                                    data-ai-hint={avatar.imageHint}
                                />
                            )}
                            <AvatarFallback>{user.name.charAt(0)}</AvatarFallback>
                        </Avatar>
                        <span>{user.name}</span>
                    </div>
                </TableCell>
                <TableCell>{user.email}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      user.role === 'admin'
                        ? 'destructive'
                        : user.role === 'driver'
                        ? 'secondary'
                        : 'default'
                    }
                    className="capitalize"
                  >
                    {user.role}
                  </Badge>
                </TableCell>
              </TableRow>
            )})}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
