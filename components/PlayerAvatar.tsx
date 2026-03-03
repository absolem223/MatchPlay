"use client";
import React from "react";
import { User } from "lucide-react";

interface PlayerAvatarProps {
    avatarImage: string | null;
    headRotation: { x: number; y: number };
}

export const PlayerAvatar = React.memo(function PlayerAvatar({
    avatarImage,
    headRotation
}: PlayerAvatarProps) {
    return (
        <div className="relative mx-auto w-fit">
            <div
                className="w-40 h-40 rounded-[2rem] bg-slate-950 border-[4px] border-white/10 overflow-hidden shadow-2xl transition-all duration-300 ease-out"
                style={{ transform: `rotateX(${-headRotation.y}deg) rotateY(${headRotation.x}deg)` }}
            >
                {avatarImage ? (
                    <img src={avatarImage} className="w-full h-full object-cover" alt="Avatar" />
                ) : (
                    <div className="w-full h-full flex items-center justify-center bg-slate-900">
                        <User className="w-16 h-16 text-white/20" />
                    </div>
                )}
            </div>
        </div>
    );
}, (prev, next) => {
    // Custom comparison to only re-render if rotation or image changes
    return prev.avatarImage === next.avatarImage &&
        prev.headRotation.x === next.headRotation.x &&
        prev.headRotation.y === next.headRotation.y;
});
