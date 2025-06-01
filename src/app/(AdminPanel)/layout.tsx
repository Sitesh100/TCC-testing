import { ReactNode } from "react";

const AdminPanelLayout = ({ children }: { children: ReactNode }) => {
    return (
        <main>
            {children}
        </main>
    );
};

export default AdminPanelLayout;