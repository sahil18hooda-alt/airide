'use client';

import Link from 'next/link';
import Image from 'next/image';
import { LogOut } from 'lucide-react';

import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Button } from '@/components/ui/button';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import type { UserRole } from '@/lib/types';
import { PlaceHolderImages } from '@/lib/placeholder-images';

interface UserNavProps {
  role: UserRole;
}

const getUserData = (role: UserRole) => {
  switch (role) {
    case 'driver':
      return {
        name: 'Driver Dan',
        email: 'dan.d@airide.com',
        avatarId: 'driver-avatar',
      };
    case 'admin':
      return {
        name: 'Admin Alice',
        email: 'alice.a@airide.com',
        avatarId: 'admin-avatar',
      };
    case 'rider':
    default:
      return {
        name: 'Rider Riley',
        email: 'riley.r@airide.com',
        avatarId: 'rider-avatar',
      };
  }
};

export function UserNav({ role }: UserNavProps) {
  const userData = getUserData(role);
  const avatar = PlaceHolderImages.find((img) => img.id === userData.avatarId);

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" className="relative h-8 w-8 rounded-full">
          <Avatar className="h-8 w-8">
            {avatar && (
              <AvatarImage
                src={avatar.imageUrl}
                alt={userData.name}
                data-ai-hint={avatar.imageHint}
              />
            )}
            <AvatarFallback>{userData.name.charAt(0)}</AvatarFallback>
          </Avatar>
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-56" align="end" forceMount>
        <DropdownMenuLabel className="font-normal">
          <div className="flex flex-col space-y-1">
            <p className="text-sm font-medium leading-none">{userData.name}</p>
            <p className="text-xs leading-none text-muted-foreground">
              {userData.email}
            </p>
            <p className="mt-1 text-xs capitalize text-primary">
              {role}
            </p>
          </div>
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {/* Add more items here if needed */}
        </DropdownMenuGroup>
        <DropdownMenuSeparator />
        <DropdownMenuItem asChild>
          <Link href="/login">
            <LogOut className="mr-2 h-4 w-4" />
            <span>Log out</span>
          </Link>
        </DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
