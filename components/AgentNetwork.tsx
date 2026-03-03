"use client";
import React, { useState, useEffect } from "react";
import { MessageSquare, Users, Globe, BrainCircuit, CheckCircle2, Search, Link2, Sparkles } from "lucide-react";

const negotiationLogs = [
    { time: "18:42", action: "CONSULTA", agent: "Agent_Martin", target: "Matchy", detail: "¿Disponibilidad para Nuke hoy?", status: "done" },
    { time: "18:43", action: "RESPUESTA", agent: "Matchy", target: "Agent_Martin", detail: "Sujeto ocupado hasta 22:00. Propone 22:15.", status: "done" },
    { time: "18:45", action: "NEGOCIACIÓN", agent: "Agent_Martin", target: "Matchy", detail: "Martin acepta 22:15. Slot reservado en Squad B.", status: "done" },
    { time: "19:10", action: "ANÁLISIS", agent: "Agent_Sofi", target: "Matchy", detail: "Sofi consultó tus estadísticas de Mirage (Últimos 10 juegos).", status: "search" },
    { time: "19:15", action: "SINCRONIZACIÓN", agent: "Matchy", target: "Public_Hub", detail: "Actualizando CV Gamer con último MVP en Dust2.", status: "active" },
];

export function AgentNetwork() {
    const [logs, setLogs] = useState(negotiationLogs);

    return (
        <div className="game-card p-10 bg-slate-950 border-brand-primary/20 space-y-10 animate-in slide-in-from-left-10 duration-700">
            <div className="flex items-center justify-between">
                <div className="flex items-center gap-6">
                    <div className="w-16 h-16 rounded-[2rem] bg-brand-primary/20 flex items-center justify-center border-4 border-brand-primary shadow-[0_0_30px_rgba(73,73,190,0.3)]">
                        <BrainCircuit className="w-8 h-8 text-brand-primary" />
                    </div>
                    <div>
                        <h3 className="text-3xl font-black italic brand-font uppercase tracking-tighter">RED NEURONAL DE AGENTES</h3>
                        <p className="text-[10px] font-bold text-slate-500 uppercase tracking-[0.3em] mt-1">Negociación Autónoma Activa</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <div className="bg-brand-primary text-white p-4 rounded-2xl border border-white/10 flex items-center gap-3">
                        <Users className="w-5 h-5" />
                        <span className="text-xs font-black italic brand-font">12 AGENTES ESCANEANDO</span>
                    </div>
                </div>
            </div>

            <div className="bg-black/40 rounded-[3rem] border border-white/5 overflow-hidden">
                <div className="p-6 bg-white/5 border-b border-white/5 flex items-center justify-between px-10">
                    <h4 className="text-[11px] font-black uppercase tracking-widest text-slate-400">LOG DE NEGOCIACIONES</h4>
                    <div className="flex items-center gap-4">
                        <div className="flex -space-x-3">
                            {[1, 2, 3, 4].map(i => <div key={i} className="w-8 h-8 rounded-full bg-slate-800 border-2 border-slate-900" />)}
                        </div>
                        <span className="text-[9px] font-bold text-slate-600 uppercase">+8 OTROS EN LA RED</span>
                    </div>
                </div>

                <div className="p-10 space-y-6">
                    {logs.map((log, i) => (
                        <div key={i} className="flex items-center gap-8 group">
                            <span className="text-[10px] font-black text-slate-700 w-12">{log.time}</span>

                            <div className="flex-1 flex items-center gap-6 p-5 bg-slate-900/60 rounded-3xl border border-white/5 group-hover:border-brand-primary/30 transition-all cursor-crosshair">
                                <div className={`w-3 h-3 rounded-full ${log.status === 'active' ? 'bg-brand-primary animate-ping' : log.status === 'search' ? 'bg-brand-secondary animate-pulse' : 'bg-green-500'}`} />

                                <div className="flex items-center gap-3 min-w-[150px]">
                                    <p className="text-[10px] font-black text-white uppercase italic">{log.agent}</p>
                                    <Link2 className="w-3 h-3 text-slate-700" />
                                    <p className="text-[10px] font-black text-slate-500 uppercase italic">{log.target}</p>
                                </div>

                                <div className="h-4 w-px bg-white/5" />

                                <div className="flex-1">
                                    <p className="text-[11px] text-slate-400 font-bold uppercase tracking-tight">
                                        <span className="text-brand-primary mr-2">[{log.action}]</span>
                                        {log.detail}
                                    </p>
                                </div>

                                <button className="p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Sparkles className="w-4 h-4 text-brand-primary" />
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                <div className="game-card p-8 bg-brand-secondary/5 border-brand-secondary/20">
                    <h5 className="text-[11px] font-black uppercase tracking-widest text-brand-secondary mb-4 flex items-center gap-2">
                        <Globe className="w-4 h-4" /> TRÁFICO GLOBAL DE AGENTES
                    </h5>
                    <div className="flex items-end gap-2 h-20">
                        {new Array(15).fill(0).map((_, i) => (
                            <div key={i} className="flex-1 bg-brand-secondary/20 rounded-t-lg" style={{ height: `${20 + Math.random() * 80}%` }} />
                        ))}
                    </div>
                </div>
                <div className="game-card p-8 bg-brand-accent/5 border-brand-accent/20 flex flex-col justify-center">
                    <h5 className="text-[11px] font-black uppercase tracking-widest text-brand-accent mb-2">EFICIENCIA DE MATCHY</h5>
                    <p className="text-4xl font-black italic brand-font text-white uppercase">98.4%</p>
                    <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">TIEMPO DE RESPUESTA PROMEDIO: 0.4s</p>
                </div>
            </div>
        </div>
    );
}
