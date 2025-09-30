import { Car } from 'lucide-react';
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
import type { Ride } from '@/lib/types';

const rides: Ride[] = [
  { id: 'R-001', rider: 'Rider Riley', driver: 'Driver Dan', origin: '123 Main St', destination: '789 Market Ave', fare: 25.50, status: 'Completed' },
  { id: 'R-002', rider: 'Sam Smith', driver: 'Driver Dave', origin: '456 Oak Ln', destination: '101 Pine Rd', fare: 15.75, status: 'In Progress' },
  { id: 'R-003', rider: 'Jane Doe', driver: 'Driver Daisy', origin: '222 Birch Blvd', destination: '333 Elm Ct', fare: 32.00, status: 'Completed' },
  { id: 'R-004', rider: 'John Appleseed', driver: 'Driver Dan', origin: '555 Cedar St', destination: '999 Maple Dr', fare: 18.25, status: 'Pending' },
  { id: 'R-005', rider: 'Emily White', driver: 'Driver Dave', origin: '777 Spruce Way', destination: '888 Willow Path', fare: 21.00, status: 'Cancelled' },
];

export function RecentRides() {
  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Car className="text-primary" />
          <span>Recent Rides</span>
        </CardTitle>
        <CardDescription>
          A log of the most recent rides on the platform.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Ride ID</TableHead>
              <TableHead>Rider</TableHead>
              <TableHead>Driver</TableHead>
              <TableHead>Status</TableHead>
              <TableHead className="text-right">Fare</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rides.map((ride) => (
              <TableRow key={ride.id}>
                <TableCell className="font-medium">{ride.id}</TableCell>
                <TableCell>{ride.rider}</TableCell>
                <TableCell>{ride.driver}</TableCell>
                <TableCell>
                  <Badge
                    variant={
                      ride.status === 'Completed'
                        ? 'default'
                        : ride.status === 'In Progress'
                        ? 'secondary'
                        : 'destructive'
                    }
                    className={
                        ride.status === 'Completed' ? 'bg-green-500/80 hover:bg-green-500/70 text-primary-foreground' : 
                        ride.status === 'In Progress' ? 'bg-blue-500/80 hover:bg-blue-500/70 text-primary-foreground' : 
                        ride.status === 'Pending' ? 'bg-yellow-500/80 hover:bg-yellow-500/70 text-primary-foreground' : ''
                    }
                  >
                    {ride.status}
                  </Badge>
                </TableCell>
                <TableCell className="text-right">
                  ${ride.fare.toFixed(2)}
                </TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </CardContent>
    </Card>
  );
}
