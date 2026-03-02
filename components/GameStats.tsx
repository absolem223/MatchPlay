"use client";
import React, { useState, useEffect } from "react";
import { Gamepad2, Trophy, Clock, TrendingUp, Star } from "lucide-react";

const mockStats = [
    { name: "Counter-Strike 2", hours: "1,240 hrs", rank: "Oro", color: "text-amber-500", progress: 95, barColor: "from-amber-600 to-amber-300" },
    { name: "Dota 2", hours: "850 hrs", rank: "Saphiro", color: "text-blue-400", progress: 78, barColor: "from-blue-600 to-blue-300" },
    { name: "Valorant", hours: "320 hrs", rank: "Platino", color: "text-cyan-300", progress: 62, barColor: "from-cyan-600 to-cyan-300" },
];

export function GameStats() {
    const [animatedWidths, setAnimatedWidths] = useState<number[]>(mockStats.map(() => 0));

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedWidths(mockStats.map(s => s.progress));
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    return (
        <div className="p-8 rounded-3xl game-card glow-blue bg-slate-900 border-white/5">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h3 className="text-2xl font-black italic tracking-tighter brand-font">RENDIMIENTO <span className="text-brand-primary underline decoration-4 underline-offset-8 decoration-brand-primary/20 leading-relaxed">ELITE</span></h3>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1 mt-2">Nivel táctico coordinado por Matchy</p>
                </div>
                <div className="p-3 bg-green-500/10 rounded-2xl border border-green-500/20">
                    <TrendingUp className="w-6 h-6 text-green-400" />
                </div>
            </div>

            <div className="space-y-6">
                {mockStats.map((stat, i) => (
                    <div key={i} className="p-6 game-card bg-slate-950/40 rounded-2xl overflow-hidden group border-white/5">
                        <div className="flex items-center justify-between mb-5">
                            <div className="flex items-center gap-4">
                                <div className="p-3 bg-slate-900 rounded-2xl border-2 border-white/5 shadow-inner">
                                    <Gamepad2 className="w-6 h-6 text-slate-500 group-hover:text-brand-primary transition-colors" />
                                </div>
                                <div>
                                    <p className="text-lg font-black tracking-tight group-hover:text-white transition-colors italic leading-none">{stat.name}</p>
                                    <p className="text-[10px] text-slate-500 font-bold uppercase tracking-[0.2em] mt-1">{stat.hours}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <div className="flex items-center gap-2 justify-end mb-1">
                                    <Star className={`w-3 h-3 ${stat.color} fill-current`} />
                                    <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest leading-none">RANKING</p>
                                </div>
                                <p className={`text-xl font-black ${stat.color} italic brand-font tracking-tighter`}>{stat.rank}</p>
                            </div>
                        </div>

                        <div className="h-3 w-full bg-black/60 rounded-full overflow-hidden border-2 border-white/5 shadow-inner">
                            <div
                                className={`h-full bg-gradient-to-r ${stat.barColor} rounded-full transition-all duration-[1500ms] cubic-bezier(0.34, 1.56, 0.64, 1) group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]`}
                                style={{ width: `${animatedWidths[i]}%` }}
                            />
                        </div>
                        <div className="flex justify-between items-center mt-2 px-1">
                            <p className="text-[8px] font-black text-slate-700 uppercase">Progreso de Nivel</p>
                            <p className="text-[10px] font-black text-white/50">{animatedWidths[i]}%</p>
                        </div>
                    </div>
                ))}
            </div>

            <button className="w-full mt-10 game-button !bg-slate-800 !border-white/10 hover:!bg-slate-700 py-4">
                VER GRÁFICOS DE LATENCIA
            </button>
        </div>
    );
}
