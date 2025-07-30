"use client";

import { usePathname } from "next/navigation";
import logoImage from "@/assets/logo/tcclogo.svg";
import Link from "next/link";
import {
  LayoutDashboard,
  Calendar,
  Users,
  UserCheck,
  Globe,
  LogOut,
} from "lucide-react";

import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar";
import Image from "next/image";

const menuItems = [
  {
    title: "dashboard",
    url: "/admin/dashboard",
    icon: LayoutDashboard,
  },
  {
    title: "bookings",
    url: "/admin/bookings",
    icon: Calendar,
  },
  {
    title: "Team management",
    url: "/admin/team-management",
    icon: Users,
  },
  {
    title: "Therapist Management",
    url: "/admin/therapist-management",
    icon: UserCheck,
  },
  {
    title: "Website Management",
    url: "/admin/website-management",
    icon: Globe,
  },
  {
    title: "Log Out",
    url: "#",
    icon: LogOut,
  },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <Sidebar className="fixed h-full border-r w-[300px] py-[36px] pl-[40px] bg-[#F2FBFF]">
      <SidebarHeader className="bg-[#F2FBFF]">
        <div className="bg-[#F2FBFF]">
          <Image
            src={logoImage}
            alt="Logo"
            className="w-[85.48px] h-[27px] flex-shrink-0 aspect-[85.48/27] md:w-[170px] md:h-[51px] mb-[26px]"
          />
        </div>
      </SidebarHeader>
      <SidebarContent className="bg-[#F2FBFF] ">
        <SidebarGroup>
          <SidebarGroupContent>
            <SidebarMenu>
              {menuItems.map((item) => {
                const isActive = pathname === item.url;
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      asChild
                      isActive={isActive}
                      className={
                        isActive
                          ? " !text-[#00ADEE] text-[18px] mb-[26px] !bg-transparent border-r-4 rounded-[0px] border-[#00ADEE]"
                          : "text-[#757575] text-[18px] mb-[26px] bg-transparent"
                      }
                    >
                      <Link href={item.url} className="flex items-center gap-3">
                        <item.icon className="h-4 w-4" />
                        <span>{item.title}</span>
                      </Link>
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              })}
            </SidebarMenu>
          </SidebarGroupContent>
        </SidebarGroup>
      </SidebarContent>
    </Sidebar>
  );
}
