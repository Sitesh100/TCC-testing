"use client";

import { createContext, useContext, useState, ReactNode } from "react";

type ServiceProviderContextType = {
    service: string[];
    setService: (services: string[]) => void;
    providerName: string;
    setProviderName: (name: string) => void;
};

const ServiceProviderContext = createContext<ServiceProviderContextType | undefined>(undefined);

export const ServiceProviderProvider = ({ children }: { children: ReactNode }) => {
    const [service, setService] = useState<string[]>([]);
    const [providerName, setProviderName] = useState<string>("");

    return (
        <ServiceProviderContext.Provider value={{ service, setService, providerName, setProviderName }}>
            {children}
        </ServiceProviderContext.Provider>
    );
};

export const useServiceProvider = () => {
    const context = useContext(ServiceProviderContext);
    if (!context) {
        throw new Error("useServiceProvider must be used within ServiceProviderProvider");
    }
    return context;
};
