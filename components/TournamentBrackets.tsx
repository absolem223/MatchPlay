"use client";
import React from "react";
import { Trophy, Users, Calendar, Crown, ShieldAlert } from "lucide-react";

const bracketData = {
    quarterfinals: [
        { id: 1, team1: "GAMERNODES", team2: "DUSK_FALL", score1: 16, score2: 14, status: "finished" },
        { id: 2, team1: "PIXEL_WARRIORS", team2: "VOID_SQUAD", score1: 9, score2: 16, status: "finished" },
        { id: 3, team1: "CYBER_VANGUARD", team2: "OMEGA_STRIKE", score1: 0, score2: 0, status: "live" },
        { id: 4, team1: "TITAN_ELITE", team2: "NEON_RAIDERS", score1: 0, score2: 0, status: "upcoming" },
    ],
    semifinals: [
        { id: 5, team1: "GAMERNODES", team2: "VOID_SQUAD", score1: 0, score2: 0, status: "upcoming" },
        { id: 6, team1: "TBD", team2: "TBD", score1: 0, score2: 0, status: "upcoming" },
    ],
    finals: [
        { id: 7, team1: "TBD", team2: "TBD", score1: 0, score2: 0, status: "upcoming" },
    ]
};

export function TournamentBrackets() {
    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-right-10 duration-1000">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div>
                    <h2 className="text-4xl font-black italic tracking-tighter brand-font uppercase">ARENA DE COMPETICIÓN</h2>
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-1">Torneo Pro Circuit // Temporada 04</p>
                </div>
                <div className="flex gap-4">
                    <div className="px-6 py-4 bg-yellow-500/10 border border-yellow-500/20 rounded-2xl flex items-center gap-4">
                        <Trophy className="w-6 h-6 text-yellow-500" />
                        <div>
                            <p className="text-[9px] font-black text-slate-500 uppercase">PREMIO TOTAL</p>
                            <p className="text-lg font-black italic brand-font text-white uppercase">50,000 MWC</p>
                        </div>
                    </div>
                </div>
            </div>

            <div className="relative overflow-x-auto pb-10 scrollbar-hide">
                <div className="flex gap-16 min-w-[1000px] px-4">
                    {/* Quarterfinals */}
                    <div className="flex-1 space-y-8">
                        <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mb-10 text-center">CUARTOS DE FINAL</h3>
                        <div className="space-y-8">
                            {bracketData.quarterfinals.map((match) => (
                                <MatchCard key={match.id} match={match} />
                            ))}
                        </div>
                    </div>

                    {/* Semifinals */}
                    <div className="flex-1 space-y-8 pt-16">
                        <h3 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.4em] mb-10 text-center">SEMIFINALES</h3>
                        <div className="space-y-[12rem]">
                            {bracketData.semifinals.map((match) => (
                                <MatchCard key={match.id} match={match} />
                            ))}
                        </div>
                    </div>

                    {/* Finals */}
                    <div className="flex-1 space-y-8 pt-48">
                        <h3 className="text-[11px] font-black text-brand-accent uppercase tracking-[0.4em] mb-10 text-center">GRAN FINAL</h3>
                        <MatchCard match={bracketData.finals[0]} isFinal />
                    </div>
                </div>
            </div>
        </div>
    );
}

function MatchCard({ match, isFinal = false }: { match: any, isFinal?: boolean }) {
    return (
        <div className={`game-card p-6 bg-slate-900/40 relative group ${isFinal ? 'border-brand-accent/40 shadow-[0_0_50px_rgba(45,212,191,0.2)]' : 'border-white/5'}`}>
            {match.status === "live" && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-red-600 text-white text-[8px] font-black px-3 py-1 rounded-full animate-pulse z-10">
                    LIVE
                </div>
            )}

            <div className="space-y-4">
                <div className={`flex items-center justify-between ${match.score1 > match.score2 ? 'text-white' : 'text-slate-500'}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-black border border-white/5 flex items-center justify-center">
                            <Users className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-black italic uppercase tracking-tighter">{match.team1}</span>
                    </div>
                    <span className="text-lg font-black brand-font italic">{match.score1}</span>
                </div>

                <div className="h-px bg-white/5 relative">
                    <div className="absolute inset-0 m-auto w-4 h-4 bg-slate-900 border border-white/5 rounded-full flex items-center justify-center text-[7px] font-black text-slate-600">VS</div>
                </div>

                <div className={`flex items-center justify-between ${match.score2 > match.score1 ? 'text-white' : 'text-slate-500'}`}>
                    <div className="flex items-center gap-3">
                        <div className="w-8 h-8 rounded-lg bg-black border border-white/5 flex items-center justify-center">
                            <Users className="w-4 h-4" />
                        </div>
                        <span className="text-xs font-black italic uppercase tracking-tighter">{match.team2}</span>
                    </div>
                    <span className="text-lg font-black brand-font italic">{match.score2}</span>
                </div>
            </div>

            {isFinal && (
                <div className="mt-6 pt-6 border-t border-brand-accent/10 text-center">
                    <button className="text-[9px] font-black text-brand-accent uppercase tracking-widest hover:text-white transition-colors flex items-center gap-2 mx-auto">
                        <Crown className="w-3 h-3" /> VER TRANSMISIÓN EXCLUSIVA
                    </button>
                </div>
            )}
        </div>
    );
}
