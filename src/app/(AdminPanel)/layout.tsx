import { ReactNode } from "react";
import type { Metadata } from "next";


export const metadata: Metadata = {
  title: "The Composition Collaborative - Dashboard",
  description: "Dashboard for managing bookings and appointments",
};

const AdminPanelLayout = ({ children }: { children: ReactNode }) => {
    return (
        <html lang="en">
            <body>
                <main>
                    {children}
                </main>
            </body>
        </html>
    );
};

export default AdminPanelLayout;