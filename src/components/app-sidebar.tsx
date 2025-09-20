'use client'

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
} from '@/components/ui/sidebar';
import { Logo } from '@/components/logo';
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import { Separator } from '@/components/ui/separator';
import { LogOut, MessageSquare, Settings, User, Users } from 'lucide-react';
import { usePathname } from 'next/navigation';
import Link from 'next/link';
import { getCurrentUser } from '@/lib/data';

const user = getCurrentUser();

export function AppSidebar() {
  const pathname = usePathname();

  const menuItems = [
    { href: '/dashboard', icon: Users, label: 'Discover' },
    { href: '/chat', icon: MessageSquare, label: 'Chats' },
    { href: '/profile', icon: User, label: 'Profile' },
  ];

  return (
    <Sidebar>
      <SidebarHeader>
        <Logo />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {menuItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton asChild isActive={pathname.startsWith(item.href)}>
                <Link href={item.href}>
                  <item.icon />
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <Separator />
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
                <Settings />
                <span>Settings</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
          <SidebarMenuItem>
            <SidebarMenuButton asChild>
                <Link href="/">
                    <LogOut />
                    <span>Log Out</span>
                </Link>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
        <Link href="/profile">
        <div className="flex items-center gap-3 p-2 rounded-md hover:bg-accent cursor-pointer">
            <Avatar>
                <AvatarImage src={user?.profilePicture} alt={user?.name} />
                <AvatarFallback>{user?.name.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col">
                <span className="font-semibold text-sm text-foreground">{user?.name}</span>
                <span className="text-xs text-muted-foreground">View profile</span>
            </div>
        </div>
        </Link>
      </SidebarFooter>
    </Sidebar>
  );
}
