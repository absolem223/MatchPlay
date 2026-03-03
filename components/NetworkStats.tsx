"use client";
import React, { useState, useEffect } from "react";
import { Activity, Globe, Zap, Shield, Server, ArrowDownUp, Info } from "lucide-react";

export const NetworkStats = React.memo(function NetworkStats() {
    const [ping, setPing] = useState(15);
    const [jitter, setJitter] = useState(2);
    const [packetLoss, setPacketLoss] = useState(0);
    const [history, setHistory] = useState<number[]>(new Array(40).fill(15));

    useEffect(() => {
        const interval = setInterval(() => {
            const fluctuation = Math.random() > 0.8 ? (Math.random() * 8 - 4) : (Math.random() * 2 - 1);
            const newPing = Math.max(10, Math.min(40, ping + fluctuation));
            setPing(Math.round(newPing));
            setJitter(Number((Math.random() * 1.5).toFixed(1)));
            setPacketLoss(Math.random() > 0.99 ? 0.1 : 0);
            setHistory(prev => [...prev.slice(1), newPing]);
        }, 300);
        return () => clearInterval(interval);
    }, [ping]);

    return (
        <div className="game-card p-8 bg-slate-900/40 border-brand-primary/20 space-y-8 animate-in fade-in zoom-in-95 duration-700 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-[80px] -mr-32 -mt-32" />

            <div className="flex items-center justify-between relative z-10">
                <div>
                    <h3 className="text-2xl font-black italic brand-font uppercase tracking-tighter flex items-center gap-3">
                        <Activity className="w-6 h-6 text-brand-primary animate-pulse" /> LATENCIA NEURAL
                    </h3>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.3em] mt-1">Sincronización Cuántica Activa</p>
                </div>
                <div className="flex flex-col items-end">
                    <div className="flex items-center gap-3 px-4 py-2 bg-brand-primary/10 border border-brand-primary/30 rounded-xl">
                        <div className="w-2 h-2 rounded-full bg-brand-primary animate-ping" />
                        <span className="text-[9px] font-black text-brand-primary uppercase tracking-widest">ENLACE OPTIMIZADO</span>
                    </div>
                    <span className="text-[8px] font-black text-slate-600 mt-2 uppercase">Server: US-EAST-SATURN</span>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative z-10">
                {[
                    { label: "NEURAL DELAY", value: `${ping}`, unit: "MS", sub: "VIA FIBER-NEURAL", icon: Zap, color: "text-brand-primary" },
                    { label: "JITTER SYNC", value: `${jitter}`, unit: "MS", sub: "VARIACIÓN DE FLUJO", icon: ArrowDownUp, color: "text-brand-secondary" },
                    { label: "DATA COLLISION", value: `${packetLoss}`, unit: "%", sub: "INTEGRIDAD DE PULSO", icon: Shield, color: "text-brand-accent" },
                ].map((stat, i) => (
                    <div key={i} className="p-6 bg-black/60 rounded-3xl border border-white/5 group hover:border-brand-primary/30 transition-all relative overflow-hidden shadow-2xl">
                        <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent" />
                        <stat.icon className={`w-5 h-5 mb-4 ${stat.color} opacity-50 group-hover:opacity-100 transition-opacity`} />
                        <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest leading-none">{stat.label}</p>
                        <div className="flex items-baseline gap-1 mt-2">
                            <span className="text-4xl font-black italic brand-font text-white">{stat.value}</span>
                            <span className={`text-[10px] font-black ${stat.color} italic`}>{stat.unit}</span>
                        </div>
                        <p className="text-[7px] font-bold text-slate-700 uppercase mt-2">{stat.sub}</p>
                    </div>
                ))}
            </div>

            {/* Futuristic Dissolving Graph */}
            <div className="space-y-4 relative z-10">
                <div className="flex items-center justify-between">
                    <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-slate-400 flex items-center gap-2">
                        <Server className="w-4 h-4 text-brand-primary" /> ANÁLISIS DE FLUJO NEURAL
                    </h4>
                    <div className="flex gap-4">
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-sm bg-brand-primary/40 border border-brand-primary" />
                            <span className="text-[8px] font-black text-slate-600 uppercase">STABLE</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <div className="w-2 h-2 rounded-sm bg-brand-accent/40 border border-brand-accent" />
                            <span className="text-[8px] font-black text-slate-600 uppercase">PEAK</span>
                        </div>
                    </div>
                </div>

                <div className="h-40 w-full bg-slate-950/80 rounded-[2.5rem] border border-white/5 p-8 flex items-end gap-1.5 relative group">
                    {/* Background Grid Lines */}
                    <div className="absolute inset-0 p-8 flex flex-col justify-between pointer-events-none opacity-10">
                        {[1, 2, 3, 4].map(line => (
                            <div key={line} className="w-full h-px bg-white/20" />
                        ))}
                    </div>

                    {history.map((val, i) => (
                        <div
                            key={i}
                            className="flex-1 relative group h-full flex items-end"
                        >
                            <div
                                className={`w-full rounded-t-full relative group transition-all duration-[800ms] ease-out ${val > 30
                                    ? 'bg-gradient-to-t from-brand-accent/20 to-brand-accent shadow-[0_0_20px_rgba(255,50,100,0.3)]'
                                    : 'bg-gradient-to-t from-brand-primary/20 to-brand-primary shadow-[0_0_15px_rgba(73,73,190,0.3)]'
                                    }`}
                                style={{
                                    height: `${(val / 50) * 100}%`,
                                    opacity: 0.2 + (i / history.length) * 0.8,
                                }}
                            >
                                {/* Dissolving Glow on top */}
                                <div className="absolute -top-1 left-1/2 -translate-x-1/2 w-4 h-4 bg-white/20 rounded-full blur-[4px] animate-pulse" />
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-1.5 h-1.5 bg-white rounded-full blur-[1px] opacity-40 group-hover:opacity-100 transition-opacity" />
                            </div>

                            <div className="absolute -top-12 left-1/2 -translate-x-1/2 bg-slate-900 border border-brand-primary/50 text-brand-primary text-[8px] font-black px-2 py-1 rounded-lg opacity-0 group-hover:opacity-100 pointer-events-none transition-all scale-75 group-hover:scale-100 z-20 whitespace-nowrap shadow-2xl">
                                {Math.round(val)}ms
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="p-6 bg-gradient-to-r from-brand-primary/10 to-transparent border-l-4 border-brand-primary rounded-r-2xl flex items-center gap-6 relative z-10 overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-full bg-[repeating-linear-gradient(45deg,rgba(255,255,255,0.05),rgba(255,255,255,0.05)_1px,transparent_1px,transparent_10px)] pointer-events-none" />
                <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 flex items-center justify-center shrink-0 border border-brand-primary/30">
                    <Info className="w-6 h-6 text-brand-primary" />
                </div>
                <p className="text-[10px] text-slate-400 leading-relaxed font-bold italic tracking-wide">
                    <span className="text-brand-primary font-black uppercase not-italic mr-2">AVISO DE AGENTE:</span>
                    El enrutamiento inteligente ha detectado una congestión en la red local. Redirigiendo tráfico a través de la red neuronal MatchPlay para mantener <span className="text-white">latencia sub-20ms</span>.
                </p>
            </div>
        </div>
    );
});
