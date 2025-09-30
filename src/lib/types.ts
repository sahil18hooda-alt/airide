export type UserRole = 'rider' | 'driver' | 'admin';

export type User = {
  name: string;
  email: string;
  avatar: string;
  role: UserRole;
};

export type Ride = {
  id: string;
  rider: string;
  driver: string;
  origin: string;
  destination: string;
  fare: number;
  status: 'Pending' | 'In Progress' | 'Completed' | 'Cancelled';
};
