"use client";
import React, { useState, useEffect } from "react";
import { Zap } from "lucide-react";

export function SplashScreen({ onFinish }: { onFinish: () => void }) {
    const [progress, setProgress] = useState(0);
    const [visible, setVisible] = useState(true);

    useEffect(() => {
        const timer = setInterval(() => {
            setProgress(prev => {
                if (prev >= 100) {
                    clearInterval(timer);
                    setTimeout(() => {
                        setVisible(false);
                        onFinish();
                    }, 500);
                    return 100;
                }
                // Random jumpy progress for that "hacker/neural" feel
                const jump = Math.floor(Math.random() * 15) + 5;
                return Math.min(100, prev + jump);
            });
        }, 150) as any;

        return () => clearInterval(timer);
    }, [onFinish]);

    if (!visible) return null;

    return (
        <div className={`fixed inset-0 z-[9999] bg-brand-bg flex flex-col items-center justify-center transition-all duration-1000 ${progress === 100 ? 'opacity-0 scale-110 pointer-events-none' : 'opacity-100'}`}>
            {/* Background Grid */}
            <div className="absolute inset-0 opacity-10"
                style={{
                    backgroundImage: `radial-gradient(circle at 2px 2px, #4949be 1px, transparent 0)`,
                    backgroundSize: '40px 40px'
                }}
            />

            <div className="relative flex flex-col items-center gap-12">
                {/* Logo with pulse */}
                <div className="relative group animate-bounce-slow">
                    <div className="absolute inset-0 bg-brand-primary/20 blur-3xl rounded-full scale-150 animate-pulse" />
                    <img
                        src="/logo.png"
                        alt="MatchPlay Logo"
                        className="w-48 h-48 object-contain relative z-10 drop-shadow-[0_0_30px_rgba(73,73,190,0.5)]"
                    />
                </div>

                {/* Progress Group */}
                <div className="w-[300px] space-y-4">
                    <div className="flex justify-between items-end">
                        <div className="flex items-center gap-2">
                            <Zap className="w-3 h-3 text-brand-primary animate-pulse" />
                            <span className="text-[10px] font-black text-slate-500 uppercase tracking-[0.4em]">Neural Link Status</span>
                        </div>
                        <span className="text-xs font-black brand-font text-brand-primary">{progress}%</span>
                    </div>

                    <div className="h-1.5 w-full bg-slate-900 rounded-full overflow-hidden p-[1px] border border-white/5">
                        <div
                            className="h-full bg-gradient-to-r from-brand-primary to-brand-secondary rounded-full transition-all duration-300 shadow-[0_0_15px_rgba(73,73,190,0.4)]"
                            style={{ width: `${progress}%` }}
                        />
                    </div>

                    <div className="flex justify-center">
                        <p className="text-[8px] font-black text-slate-700 uppercase tracking-widest animate-pulse">
                            {progress < 30 ? "Inicializando Nodos..." :
                                progress < 60 ? "Sincronizando Perfiles Sociales..." :
                                    progress < 90 ? "Cargando Arena de Competición..." : "Enlace Establecido"}
                        </p>
                    </div>
                </div>
            </div>

            {/* Matrix-like glitch footer */}
            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-center opacity-20">
                <p className="text-[9px] font-black tracking-tighter text-slate-500 uppercase">System Integrity: OK</p>
                <p className="text-[9px] font-black tracking-tighter text-slate-500 uppercase">Latency Optimizing...</p>
            </div>
        </div>
    );
}

// Add these to globals.css or keep here if possible
// @keyframes bounce-slow {
//   0%, 100% { transform: translateY(-5%); animation-timing-function: cubic-bezier(0.8, 0, 1, 1); }
//   50% { transform: translateY(0); animation-timing-function: cubic-bezier(0, 0, 0.2, 1); }
// }
