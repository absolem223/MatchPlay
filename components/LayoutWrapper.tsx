"use client";
import React, { useState, useEffect } from "react";
import { SplashScreen } from "@/components/SplashScreen";
import { KineticController } from "@/components/KineticController";

export function LayoutWrapper({ children }: { children: React.ReactNode }) {
    const [loading, setLoading] = useState(true);
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
    }, []);

    if (!mounted) return null;

    return (
        <>
            <KineticController />
            {loading && <SplashScreen onFinish={() => setLoading(false)} />}
            <div className={`transition-opacity duration-1000 ${loading ? 'opacity-0' : 'opacity-100'}`}>
                {children}
            </div>
        </>
    );
}
