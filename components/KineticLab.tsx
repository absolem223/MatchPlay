"use client";
import React, { useState, useEffect } from "react";
import { Zap, Hand, VolumeX, ThumbsUp, Sparkles, Activity, ShieldCheck } from "lucide-react";
import { KINETIC_EVENTS } from "@/lib/kinetic-events";

export function KineticLab() {
    const [lastGesture, setLastGesture] = useState<string | null>(null);
    const [feedback, setFeedback] = useState("Esperando entrada kinética...");
    const [orbActive, setOrbActive] = useState(false);
    const [muted, setMuted] = useState(false);

    useEffect(() => {
        const handleGesture = (e: any) => {
            const gesture = e.detail.gesture;
            setLastGesture(gesture);

            if (gesture === "HUSH") {
                setMuted(true);
                setFeedback("MODO SILENCIO ACTIVADO");
                setOrbActive(false);
                setTimeout(() => setMuted(false), 3000);
            } else if (gesture === "THUMBS_UP") {
                setOrbActive(true);
                setFeedback("SISTEMA OVERLOAD - LIKE DETECTADO");
                setTimeout(() => setOrbActive(false), 3000);
            } else {
                setFeedback(`GESTO DETECTADO: ${gesture.replace('_', ' ')}`);
            }
        };

        window.addEventListener(KINETIC_EVENTS.GESTURE, handleGesture);
        return () => window.removeEventListener(KINETIC_EVENTS.GESTURE, handleGesture);
    }, []);

    return (
        <div className="game-card p-10 bg-slate-900/40 border-brand-primary/20 space-y-10 animate-in fade-in slide-in-from-bottom-5 duration-700 relative overflow-hidden">
            {/* Background Neural Grid */}
            <div className="absolute inset-0 opacity-5 pointer-events-none bg-[radial-gradient(#4949be_1px,transparent_1px)] [background-size:20px_20px]" />

            <div className="flex items-center justify-between relative z-10">
                <div>
                    <h2 className="text-3xl font-black italic brand-font text-white flex items-center gap-4">
                        <Sparkles className="w-8 h-8 text-brand-primary animate-pulse" /> KINETIC LAB
                    </h2>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-[0.5em] mt-2">Área de Pruebas de Interacción Neural</p>
                </div>
                <div className="flex items-center gap-4">
                    <div className={`px-4 py-2 rounded-xl border flex items-center gap-3 transition-all ${orbActive ? 'bg-green-500/20 border-green-500/50' : 'bg-slate-950 border-white/5'}`}>
                        <Activity className={`w-4 h-4 ${orbActive ? 'text-green-500' : 'text-slate-600'}`} />
                        <span className="text-[9px] font-black text-white tracking-widest uppercase">SYNC STATUS</span>
                    </div>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 relative z-10">
                {/* Visualizer Orb */}
                <div className="flex flex-col items-center justify-center p-12 bg-black/40 rounded-[3rem] border border-white/5 relative group min-h-[400px]">
                    <div className={`w-40 h-40 rounded-full transition-all duration-700 flex items-center justify-center relative ${muted ? 'bg-slate-900 shadow-[0_0_50px_rgba(255,255,255,0.1)] scale-75' :
                        orbActive ? 'bg-brand-primary shadow-[0_0_100px_rgba(73,73,190,0.6)] scale-110' :
                            'bg-brand-primary/20 shadow-[0_0_40px_rgba(73,73,190,0.2)]'
                        }`}>
                        {muted ? (
                            <VolumeX className="w-16 h-16 text-slate-500 animate-pulse" />
                        ) : orbActive ? (
                            <ThumbsUp className="w-16 h-16 text-white animate-bounce" />
                        ) : (
                            <Hand className="w-16 h-16 text-brand-primary animate-pulse" />
                        )}

                        {/* Orbiting particles */}
                        {!muted && (
                            <div className="absolute inset-0 border-2 border-dashed border-brand-primary/30 rounded-full animate-[spin_10s_linear_infinite]" />
                        )}
                    </div>
                    <div className="mt-12 text-center">
                        <p className="text-xs font-black italic brand-font text-white tracking-tight uppercase">{feedback}</p>
                        <p className="text-[9px] font-bold text-slate-500 mt-2 uppercase tracking-widest">Aproxímate a la cámara y usa gestos</p>
                    </div>
                </div>

                {/* Gesture Guide */}
                <div className="space-y-6">
                    <h3 className="text-sm font-black italic brand-font text-brand-primary uppercase">GUÍA DE COMANDOS KINÉTICOS</h3>
                    <div className="space-y-4">
                        {[
                            { gesture: "HUSH (Dedo en labios)", action: "Silencia el entorno y minimiza el feedback visual.", icon: VolumeX },
                            { gesture: "THUMBS UP", action: "Pulsa el núcleo de energía y confirma comando.", icon: ThumbsUp },
                            { gesture: "PALM (Mano abierta)", action: "Pausa el seguimiento de agentes temporalmente.", icon: Hand },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center gap-5 p-5 bg-slate-950 border border-white/5 rounded-2xl group hover:border-brand-primary/30 transition-all">
                                <div className="w-12 h-12 rounded-xl bg-brand-primary/10 flex items-center justify-center border border-brand-primary/20 group-hover:bg-brand-primary/20">
                                    <item.icon className="w-6 h-6 text-brand-primary" />
                                </div>
                                <div>
                                    <p className="text-[10px] font-black text-white brand-font italic uppercase">{item.gesture}</p>
                                    <p className="text-[9px] font-bold text-slate-500 mt-1">{item.action}</p>
                                </div>
                            </div>
                        ))}
                    </div>

                    <div className="p-6 bg-brand-primary/5 border border-brand-primary/10 rounded-2xl">
                        <div className="flex items-center gap-3 mb-3">
                            <ShieldCheck className="w-4 h-4 text-brand-primary" />
                            <span className="text-[9px] font-black text-brand-primary uppercase tracking-widest">PROTOCOLO DE PRIVACIDAD</span>
                        </div>
                        <p className="text-[9px] text-slate-500 leading-relaxed font-bold italic">
                            El procesamiento de visión se realiza de forma local en tu núcleo Absolem. Ninguna imagen es enviada a la red MatchPlay. Solo se transmiten los metadatos de los gestos codificados.
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
