import React, { useState } from "react";
import { Users, Search, MoreHorizontal, Signal, Trophy, Clock, X, ChevronRight } from "lucide-react";
import { Modal } from "./Modal";

const groups = [
    { name: "Escuadrón de Fortnite", desc: "Únete a un equipo en Fortnite y conquista la isla con aliados confiables.", members: 12 },
    { name: "CS:GO Gladiators", desc: "Entrenamiento táctico y partidas competitivas todos los fines de semana.", members: 8 },
    { name: "Apex Legends Pro", desc: "Buscamos jugadores diamante para subir a predador.", members: 5 },
];

const mockPlayers = [
    { name: "ShadowElite", ping: "45ms", time: "1250h", results: "W: 450 / L: 210" },
    { name: "X-Kraken", ping: "62ms", time: "890h", results: "W: 310 / L: 195" },
    { name: "BulletRain", ping: "38ms", time: "2100h", results: "W: 980 / L: 420" },
];

export const GroupList = React.memo(function GroupList() {
    const [selectedGroup, setSelectedGroup] = useState<any>(null);
    const [searchTerm, setSearchTerm] = useState("");

    return (
        <div className="p-8 rounded-3xl game-card glow-blue bg-slate-900 border-white/5">
            <div className="flex items-center justify-between mb-10">
                <div>
                    <h3 className="text-2xl font-black italic tracking-tighter brand-font">GRUPOS ACTIVOS</h3>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Comunidades listas para jugar</p>
                </div>
                <button className="p-4 bg-brand-primary/10 rounded-2xl border border-brand-primary/20 text-brand-primary hover:bg-brand-primary hover:text-white transition-all">
                    <Search className="w-6 h-6" />
                </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {groups.map((group, i) => (
                    <div key={i} className="group relative game-card bg-slate-950/40 rounded-[2rem] hover:bg-slate-950 transition-all cursor-pointer border-white/5 overflow-hidden flex flex-col" onClick={() => setSelectedGroup(group)}>
                        {/* Status Bar */}
                        <div className="h-1.5 w-full bg-brand-primary/20 relative overflow-hidden">
                            <div className="absolute inset-0 bg-brand-primary animate-pulse w-1/3" />
                        </div>

                        <div className="p-6 space-y-5 flex-1 flex flex-col">
                            <div className="flex justify-between items-start">
                                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-brand-primary/20 to-brand-secondary/20 flex items-center justify-center border border-white/10 group-hover:scale-110 transition-transform">
                                    <Users className="w-5 h-5 text-white/70" />
                                </div>
                                <div className="flex items-center gap-2 px-3 py-1 bg-green-500/10 border border-green-500/20 rounded-full">
                                    <span className="w-1.5 h-1.5 rounded-full bg-green-500 animate-ping" />
                                    <span className="text-[7px] font-black text-green-500 uppercase tracking-widest">ACTIVE</span>
                                </div>
                            </div>

                            <div className="space-y-2 flex-1">
                                <h4 className="text-xl font-black text-white leading-tight tracking-tight group-hover:text-brand-primary transition-colors uppercase font-sans">
                                    {group.name}
                                </h4>
                                <p className="text-[10px] text-slate-500 font-bold leading-relaxed line-clamp-2 italic">
                                    {group.desc}
                                </p>
                            </div>

                            <div className="flex flex-wrap gap-2">
                                <span className="text-[7px] font-black text-slate-400 uppercase bg-white/5 px-2 py-1 rounded border border-white/5">COMPETITIVE</span>
                                <span className="text-[7px] font-black text-slate-400 uppercase bg-white/5 px-2 py-1 rounded border border-white/5">LATAM-SUR</span>
                            </div>

                            <div className="pt-4 flex items-center justify-between border-t border-white/5">
                                <div className="flex items-center gap-2 text-slate-400">
                                    <Users className="w-3.5 h-3.5 text-brand-primary" />
                                    <span className="text-[9px] font-black uppercase tracking-tighter"><span className="text-white">{group.members}</span> OPERATIVOS</span>
                                </div>
                                <div className="w-8 h-8 rounded-lg bg-brand-primary/10 flex items-center justify-center text-brand-primary group-hover:bg-brand-primary group-hover:text-white transition-all">
                                    <ChevronRight className="w-4 h-4" />
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>

            {/* Group Detail Modal */}
            <Modal
                isOpen={!!selectedGroup}
                onClose={() => setSelectedGroup(null)}
                title={selectedGroup?.name || "DETALLES DEL GRUPO"}
            >
                <div className="space-y-8">
                    <div className="p-6 bg-brand-primary/5 rounded-3xl border border-brand-primary/10">
                        <p className="text-xs text-slate-400 font-bold italic leading-relaxed">
                            {selectedGroup?.desc}
                        </p>
                    </div>

                    <div className="space-y-4">
                        <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] flex items-center gap-2">
                            <Signal className="w-3 h-3 text-brand-accent" /> JUGADORES ACTIVOS EN CANAL
                        </h4>

                        <div className="grid grid-cols-1 gap-4">
                            {mockPlayers.map((p, idx) => (
                                <div key={idx} className="bg-black/40 p-5 rounded-2xl border border-white/5 flex flex-col sm:flex-row items-center justify-between gap-6 hover:border-brand-accent transition-all">
                                    <div className="flex items-center gap-4">
                                        <div className="w-12 h-12 rounded-xl bg-slate-800 border border-white/10 flex items-center justify-center text-brand-accent font-black">{idx + 1}</div>
                                        <div>
                                            <p className="font-black text-sm uppercase tracking-tight">{p.name}</p>
                                            <div className="flex items-center gap-3">
                                                <span className="flex items-center gap-1 text-[9px] font-bold text-green-500">
                                                    <Signal className="w-2.5 h-2.5" /> PING: {p.ping}
                                                </span>
                                            </div>
                                        </div>
                                    </div>

                                    <div className="flex items-center gap-8">
                                        <div className="flex flex-col items-center gap-1">
                                            <div className="flex items-center gap-2 text-slate-500">
                                                <Clock className="w-3 h-3" /> <span className="text-[9px] font-black">{p.time}</span>
                                            </div>
                                            <p className="text-[8px] font-black text-slate-700 uppercase">Tiempo Jugado</p>
                                        </div>
                                        <div className="flex flex-col items-end gap-1">
                                            <div className="flex items-center gap-2 text-brand-secondary">
                                                <Trophy className="w-3 h-3" /> <span className="text-[9px] font-black uppercase">{p.results}</span>
                                            </div>
                                            <p className="text-[8px] font-black text-slate-700 uppercase text-right">Vict./Derrotas</p>
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    <button className="w-full game-button py-4">UNIRSE AL ESCUADRÓN</button>
                </div>
            </Modal>
        </div>
    );
});
