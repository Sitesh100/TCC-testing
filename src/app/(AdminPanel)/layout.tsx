import { ReactNode } from "react";
import type { Metadata } from "next";
import { SidebarInset, SidebarProvider } from "@/components/ui/sidebar";
import { AppSidebar } from "@/components/modules/adminDashboard/app-sidebar";


export const metadata: Metadata = {
    title: "The Composition Collaborative - Dashboard",
    description: "Dashboard for managing bookings and appointments",
};

const AdminPanelLayout = ({ children }: { children: ReactNode }) => {
    return (

        <SidebarProvider>
            <AppSidebar />
            <SidebarInset>{children}</SidebarInset>
        </SidebarProvider>

    );
};

export default AdminPanelLayout;