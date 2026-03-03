"use client";
import React, { useState, useEffect } from "react";
import { Zap, Trophy, MessageSquare } from "lucide-react";

const mockScores = [
    { match: "CYBER_VANGUARD vs OMEGA_STRIKE", score: "12 - 10", status: "LIVE", type: "tournament" },
    { match: "TITAN_ELITE vs NEON_RAIDERS", score: "02:15 PM", status: "SCHEDULED", type: "upcoming" },
    { match: "GAMERNODES vs VOID_SQUAD", score: "16 - 12", status: "FINAL", type: "result" },
    { match: "NEW RECORD: 50.2k Viewers on PRO_MASTERS", score: "TRENDING", status: "NEWS", type: "news" },
];

export function MatchTicker() {
    return (
        <div className="w-full bg-slate-950/60 border-y border-white/5 py-4 overflow-hidden relative group">
            <div className="absolute inset-y-0 left-0 w-32 bg-gradient-to-r from-slate-950 to-transparent z-10" />
            <div className="absolute inset-y-0 right-0 w-32 bg-gradient-to-l from-slate-950 to-transparent z-10" />

            <div className="flex animate-marquee whitespace-nowrap gap-12 items-center">
                {/* Double the list for seamless loop */}
                {[...mockScores, ...mockScores].map((item, i) => (
                    <div key={i} className="flex items-center gap-4 border-r border-white/10 pr-12 last:border-0 h-8">
                        <div className={`px-2 py-0.5 rounded text-[8px] font-black uppercase tracking-tighter ${item.type === 'tournament' ? 'bg-red-600 text-white animate-pulse' :
                                item.type === 'result' ? 'bg-green-600 text-white' :
                                    'bg-brand-primary/20 text-brand-primary'
                            }`}>
                            {item.status}
                        </div>
                        <p className="text-[10px] font-black uppercase italic tracking-tighter text-white">
                            {item.match}
                        </p>
                        <span className="text-[10px] font-black brand-font text-brand-secondary">
                            {item.score}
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
                    animation: marquee 40s linear infinite;
                }
                .group:hover .animate-marquee {
                    animation-play-state: paused;
                }
            `}</style>
        </div>
    );
}
