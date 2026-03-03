"use client";
import React, { useState } from "react";
import { Users, UserPlus, Shield, Star, BarChart3, MessageCircle, ChevronRight } from "lucide-react";

const teamMembers = [
    { name: "GAMERNODE_01", role: "Captain / Entry Fragger", level: 42, status: "Online", avatar: null, synergy: 95 },
    { name: "MART1N_X", role: "AWPer", level: 38, status: "Online", avatar: null, synergy: 88 },
    { name: "SOFI_CYBER", role: "Support / IGL", level: 45, status: "Away", avatar: null, synergy: 92 },
    { name: "LUCAS_VOID", role: "Lurker", level: 35, status: "In-Game", avatar: null, synergy: 85 },
];

export const TeamDashboard = React.memo(function TeamDashboard() {
    const [selectedMember, setSelectedMember] = useState<any>(null);
    return (
        <div className="space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-5">
                    <div className="w-14 h-14 rounded-2xl bg-brand-secondary/20 flex items-center justify-center border-4 border-brand-secondary">
                        <Shield className="w-7 h-7 text-brand-secondary" />
                    </div>
                    <div>
                        <h3 className="text-2xl font-black italic brand-font uppercase tracking-tighter">GESTIÓN DE ESCUADRÓN</h3>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-widest mt-1">Team ID: MP_ALPHA_01 // Rango: Elite</p>
                    </div>
                </div>
                <button className="game-button !py-4 px-8 !bg-brand-secondary flex items-center gap-3">
                    <UserPlus className="w-4 h-4" /> RECLUTAR TALENTO
                </button>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Team Roster */}
                <div className="lg:col-span-2 space-y-6">
                    <div className="flex items-center justify-between px-2">
                        <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em]">ROSTER ACTUAL</h4>
                        <span className="text-[9px] font-bold text-brand-secondary uppercase tracking-widest">4 / 5 MIEMBROS</span>
                    </div>
                    <div className="space-y-4">
                        {teamMembers.map((member, i) => (
                            <div key={i} className="game-card p-6 bg-slate-900/40 border-white/5 flex items-center justify-between group hover:border-brand-secondary/30 transition-all">
                                <div className="flex items-center gap-5">
                                    <div className="w-12 h-12 rounded-xl bg-slate-800 border-2 border-white/5 overflow-hidden flex items-center justify-center">
                                        <Users className="w-6 h-6 text-slate-600" />
                                    </div>
                                    <div>
                                        <div className="flex items-center gap-3">
                                            <p className="font-black text-sm uppercase italic text-white">{member.name}</p>
                                            <span className={`w-2 h-2 rounded-full ${member.status === 'Online' ? 'bg-green-500' : member.status === 'Away' ? 'bg-yellow-500' : 'bg-brand-primary'}`} />
                                        </div>
                                        <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest">{member.role} • LVL {member.level}</p>
                                    </div>
                                </div>
                                <div className="flex items-center gap-8 text-right">
                                    <div className="hidden sm:block">
                                        <p className="text-[8px] font-black text-slate-600 uppercase mb-1">SINERGIA</p>
                                        <div className="w-24 h-1.5 bg-black rounded-full overflow-hidden p-[1px]">
                                            <div className="h-full bg-brand-secondary rounded-full" style={{ width: `${member.synergy}%` }} />
                                        </div>
                                    </div>
                                    <button className="p-3 bg-slate-800 rounded-xl text-slate-400 group-hover:text-brand-secondary group-hover:bg-brand-secondary/10 transition-all">
                                        <ChevronRight className="w-4 h-4" />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Team Analytics */}
                <div className="space-y-6">
                    <h4 className="text-[11px] font-black text-slate-500 uppercase tracking-[0.3em] px-2 text-center">MÉTRICAS DE EQUIPO</h4>
                    <div className="game-card p-10 bg-slate-950 border-brand-secondary/20 flex flex-col items-center gap-8 justify-center min-h-[400px]">
                        <div className="relative">
                            <div className="w-40 h-40 rounded-full border-8 border-brand-secondary/20 flex items-center justify-center">
                                <div className="text-center">
                                    <p className="text-4xl font-black brand-font italic text-white leading-none">92%</p>
                                    <p className="text-[10px] font-black text-brand-secondary uppercase tracking-widest mt-2">GLOBAL</p>
                                </div>
                            </div>
                            <ActivitySVG />
                        </div>

                        <div className="w-full space-y-6">
                            {[
                                { label: "Comunicación", value: 88 },
                                { label: "Estrategia", value: 75 },
                                { label: "Mecánicas", value: 94 },
                            ].map((met, i) => (
                                <div key={i} className="space-y-2">
                                    <div className="flex justify-between items-end">
                                        <span className="text-slate-500 text-[10px] font-black uppercase tracking-widest">{met.label}</span>
                                        <span className="text-white font-black text-xs">{met.value}%</span>
                                    </div>
                                    <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                                        <div className="h-full bg-brand-secondary/40" style={{ width: `${met.value}%` }} />
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});

function ActivitySVG() {
    return (
        <svg className="absolute inset-0 w-full h-full -rotate-90 pointer-events-none opacity-40" viewBox="0 0 100 100">
            <circle
                cx="50" cy="50" r="46"
                fill="none"
                stroke="currentColor"
                className="text-brand-secondary"
                strokeWidth="1"
                strokeDasharray="4 4"
            />
        </svg>
    );
}
