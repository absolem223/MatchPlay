"use client";
import React, { useState, useEffect } from "react";
import { Mail, Clock, MessageSquare, ArrowRight, UserCheck, AlertCircle, Mic, X, Loader2, Activity } from "lucide-react";
import { Modal } from "./Modal";

export const AgentInbox = React.memo(function AgentInbox() {
    const [messages] = useState([
        { id: 1, from: "Agent_Martin", time: "22:00", subject: "¿Sale un partidito?", content: "Martin, a las 22 me libero. Su agente dice que el squad está casi completo.", type: "system", status: "unread" },
        { id: 2, from: "Matchplay_System", time: "19:30", subject: "Horario Pico Detectado", content: "Hoy entre las 21:00 y las 23:00 habrá 15% más de jugadores en tu rango.", type: "alert", status: "read" },
        { id: 3, from: "Agent_Sofi", time: "Ayer", subject: "Sincronización Exitosa", content: "Sofi ha marcado tus tácticas de Mirage como 'favoritas'.", type: "social", status: "read" },
    ]);

    const [isRecordingModalOpen, setIsRecordingModalOpen] = useState(false);
    const [isRecording, setIsRecording] = useState(false);
    const [transcription, setTranscription] = useState("");
    const [latency, setLatency] = useState(15);

    useEffect(() => {
        const interval = setInterval(() => {
            setLatency(prev => {
                const change = Math.floor(Math.random() * 3) - 1;
                return Math.max(12, Math.min(25, prev + change));
            });
        }, 2000);
        return () => clearInterval(interval);
    }, []);

    const startRecording = () => {
        setIsRecording(true);
        setTranscription("Escuchando...");
        setTimeout(() => {
            setTranscription("Procesando audio...");
            setTimeout(() => {
                setTranscription("Mañana a las 20:00 estaré libre para un CS2.");
                setIsRecording(false);
            }, 2000);
        }, 1500);
    };

    return (
        <div className="max-w-5xl mx-auto space-y-10 animate-in slide-in-from-right-10 duration-700 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-black italic tracking-tighter brand-font uppercase">AGENTE: BANDEJA DE ENTRADA</h2>
                    <p className="text-slate-400 font-bold text-[10px] uppercase tracking-widest mt-1">Procesado y resumido por tu IA Matchy</p>
                </div>
                <div className="px-6 py-3 bg-brand-primary/10 border border-brand-primary/30 rounded-2xl flex items-center gap-4">
                    <div className="flex -space-x-2">
                        {[1, 2, 3].map(i => <div key={i} className="w-6 h-6 rounded-full bg-slate-800 border border-slate-700 ring-2 ring-brand-primary/20" />)}
                    </div>
                    <p className="text-[10px] font-black text-brand-primary uppercase">3 Agentes activos conectados</p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-4 space-y-6">
                    <div className="game-card p-8 bg-gradient-to-b from-brand-primary/5 to-transparent border-brand-primary/20">
                        <h3 className="font-black italic text-xl brand-font mb-6 flex items-center gap-3 uppercase">
                            <Clock className="w-5 h-5 text-brand-primary" /> RESUMEN DE HOY
                        </h3>
                        <div className="p-5 bg-black/40 rounded-2xl border border-white/5 space-y-4">
                            <p className="text-xs text-slate-300 leading-relaxed italic font-bold">
                                "Martin y otros 2 agentes consultaron tu disponibilidad. Les avisé que estarás conectado a las 22:00."
                            </p>
                            <div className="flex items-center gap-2 pt-2 border-t border-white/5">
                                <UserCheck className="w-3 h-3 text-brand-accent" />
                                <span className="text-[10px] font-black text-slate-500 uppercase tracking-tighter">Agentes Notificados</span>
                            </div>
                        </div>
                        <button
                            onClick={() => { setIsRecordingModalOpen(true); setTranscription(""); }}
                            className="w-full game-button mt-8 !py-4 text-[10px]"
                        >
                            AJUSTAR DISPONIBILIDAD
                        </button>
                    </div>

                    <div className="game-card p-8 group border-brand-accent/20">
                        <div className="flex items-center justify-between mb-6">
                            <div className="flex items-center gap-3">
                                <div className="w-8 h-8 rounded-xl bg-brand-accent/10 flex items-center justify-center border border-brand-accent/30">
                                    <AlertCircle className="w-4 h-4 text-brand-accent" />
                                </div>
                                <h4 className="font-black text-[11px] uppercase tracking-widest text-white/80">Velocidad de Red</h4>
                            </div>
                            <div className="flex gap-1">
                                {[1, 2, 3, 4].map(i => (
                                    <div key={i} className={`w-1 h-3 rounded-full ${i <= 3 ? 'bg-brand-accent animate-pulse' : 'bg-slate-800'}`} style={{ animationDelay: `${i * 0.2}s` }} />
                                ))}
                            </div>
                        </div>
                        <div className="space-y-6">
                            <div className="space-y-3">
                                <div className="flex justify-between items-end">
                                    <span className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Latencia (Ping)</span>
                                    <span className="text-brand-accent font-black text-xs">{latency} ms</span>
                                </div>
                                <div className="w-full h-1.5 bg-slate-950 rounded-full overflow-hidden p-[1px]">
                                    <div
                                        className="h-full bg-brand-accent shadow-[0_0_15px_rgba(45,212,191,0.5)] rounded-full transition-all duration-1000"
                                        style={{ width: `${100 - (latency * 2)}%` }}
                                    />
                                </div>
                            </div>
                            <div className="flex justify-between items-center bg-black/40 p-4 rounded-xl border border-white/5">
                                <span className="text-slate-500 text-[9px] font-black uppercase tracking-widest">Estabilidad</span>
                                <div className="flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-brand-accent animate-ping" />
                                    <span className="text-white font-black text-xs">99.8%</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="lg:col-span-8 space-y-6">
                    {messages.map((msg) => (
                        <div key={msg.id} className={`game-card p-6 flex items-center gap-6 group hover:border-brand-primary cursor-pointer transition-all ${msg.status === 'unread' ? 'border-l-4 border-l-brand-primary bg-brand-primary/[0.03]' : ''}`}>
                            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center border border-white/5 flex-shrink-0 relative ${msg.type === 'system' ? 'bg-brand-primary/20 text-brand-primary' : 'bg-brand-secondary/20 text-brand-secondary'}`}>
                                {msg.type === 'system' ? <MessageSquare className="w-6 h-6" /> : <Mail className="w-6 h-6" />}
                                {msg.status === 'unread' && <div className="absolute -top-1 -right-1 w-3 h-3 bg-brand-primary rounded-full border-2 border-slate-950" />}
                            </div>

                            <div className="flex-1 space-y-1">
                                <div className="flex items-center justify-between">
                                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest leading-none">{msg.from}</p>
                                    <p className="text-[10px] font-bold text-slate-600 uppercase">{msg.time}</p>
                                </div>
                                <h4 className="text-lg font-black italic brand-font text-white group-hover:text-brand-primary transition-colors tracking-tight uppercase">{msg.subject}</h4>
                                <p className="text-xs text-slate-400 line-clamp-1 italic font-bold">"{msg.content}"</p>
                            </div>

                            <div className="p-3 bg-slate-900 rounded-xl border border-white/5 opacity-0 group-hover:opacity-100 transition-opacity">
                                <ArrowRight className="w-4 h-4 text-brand-primary" />
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <Modal isOpen={isRecordingModalOpen} onClose={() => setIsRecordingModalOpen(false)} title="AJUSTAR DISPONIBILIDAD (TRANSCRIPCIÓN AUDIO)">
                <div className="p-10 flex flex-col items-center gap-8">
                    <div className="relative">
                        <div className={`w-32 h-32 rounded-full flex items-center justify-center transition-all duration-500 border-4 ${isRecording ? 'bg-red-500/20 border-red-500 scale-110 shadow-[0_0_50px_rgba(239,68,68,0.4)]' : 'bg-brand-primary/10 border-brand-primary/30'}`}>
                            {isRecording ? <div className="absolute inset-0 rounded-full border-4 border-red-400 animate-ping opacity-20" /> : null}
                            <Mic className={`w-12 h-12 ${isRecording ? 'text-red-500 animate-pulse' : 'text-brand-primary'}`} />
                        </div>
                    </div>

                    <div className="text-center space-y-4 w-full">
                        <h4 className="text-2xl font-black italic brand-font uppercase text-white">
                            {isRecording ? "GRABANDO Petición..." : "Presiona el micro para hablar"}
                        </h4>
                        <div className="p-6 bg-slate-950 rounded-2xl border border-white/10 min-h-[100px] flex items-center justify-center">
                            {transcription ? (
                                <p className="text-sm font-bold text-slate-200 italic">"{transcription}"</p>
                            ) : (
                                <p className="text-xs font-bold text-slate-700 uppercase tracking-[0.2em]">Esperando entrada de voz...</p>
                            )}
                        </div>
                    </div>

                    {!isRecording && !transcription && (
                        <button onClick={startRecording} className="game-button !py-4 px-12 !bg-brand-primary">EMPEZAR A HABLAR</button>
                    )}

                    {transcription && !isRecording && (
                        <div className="flex gap-4 w-full">
                            <button onClick={() => { setTranscription(""); }} className="flex-1 game-button !bg-slate-800">REPETIR</button>
                            <button onClick={() => setIsRecordingModalOpen(false)} className="flex-1 game-button !bg-brand-primary">CONFIRMAR</button>
                        </div>
                    )}
                </div>
            </Modal>
        </div>
    );
});
