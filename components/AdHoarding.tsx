"use client";
import React from "react";
import { Zap, Shield, Cpu, Monitor, CpuIcon, Gamepad2 } from "lucide-react";

export function AdHoarding() {
    const brands = [
        { name: "NVIDIA GEFORCE", icon: Cpu, color: "text-green-500" },
        { name: "RAZER CHROMA", icon: Zap, color: "text-green-400" },
        { name: "INTEL CORE i9", icon: CpuIcon, color: "text-blue-500" },
        { name: "LOGITECH G", icon: Gamepad2, color: "text-sky-400" },
        { name: "MATCHPLAY PROTOCOL", icon: Shield, color: "text-brand-primary" },
        { name: "HYPERX CLOUD", icon: Monitor, color: "text-red-500" },
    ];

    return (
        <div className="w-full bg-black/60 border-y border-white/5 py-4 overflow-hidden relative">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10" />

            <div className="flex whitespace-nowrap animate-marquee">
                {[...brands, ...brands].map((brand, i) => (
                    <div key={i} className="flex items-center gap-12 px-12 border-x border-white/5 group glow-banner">
                        <brand.icon className={`w-5 h-5 ${brand.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
                        <span className="text-[10px] font-black italic brand-font tracking-[0.4em] text-white/30 group-hover:text-white/80 transition-colors uppercase">
                            {brand.name}
                        </span>
                    </div>
                ))}
            </div>

            <style jsx>{`
                @keyframes marquee {
                    0% { transform: translateX(0); }
                    100% { transform: translateX(-50%); }
                }
                .animate-marquee {
                    animation: marquee 30s linear infinite;
                }
            `}</style>
        </div>
    );
}
