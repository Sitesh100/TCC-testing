import { ServiceProviderProvider } from '@/context/ServiceProviderContext';
import React from 'react';
import { Toaster } from 'sonner'

interface ProvidersProps {
    children: React.ReactNode;
}

const Providers: React.FC<ProvidersProps> = ({ children }) => {
    return (
        <>
            <Toaster />
            <ServiceProviderProvider >

                {children}
            </ServiceProviderProvider>
        </>
    );
};

export default Providers;