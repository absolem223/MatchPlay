"use client";
import React from "react";
import { Target, Zap, Trophy, Shield, Users } from "lucide-react";

export function ArenaTree() {
    return (
        <div className="game-card p-10 bg-slate-950 border-white/5 relative overflow-hidden group">
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, #4949be 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="relative z-10 space-y-12">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-3xl font-black italic brand-font uppercase tracking-tighter text-white">ARENA MAP</h3>
                        <p className="text-[10px] font-bold text-brand-primary uppercase tracking-[0.4em] mt-1">Estructura de Torneo Activa</p>
                    </div>
                </div>

                {/* SVG Tree Structure */}
                <div className="relative h-[550px] w-full flex items-center justify-center">
                    <svg className="absolute inset-0 w-full h-full pointer-events-none" viewBox="0 0 1000 550">
                        <defs>
                            <filter id="neon-glow" x="-20%" y="-20%" width="140%" height="140%">
                                <feGaussianBlur stdDeviation="2" result="blur" />
                                <feComposite in="SourceGraphic" in2="blur" operator="over" />
                            </filter>
                        </defs>

                        {/* Connection Paths */}
                        <g opacity="0.4" filter="url(#neon-glow)">
                            {/* QF to SF - Top */}
                            <path d="M 120 100 L 250 100 L 350 180" stroke="#4949be" strokeWidth="1" fill="none" className="animate-pulse" />
                            <path d="M 120 200 L 250 200 L 350 180" stroke="#4949be" strokeWidth="1" fill="none" />

                            {/* QF to SF - Bottom */}
                            <path d="M 120 350 L 250 350 L 350 430" stroke="#4949be" strokeWidth="1" fill="none" />
                            <path d="M 120 450 L 250 450 L 350 430" stroke="#4949be" strokeWidth="1" fill="none" />

                            {/* SF to Final */}
                            <path d="M 520 180 L 650 315" stroke="#4949be" strokeWidth="2" fill="none" />
                            <path d="M 520 430 L 650 315" stroke="#4949be" strokeWidth="2" fill="none" strokeDasharray="4 8">
                                <animate attributeName="stroke-dashoffset" from="100" to="0" dur="4s" repeatCount="indefinite" />
                            </path>

                            {/* Final to Trophy */}
                            <path d="M 820 315 L 900 315" stroke="#ff3264" strokeWidth="2" fill="none" strokeDasharray="2 4">
                                <animate attributeName="stroke-dashoffset" from="20" to="0" dur="1s" repeatCount="indefinite" />
                            </path>
                        </g>
                    </svg>

                    {/* Nodes - Column 1: Quarterfinals */}
                    <div className="absolute top-10 left-0">
                        <TreeNode label="QF - A1" status="FINISHED" team="TITAN_ELITE" active />
                    </div>
                    <div className="absolute top-[180px] left-0">
                        <TreeNode label="QF - A2" status="FINISHED" team="VOID_SQUAD" active />
                    </div>
                    <div className="absolute top-[320px] left-0">
                        <TreeNode label="QF - B1" status="LIVE" team="NEON_RAIDERS" highlight />
                    </div>
                    <div className="absolute top-[460px] left-0">
                        <TreeNode label="QF - B2" status="UPCOMING" team="PHANTOM" />
                    </div>

                    {/* Nodes - Column 2: Semifinals */}
                    <div className="absolute top-[140px] left-[320px]">
                        <TreeNode label="SEMIFINAL 1" status="UPCOMING" team="GAMERNODES" active />
                    </div>
                    <div className="absolute top-[385px] left-[320px]">
                        <TreeNode label="SEMIFINAL 2" status="UPCOMING" team="TBD" />
                    </div>

                    {/* Nodes - Column 3: Grand Final */}
                    <div className="absolute top-[275px] left-2/3">
                        <TreeNode label="GRAND FINAL" status="UPCOMING" team="TBD" highlight />
                    </div>
                </div>
            </div>
        </div>
    );
}

function TreeNode({ label, status, team, active = false, highlight = false }: { label: string, status: string, team: string, active?: boolean, highlight?: boolean }) {
    return (
        <div className={`p-4 rounded-2xl border-2 transition-all duration-500 w-48 bg-black/80 backdrop-blur-md shadow-2xl ${highlight ? 'border-brand-primary scale-110 shadow-[0_0_30px_rgba(73,73,190,0.3)]' :
            active ? 'border-brand-secondary' : 'border-white/5 opacity-50'
            }`}>
            <p className={`text-[8px] font-black uppercase tracking-widest mb-2 ${highlight ? 'text-brand-primary' : 'text-slate-500'}`}>{label}</p>
            <div className="flex items-center gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${active ? 'bg-brand-secondary/20 text-brand-secondary' : 'bg-slate-900 text-slate-700'}`}>
                    <Users className="w-4 h-4" />
                </div>
                <div>
                    <p className="text-[10px] font-black italic text-white uppercase truncate">{team}</p>
                    <p className={`text-[7px] font-black uppercase ${status === 'LIVE' ? 'text-red-500 animate-pulse' : 'text-slate-600'}`}>{status}</p>
                </div>
            </div>
        </div>
    );
}
