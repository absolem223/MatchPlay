"use client";

export type GestureType = "PALM" | "THUMB_UP" | "HUSH" | "NONE";

export const KINETIC_EVENTS = {
    GESTURE: "matchplay-kinetic-gesture",
    SYNC: "matchplay-kinetic-sync",
};

export const emitKineticGesture = (gesture: GestureType) => {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(KINETIC_EVENTS.GESTURE, { detail: gesture }));
    }
};

export const emitKineticSync = (rotation: { x: number; y: number }) => {
    if (typeof window !== "undefined") {
        window.dispatchEvent(new CustomEvent(KINETIC_EVENTS.SYNC, { detail: rotation }));
    }
};
