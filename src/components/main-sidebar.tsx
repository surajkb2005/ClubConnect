"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LogOut,
  User,
  LayoutDashboard,
  Box,
  Library,
  Shield,
  FileClock,
  Warehouse
} from "lucide-react";

import {
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarFooter,
  SidebarTrigger,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarGroup,
  SidebarGroupLabel,
} from "@/components/ui/sidebar";
import { ClubConnectLogo } from "./icons";
import { Avatar, AvatarFallback, AvatarImage } from "./ui/avatar";
import { users } from "@/lib/data";

// In a real app, you'd get this from your auth context
const currentUser = users[1]; // Mock: Bob, club_admin

const studentNav = [
  { href: "/dashboard/student", label: "Dashboard", icon: <LayoutDashboard /> },
  { href: "/dashboard/student/browse", label: "Browse Items", icon: <Box /> },
  { href: "/dashboard/student/my-items", label: "My Items", icon: <Library /> },
];

const adminNav = [
  { href: "/dashboard/admin", label: "Dashboard", icon: <LayoutDashboard /> },
  { href: "/dashboard/admin/inventory", label: "Inventory", icon: <Warehouse /> },
  { href: "/dashboard/admin/requests", label: "Requests", icon: <FileClock /> },
];

export function MainSidebar() {
  const pathname = usePathname();
  const navItems = currentUser.role === "club_admin" ? adminNav : studentNav;

  return (
    <Sidebar>
      <SidebarHeader>
        <div className="flex items-center gap-2">
          <ClubConnectLogo className="w-6 h-6 text-primary" />
          <span className="text-lg font-semibold font-headline">ClubConnect</span>
        </div>
        <SidebarTrigger />
      </SidebarHeader>
      <SidebarContent>
        <SidebarMenu>
          {navItems.map((item) => (
            <SidebarMenuItem key={item.href}>
              <SidebarMenuButton
                asChild
                isActive={pathname === item.href}
                tooltip={item.label}
              >
                <Link href={item.href}>
                  {item.icon}
                  <span>{item.label}</span>
                </Link>
              </SidebarMenuButton>
            </SidebarMenuItem>
          ))}
        </SidebarMenu>
      </SidebarContent>
      <SidebarFooter>
        <div className="flex items-center gap-2 p-2 rounded-md bg-muted/60">
           <Avatar className="h-9 w-9">
              <AvatarImage src={`https://avatar.vercel.sh/${currentUser.username}.png`} alt={currentUser.username} />
              <AvatarFallback>{currentUser.username.charAt(0)}</AvatarFallback>
            </Avatar>
            <div className="flex flex-col text-sm truncate">
                <span className="font-semibold text-foreground/90">{currentUser.username}</span>
                <span className="text-muted-foreground">{currentUser.collegeId}</span>
            </div>
            <Button variant="ghost" size="icon" className="ml-auto shrink-0">
                <LogOut className="w-4 h-4"/>
            </Button>
        </div>
      </SidebarFooter>
    </Sidebar>
  );
}
