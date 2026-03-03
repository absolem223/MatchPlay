"use client";
import React, { useState, useEffect } from "react";
import { Gamepad2, Trophy, TrendingUp, Star, X, ChevronRight, Zap, Clock, Target, ArrowUp, ArrowDown } from "lucide-react";
import { Modal } from "./Modal";

const RANK_SYSTEMS = {
    "Counter-Strike 2": {
        ranks: [
            { name: "Silver I", tier: 1, color: "#aab4c0", bg: "from-gray-600 to-gray-400" },
            { name: "Silver II", tier: 2, color: "#aab4c0", bg: "from-gray-600 to-gray-400" },
            { name: "Silver III", tier: 3, color: "#aab4c0", bg: "from-gray-600 to-gray-400" },
            { name: "Silver IV", tier: 4, color: "#aab4c0", bg: "from-gray-600 to-gray-400" },
            { name: "Silver Elite", tier: 5, color: "#aab4c0", bg: "from-gray-500 to-gray-300" },
            { name: "Silver Elite Master", tier: 6, color: "#aab4c0", bg: "from-gray-500 to-gray-300" },
            { name: "Gold Nova I", tier: 7, color: "#f5a623", bg: "from-yellow-600 to-yellow-400" },
            { name: "Gold Nova II", tier: 8, color: "#f5a623", bg: "from-yellow-600 to-yellow-400" },
            { name: "Gold Nova III", tier: 9, color: "#f5a623", bg: "from-yellow-600 to-yellow-400" },
            { name: "Gold Nova Master", tier: 10, color: "#f5a623", bg: "from-yellow-500 to-yellow-300" },
            { name: "Master Guardian I", tier: 11, color: "#4db6e8", bg: "from-blue-600 to-blue-400" },
            { name: "Master Guardian II", tier: 12, color: "#4db6e8", bg: "from-blue-600 to-blue-400" },
            { name: "Master Guardian Elite", tier: 13, color: "#4db6e8", bg: "from-blue-500 to-blue-300" },
            { name: "Distinguished MG", tier: 14, color: "#9b59b6", bg: "from-purple-600 to-purple-400" },
            { name: "Legendary Eagle", tier: 15, color: "#e74c3c", bg: "from-red-600 to-red-400" },
            { name: "Legendary Eagle Master", tier: 16, color: "#e74c3c", bg: "from-red-500 to-red-300" },
            { name: "Supreme Master First Class", tier: 17, color: "#f39c12", bg: "from-orange-500 to-yellow-400" },
            { name: "Global Elite", tier: 18, color: "#f5c518", bg: "from-yellow-400 to-amber-200" },
        ],
        currentRank: "Gold Nova Master",
        currentTier: 10,
        totalTiers: 18,
    },
    "Dota 2": {
        ranks: [
            { name: "Herald I–V", tier: 1, color: "#a0a0a0", bg: "from-gray-600 to-gray-400" },
            { name: "Guardian I–V", tier: 2, color: "#88b04b", bg: "from-green-700 to-green-500" },
            { name: "Crusader I–V", tier: 3, color: "#229954", bg: "from-emerald-700 to-emerald-500" },
            { name: "Archon I–V", tier: 4, color: "#3498db", bg: "from-blue-600 to-blue-400" },
            { name: "Legend I–V", tier: 5, color: "#8e44ad", bg: "from-purple-700 to-purple-500" },
            { name: "Ancient I–V", tier: 6, color: "#e67e22", bg: "from-orange-600 to-orange-400" },
            { name: "Divine I–V", tier: 7, color: "#3498db", bg: "from-sky-500 to-cyan-300" },
            { name: "Immortal", tier: 8, color: "#f39c12", bg: "from-amber-500 to-yellow-300" },
        ],
        currentRank: "Ancient I",
        currentTier: 6,
        totalTiers: 8,
    },
    "Valorant": {
        ranks: [
            { name: "Iron 1–3", tier: 1, color: "#8b7355", bg: "from-stone-600 to-stone-400" },
            { name: "Bronze 1–3", tier: 2, color: "#cd7f32", bg: "from-amber-800 to-amber-600" },
            { name: "Silver 1–3", tier: 3, color: "#aab4c0", bg: "from-gray-500 to-gray-300" },
            { name: "Gold 1–3", tier: 4, color: "#f5a623", bg: "from-yellow-600 to-yellow-400" },
            { name: "Platinum 1–3", tier: 5, color: "#4db6e8", bg: "from-cyan-600 to-cyan-400" },
            { name: "Diamond 1–3", tier: 6, color: "#9b59b6", bg: "from-purple-600 to-purple-400" },
            { name: "Ascendant 1–3", tier: 7, color: "#27ae60", bg: "from-emerald-500 to-green-300" },
            { name: "Immortal 1–3", tier: 8, color: "#e74c3c", bg: "from-red-600 to-red-400" },
            { name: "Radiant", tier: 9, color: "#f5c518", bg: "from-yellow-400 to-white" },
        ],
        currentRank: "Platinum 2",
        currentTier: 5,
        totalTiers: 9,
    },
};

