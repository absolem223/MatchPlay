"use client";
import { useState, useEffect } from "react";
import { KINETIC_EVENTS } from "@/lib/kinetic-events";

interface HeadRotation {
    x: number;
    y: number;
}

export function useKinetic(activeTab: string, setActiveTab: (tab: string) => void) {
    const [headRotation, setHeadRotation] = useState<HeadRotation>({ x: 0, y: 0 });
    const [avatarImage, setAvatarImage] = useState<string | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem('matchplay_avatar');
        if (saved) setAvatarImage(saved);

        const handleStorage = () => {
            const current = localStorage.getItem('matchplay_avatar');
            setAvatarImage(current);
        };

        const handleKineticSync = (e: any) => {
            setHeadRotation(e.detail);
        };

        const handleKineticGesture = (e: any) => {
            const gesture = e.detail;
            if (gesture === "PALM" && activeTab !== "hub") {
                setActiveTab("hub");
            }
        };

        window.addEventListener('storage', handleStorage);
        window.addEventListener(KINETIC_EVENTS.SYNC, handleKineticSync);
        window.addEventListener(KINETIC_EVENTS.GESTURE, handleKineticGesture);

        return () => {
            window.removeEventListener('storage', handleStorage);
            window.removeEventListener(KINETIC_EVENTS.SYNC, handleKineticSync);
            window.removeEventListener(KINETIC_EVENTS.GESTURE, handleKineticGesture);
        };
    }, [activeTab, setActiveTab]);

    return { headRotation, avatarImage, setAvatarImage };
}
