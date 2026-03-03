"use client";
import React, { useState, useRef, useEffect } from "react";
import { MessageSquare, Send, Shield, User, Bot, Sparkles, Zap } from "lucide-react";

interface Message {
    id: number;
    text: string;
    sender: 'user' | 'ai';
    timestamp: string;
}

export const AIDualChat = React.memo(function AIDualChat() {
    const [avatarMessages, setAvatarMessages] = useState<Message[]>([
        { id: 1, text: "Yo! Soy Drax. La red de agentes está on fire hoy. ¿Ruseamos unos lobbies o qué onda?", sender: 'ai', timestamp: '10:00 AM' }
    ]);
    const [coachMessages, setCoachMessages] = useState<Message[]>([
        { id: 1, text: "Protocolo Vanguard activado. He detectado ineficiencias en tu rotación de economía. Iniciando análisis táctico.", sender: 'ai', timestamp: '10:05 AM' }
    ]);
    const [avatarInput, setAvatarInput] = useState("");
    const [coachInput, setCoachInput] = useState("");
    const [isAvatarThinking, setIsAvatarThinking] = useState(false);
    const [isCoachThinking, setIsCoachThinking] = useState(false);

    const avatarResponses = {
        strategy: [
            "Ese rush está insane. Coordinando con los otros nodos...",
            "Checkeando el elo de la squad enemiga. Aguanta los trades.",
            "Entendido. Sincronizando latencia para el entry-frag.",
            "Si flanqueamos por banana ahora, los pillamos en eco."
        ],
        hype: [
            "¡Buena esa! GamerNode_01 on fire.",
            "Literalmente hackeando el lobby con esos reflejos.",
            "GG WP. Ese clutch va directo a los highlights."
        ],
        generic: [
            "Copiado. Sistema activo y monitoreando.",
            "Afirmativo. Los protocolos de campo están estables.",
            "Analizando la situación del servidor..."
        ]
    };

    const coachResponses = {
        tactical: [
            "Análisis completo: Tu tasa de headshots bajó un 4%. Recomiendo warm-up en AimLabs.",
            "Sincronizando con el servidor. Tu posicionamiento fue subóptimo en la última ronda económica.",
            "Estrategia calculada. Prioriza el control de mapa en la zona B.",
            "Detecto patrones de fatiga. Tómate un respiro de 5 minutos."
        ],
        technical: [
            "Métricas de latencia estables. 15ms de ventaja sobre el promedio local.",
            "Neural Sync al 98%. Los tiempos de reacción están en zona verde.",
            "Paquetes de datos optimizados. La conexión es pura fibra."
        ]
    };

    const handleSend = (type: 'avatar' | 'coach') => {
        const input = type === 'avatar' ? avatarInput : coachInput;
        if (!input.trim()) return;

        const newMessage: Message = {
            id: Date.now(),
            text: input,
            sender: 'user',
            timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        };

        if (type === 'avatar') {
            setAvatarMessages([...avatarMessages, newMessage]);
            setAvatarInput("");
            setIsAvatarThinking(true);

            const delay = 1000 + Math.random() * 2000;
            setTimeout(() => {
                const category = Math.random() > 0.6 ? 'strategy' : (Math.random() > 0.5 ? 'hype' : 'generic');
                const pool = avatarResponses[category];
                const text = pool[Math.floor(Math.random() * pool.length)];

                setAvatarMessages(prev => [...prev, {
                    id: Date.now() + 1,
                    text: text,
                    sender: 'ai',
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
                setIsAvatarThinking(false);
            }, delay);
        } else {
            setCoachMessages([...coachMessages, newMessage]);
            setCoachInput("");
            setIsCoachThinking(true);

            const delay = 1500 + Math.random() * 2500;
            setTimeout(() => {
                const category = Math.random() > 0.5 ? 'tactical' : 'technical';
                const pool = coachResponses[category];
                const text = pool[Math.floor(Math.random() * pool.length)];

                setCoachMessages(prev => [...prev, {
                    id: Date.now() + 1,
                    text: text,
                    sender: 'ai',
                    timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
                setIsCoachThinking(false);
            }, delay);
        }
    };

    return (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 h-[600px] animate-in slide-in-from-bottom-10 duration-1000">
            {/* Avatar Chat */}
            <div className="game-card flex flex-col overflow-hidden border-brand-primary/30">
                <div className="p-4 bg-brand-primary/10 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-primary/20 flex items-center justify-center border-2 border-brand-primary">
                            <Bot className="w-5 h-5 text-brand-primary" />
                        </div>
                        <div>
                            <h3 className="text-sm font-black italic brand-font uppercase">DRAX (PRO-PLAYER)</h3>
                            <p className="text-[9px] text-brand-primary font-bold">AGENTE DE CAMPO ACTIVO</p>
                        </div>
                    </div>
                    <Sparkles className="w-4 h-4 text-brand-primary animate-pulse" />
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
                    {avatarMessages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-bold leading-relaxed ${msg.sender === 'user'
                                ? 'bg-brand-primary text-white rounded-br-none'
                                : 'bg-slate-900 border border-white/5 text-slate-300 rounded-bl-none italic'
                                }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isAvatarThinking && (
                        <div className="flex justify-start animate-pulse">
                            <div className="bg-slate-900/50 border border-white/5 p-3 rounded-2xl rounded-bl-none">
                                <span className="text-[10px] font-black text-brand-primary uppercase tracking-widest">Drax está escribiendo...</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 bg-black/40 border-t border-white/10">
                    <div className="relative">
                        <input
                            type="text"
                            value={avatarInput}
                            onChange={(e) => setAvatarInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend('avatar')}
                            placeholder="Habla con tu avatar..."
                            className="w-full bg-slate-950 border-2 border-white/5 rounded-2xl py-3 pl-4 pr-12 text-xs font-bold focus:border-brand-primary outline-none transition-all"
                        />
                        <button onClick={() => handleSend('avatar')} className="absolute right-2 top-2 p-2 bg-brand-primary text-white rounded-xl hover:scale-110 active:scale-95 transition-all">
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>

            {/* Coach Chat */}
            <div className="game-card flex flex-col overflow-hidden border-brand-accent/30">
                <div className="p-4 bg-brand-accent/10 border-b border-white/10 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-brand-accent/20 flex items-center justify-center border-2 border-brand-accent">
                            <Shield className="w-5 h-5 text-brand-accent" />
                        </div>
                        <div>
                            <h3 className="text-sm font-black italic brand-font uppercase">VANGUARD (MASTER COACH)</h3>
                            <p className="text-[9px] text-brand-accent font-bold">ANÁLISIS DE RENDIMIENTO NEURAL</p>
                        </div>
                    </div>
                    <Zap className="w-4 h-4 text-brand-accent animate-pulse" />
                </div>

                <div className="flex-1 overflow-y-auto p-6 space-y-4 scrollbar-hide">
                    {coachMessages.map(msg => (
                        <div key={msg.id} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                            <div className={`max-w-[80%] p-4 rounded-2xl text-xs font-bold leading-relaxed ${msg.sender === 'user'
                                ? 'bg-brand-accent text-slate-950 rounded-br-none'
                                : 'bg-slate-900 border border-white/5 text-slate-300 rounded-bl-none italic'
                                }`}>
                                {msg.text}
                            </div>
                        </div>
                    ))}
                    {isCoachThinking && (
                        <div className="flex justify-start animate-pulse">
                            <div className="bg-slate-900/50 border border-white/5 p-3 rounded-2xl rounded-bl-none">
                                <span className="text-[10px] font-black text-brand-accent uppercase tracking-widest">Vanguard analizando...</span>
                            </div>
                        </div>
                    )}
                </div>

                <div className="p-4 bg-black/40 border-t border-white/10">
                    <div className="relative">
                        <input
                            type="text"
                            value={coachInput}
                            onChange={(e) => setCoachInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSend('coach')}
                            placeholder="Consulta a tu coach..."
                            className="w-full bg-slate-950 border-2 border-white/5 rounded-2xl py-3 pl-4 pr-12 text-xs font-bold focus:border-brand-accent outline-none transition-all"
                        />
                        <button onClick={() => handleSend('coach')} className="absolute right-2 top-2 p-2 bg-brand-accent text-slate-950 rounded-xl hover:scale-110 active:scale-95 transition-all">
                            <Send className="w-4 h-4" />
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
});