const mockStats = [
    {
        name: "Counter-Strike 2",
        hours: "1,240 hrs",
        rank: "Gold Nova Master",
        rankShort: "GNM",
        color: "text-amber-500",
        progress: 76,
        barColor: "from-amber-600 to-amber-300",
        peakRank: "Legendary Eagle",
        winRate: "58%",
        kda: "1.42",
        matches: 847,
        winStreak: 3,
        system: "Counter-Strike 2",
    },
    {
        name: "Dota 2",
        hours: "850 hrs",
        rank: "Ancient I",
        rankShort: "ANC",
        color: "text-orange-400",
        progress: 68,
        barColor: "from-orange-600 to-orange-400",
        peakRank: "Divine I",
        winRate: "52%",
        kda: "4.1",
        matches: 612,
        winStreak: 0,
        system: "Dota 2",
    },
    {
        name: "Valorant",
        hours: "320 hrs",
        rank: "Platinum 2",
        rankShort: "PLT",
        color: "text-cyan-300",
        progress: 55,
        barColor: "from-cyan-600 to-cyan-300",
        peakRank: "Diamond 1",
        winRate: "49%",
        kda: "1.18",
        matches: 234,
        winStreak: 1,
        system: "Valorant",
    },
];

export const GameStats = React.memo(function GameStats() {
    const [animatedWidths, setAnimatedWidths] = useState<number[]>(mockStats.map(() => 0));
    const [selectedStat, setSelectedStat] = useState<typeof mockStats[0] | null>(null);

    useEffect(() => {
        const timer = setTimeout(() => {
            setAnimatedWidths(mockStats.map(s => s.progress));
        }, 500);
        return () => clearTimeout(timer);
    }, []);

    const rankSystem = selectedStat ? RANK_SYSTEMS[selectedStat.system as keyof typeof RANK_SYSTEMS] : null;

    return (
        <>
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
                        <div key={i} className="p-6 game-card bg-slate-950/40 rounded-2xl overflow-hidden group border-white/5 cursor-pointer hover:border-brand-primary/50 transition-all" onClick={() => setSelectedStat(stat)}>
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
                                <div className="flex items-center gap-3">
                                    <div className="text-right">
                                        <div className="flex items-center gap-2 justify-end mb-1">
                                            <Star className={`w-3 h-3 ${stat.color} fill-current`} />
                                            <p className="text-[9px] text-slate-600 font-black uppercase tracking-widest leading-none">RANKING</p>
                                        </div>
                                        <p className={`text-xl font-black ${stat.color} italic brand-font tracking-tighter`}>{stat.rank}</p>
                                    </div>
                                    <div className="w-8 h-8 rounded-xl bg-green-500/10 border border-green-500/30 flex items-center justify-center group-hover:bg-green-500/20 transition-all">
                                        <ChevronRight className="w-4 h-4 text-green-400" />
                                    </div>
                                </div>
                            </div>

                            <div className="h-3 w-full bg-black/60 rounded-full overflow-hidden border-2 border-white/5 shadow-inner">
                                <div
                                    className={`h-full bg-gradient-to-r ${stat.barColor} rounded-full transition-all duration-[1500ms] group-hover:shadow-[0_0_15px_rgba(255,255,255,0.2)]`}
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

            {/* Rank Detail Modal */}
            {selectedStat && rankSystem && (
                <Modal onClose={() => setSelectedStat(null)}>
                    <div className="space-y-8 p-2">
                        <div className="flex items-center justify-between">
                            <div>
                                <h2 className="text-3xl font-black italic brand-font tracking-tighter">{selectedStat.name}</h2>
                                <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest mt-1">Análisis de Rendimiento Completo</p>
                            </div>
                            <div className={`text-right`}>
                                <p className="text-[10px] font-black text-slate-600 uppercase tracking-widest">Rango Actual</p>
                                <p className={`text-2xl font-black italic brand-font ${selectedStat.color}`}>{selectedStat.rank}</p>
                            </div>
                        </div>

                        {/* Stats Grid */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: "Win Rate", value: selectedStat.winRate, icon: Trophy, color: "text-yellow-400" },
                                { label: "KDA", value: selectedStat.kda, icon: Target, color: "text-brand-primary" },
                                { label: "Partidas", value: selectedStat.matches, icon: Clock, color: "text-slate-400" },
                                { label: "Racha", value: `+${selectedStat.winStreak}`, icon: Zap, color: "text-green-400" },
                            ].map((item, i) => (
                                <div key={i} className="bg-slate-950 border border-white/5 rounded-2xl p-5 text-center">
                                    <item.icon className={`w-5 h-5 mx-auto mb-2 ${item.color}`} />
                                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{item.label}</p>
                                    <p className="text-xl font-black italic brand-font">{item.value}</p>
                                </div>
                            ))}
                        </div>

                        {/* Peak Rank */}
                        <div className="flex items-center justify-between bg-brand-primary/5 border border-brand-primary/20 rounded-2xl p-5">
                            <div className="flex items-center gap-3">
                                <ArrowUp className="w-5 h-5 text-brand-primary" />
                                <div>
                                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Rango Pico Histórico</p>
                                    <p className="text-sm font-black text-brand-primary">{selectedStat.peakRank}</p>
                                </div>
                            </div>
                            <div className="flex items-center gap-3">
                                <ArrowDown className="w-5 h-5 text-brand-accent" />
                                <div className="text-right">
                                    <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Proxima Meta</p>
                                    <p className="text-sm font-black text-brand-accent">
                                        {rankSystem.ranks[Math.min(rankSystem.currentTier, rankSystem.ranks.length - 1)]?.name ?? "—"}
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Rank Ladder */}
                        <div>
                            <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-4">Sistema de Rangos Completo</p>
                            <div className="grid grid-cols-2 md:grid-cols-3 gap-2 max-h-64 overflow-y-auto scrollbar-hide">
                                {rankSystem.ranks.map((r, idx) => (
                                    <div
                                        key={idx}
                                        className={`flex items-center gap-3 p-3 rounded-xl border transition-all ${r.tier === rankSystem.currentTier
                                            ? 'border-brand-primary bg-brand-primary/10 scale-100'
                                            : r.tier < rankSystem.currentTier
                                                ? 'border-white/5 bg-white/5 opacity-60'
                                                : 'border-white/5 bg-transparent opacity-30'
                                            }`}
                                    >
                                        <div className={`w-3 h-3 rounded-full bg-gradient-to-br ${r.bg} flex-shrink-0`} />
                                        <span className="text-[10px] font-black">{r.name}</span>
                                        {r.tier === rankSystem.currentTier && (
                                            <span className="ml-auto text-[8px] font-black text-brand-primary uppercase">TÚ</span>
                                        )}
                                    </div>
                                ))}
                            </div>
                        </div>
                    </div>
                </Modal>
            )}
        </>
    );
});
