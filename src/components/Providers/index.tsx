import React from 'react';
import { Toaster } from 'sonner'

interface ProvidersProps {
    children: React.ReactNode;
}

const Providers: React.FC<ProvidersProps> = ({ children }) => {
    return (
        <>
            <Toaster />
            {children}
        </>
    );
};

export default Providers;