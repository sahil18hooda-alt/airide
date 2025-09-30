'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import {
  Car,
  LayoutDashboard,
  Map,
  Shield,
  Star,
  User,
  Zap,
} from 'lucide-react';
import { cn } from '@/lib/utils';
import { buttonVariants } from '@/components/ui/button';

interface MainNavProps {
  role: 'rider' | 'driver' | 'admin';
}

const riderLinks = [
  { href: '/dashboard', label: 'Request Ride', icon: Car },
  { href: '/dashboard/safety', label: 'Safety Guardian', icon: Shield },
];

const driverLinks = [
  { href: '/dashboard/driver', label: 'Dashboard', icon: LayoutDashboard },
  { href: '/dashboard/driver/demand', label: 'Demand Forecast', icon: Map },
  { href: '/dashboard/driver/pricing', label: 'Pricing Tool', icon: Zap },
];

const adminLinks = [
  { href: '/dashboard/admin', label: 'Analytics', icon: LayoutDashboard },
  { href: '/dashboard/admin/rides', label: 'Rides', icon: Car },
  { href: '/dashboard/admin/users', label: 'Users', icon: User },
];

export function MainNav({ role }: MainNavProps) {
  const pathname = usePathname();
  let links: { href: string; label: string; icon: React.ElementType }[] = [];

  switch (role) {
    case 'driver':
      links = driverLinks;
      break;
    case 'admin':
      links = adminLinks;
      break;
    case 'rider':
    default:
      links = riderLinks;
      break;
  }

  return (
    <nav className="flex flex-col gap-2 p-2">
      {links.map(({ href, label, icon: Icon }) => (
        <Link
          key={href}
          href={href}
          className={cn(
            buttonVariants({
              variant: pathname === href ? 'secondary' : 'ghost',
              size: 'default',
            }),
            'justify-start'
          )}
        >
          <Icon className="mr-2 h-4 w-4" />
          {label}
        </Link>
      ))}
    </nav>
  );
}
