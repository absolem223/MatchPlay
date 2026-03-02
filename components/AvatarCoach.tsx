"use client";
import { useState, useRef, useEffect } from "react";
import { Bot, Send, User, Sparkles } from "lucide-react";

export function AvatarCoach() {
    const [messages, setMessages] = useState([
        { role: "assistant", content: "¡Hola! Soy Matchy, tu coach inteligente. ¿En qué puedo ayudarte a mejorar hoy?" },
    ]);
    const [input, setInput] = useState("");
    const scrollRef = useRef<HTMLDivElement>(null);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages]);

    const handleSend = () => {
        if (!input.trim()) return;
        const newMessages = [...messages, { role: "user", content: input }];
        setMessages(newMessages);
        setInput("");

        setTimeout(() => {
            setMessages([...newMessages, {
                role: "assistant",
                content: "He analizado tus últimas 50 horas en CS2. Tu tasa de headshots es del 42%, pero tu posicionamiento en el sitio B de Inferno es vulnerable. ¿Quieres que veamos el mapa de calor?"
            }]);
        }, 1200);
    };

    return (
        <div className="flex flex-col h-[550px] glass rounded-3xl overflow-hidden glow-blue">
            <div className="p-6 border-b border-white/5 bg-slate-900/90 flex items-center justify-between">
                <div className="flex items-center gap-4">
                    <div className="relative">
                        <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-cyan-500 to-blue-600 flex items-center justify-center p-1">
                            <div className="w-full h-full bg-slate-950 rounded-xl flex items-center justify-center">
                                <Bot className="w-7 h-7 text-cyan-400" />
                            </div>
                        </div>
                        <div className="absolute -bottom-1 -right-1 w-4 h-4 bg-green-500 border-4 border-slate-900 rounded-full animate-pulse" />
                    </div>
                    <div>
                        <h3 className="font-bold text-lg tracking-tight">Matchy AI Coach</h3>
                        <div className="flex items-center gap-2">
                            <span className="flex h-2 w-2 rounded-full bg-cyan-400" />
                            <p className="text-xs text-cyan-400 font-medium">SISTEMA ACTIVO</p>
                        </div>
                    </div>
                </div>
                <button className="p-2 hover:bg-white/5 rounded-xl transition-colors text-slate-400">
                    <Sparkles className="w-5 h-5" />
                </button>
            </div>

            <div ref={scrollRef} className="flex-1 p-6 overflow-y-auto space-y-6 bg-gradient-to-b from-transparent to-slate-950/20">
                {messages.map((m, i) => (
                    <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                        <div className={`max-w-[85%] p-4 rounded-2xl ${m.role === 'user'
                                ? 'bg-blue-600 text-white rounded-tr-none shadow-lg shadow-blue-900/20'
                                : 'bg-slate-800/50 backdrop-blur-md text-slate-200 rounded-tl-none border border-white/5'
                            }`}>
                            <p className="text-sm leading-relaxed">{m.content}</p>
                        </div>
                    </div>
                ))}
            </div>

            <div className="p-6 bg-slate-900/90 border-t border-white/5 flex gap-3">
                <input
                    type="text"
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    placeholder="Pregúntale a tu coach..."
                    className="flex-1 bg-slate-950/50 border border-slate-800 rounded-2xl px-5 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-cyan-500/50 transition-all placeholder:text-slate-600"
                    onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                />
                <button
                    onClick={handleSend}
                    className="p-3 bg-gradient-to-tr from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 rounded-2xl transition-all shadow-lg shadow-cyan-900/20 active:scale-95"
                >
                    <Send className="w-5 h-5 text-white" />
                </button>
            </div>
        </div>
    );
}
