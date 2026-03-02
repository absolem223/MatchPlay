"use client";
import React from "react";
import { User, MessageCircle, Gamepad2, Radio } from "lucide-react";

const friends = [
    { name: "NinjaSlayer", game: "CS2", status: "online", rank: "Global Elite", agents: 2 },
    { name: "MechaWolf", game: "Dota 2", status: "online", rank: "Immortal", agents: 1 },
    { name: "ViperScope", game: "Valorant", status: "offline", rank: "Radiant", agents: 3 },
    { name: "CyberKing", game: "Apex Legends", status: "online", rank: "Predator", agents: 1 },
];

export function FriendsList() {
    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-10 duration-700">
            <div className="game-card p-10 bg-gradient-to-br from-brand-secondary/10 to-transparent">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-3xl font-black italic tracking-tighter brand-font">LISTA DE AMIGOS</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">AGENTES ACTIVOS: 7</span>
                        <div className="flex -space-x-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full bg-brand-primary border-2 border-slate-900 flex items-center justify-center">
                                    <Radio className="w-4 h-4 text-white p-0.5" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {friends.map((friend, i) => (
                        <div key={i} className="game-card bg-slate-950/40 p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-brand-primary/50 transition-all group">
                            <div className="flex items-center gap-6">
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-800 border-2 border-white/5 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                                        <User className="w-8 h-8 text-slate-500 group-hover:text-brand-primary transition-colors" />
                                    </div>
                                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-slate-900 ${friend.status === 'online' ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-slate-600'}`} />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <p className="font-black text-lg tracking-tight group-hover:text-brand-primary transition-colors uppercase italic">{friend.name}</p>
                                        <span className="text-[9px] font-black bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded-md uppercase">{friend.rank}</span>
                                    </div>
                                    <p className="text-xs text-slate-500 flex items-center gap-2 font-bold uppercase tracking-widest">
                                        <Gamepad2 className="w-3 h-3 text-brand-accent" /> {friend.game}
                                    </p>
                                </div>
                            </div>

                            <div className="flex items-center gap-6 w-full md:w-auto">
                                <div className="flex flex-col items-end gap-1">
                                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">AGENTES MATCHY</p>
                                    <div className="flex gap-1">
                                        {Array.from({ length: friend.agents }).map((_, idx) => (
                                            <div key={idx} className="w-2 h-2 rounded-full bg-brand-secondary animate-pulse" />
                                        ))}
                                    </div>
                                </div>
                                <div className="flex gap-2 flex-1 md:flex-none justify-center">
                                    <button className="game-button !py-2 !px-4 !text-[10px] flex items-center gap-2 !bg-slate-800 !border-white/5 hover:!bg-brand-primary">
                                        <MessageCircle className="w-3 h-3" /> CHAT
                                    </button>
                                    <button className="game-button !py-2 !px-4 !text-[10px] !bg-brand-secondary !border-black/30">
                                        INVITAR
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-brand-primary/5 border border-white/5 rounded-[2rem] p-8 text-center">
                <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.3em]">Protocolo Agéntico v2.4 Activo - Escaneando Red de Amigos</p>
            </div>
        </div>
    );
}
