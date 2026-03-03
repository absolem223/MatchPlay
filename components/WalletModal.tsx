"use client";
import React, { useState, useEffect } from "react";
import { Wallet, X, Shield, CheckCircle2, ArrowRight, ExternalLink, Activity } from "lucide-react";

interface WalletModalProps {
    isOpen: boolean;
    onClose: () => void;
}

export function WalletModal({ isOpen, onClose }: WalletModalProps) {
    const [step, setStep] = useState<"select" | "connecting" | "success">("select");
    const [selectedWallet, setSelectedWallet] = useState<string | null>(null);

    const wallets = [
        { id: "metamask", name: "MetaMask", logo: "🦊", color: "hover:bg-orange-500/10" },
        { id: "phantom", name: "Phantom", logo: "👻", color: "hover:bg-purple-500/10" },
        { id: "walletconnect", name: "WalletConnect", logo: "🌐", color: "hover:bg-blue-500/10" },
    ];

    useEffect(() => {
        if (!isOpen) {
            setStep("select");
            setSelectedWallet(null);
        }
    }, [isOpen]);

    const handleConnect = (wallet: string) => {
        setSelectedWallet(wallet);
        setStep("connecting");
        setTimeout(() => setStep("success"), 2500);
    };

    if (!isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-6 bg-slate-950/80 backdrop-blur-md">
            <div className="w-full max-w-lg bg-slate-900 border-2 border-white/5 rounded-[2.5rem] shadow-2xl overflow-hidden animate-in zoom-in-95 duration-300">
                {/* Header */}
                <div className="p-8 border-b border-white/5 flex items-center justify-between bg-gradient-to-r from-brand-primary/10 to-transparent">
                    <div className="flex items-center gap-4">
                        <div className="w-12 h-12 rounded-2xl bg-brand-primary/20 flex items-center justify-center border border-brand-primary/30">
                            <Wallet className="w-6 h-6 text-brand-primary" />
                        </div>
                        <div>
                            <h2 className="text-xl font-black italic brand-font">VINCULAR WALLET</h2>
                            <p className="text-[10px] font-black text-slate-500 tracking-widest uppercase">Protocolo Web3 MatchPlay</p>
                        </div>
                    </div>
                    <button onClick={onClose} className="p-3 hover:bg-white/5 rounded-xl transition-colors text-slate-500">
                        <X className="w-6 h-6" />
                    </button>
                </div>

                {/* Content */}
                <div className="p-10">
                    {step === "select" && (
                        <div className="space-y-6">
                            <p className="text-xs font-bold text-slate-400 italic">
                                Selecciona tu proveedor de billetera para gestionar tus <span className="text-brand-primary">MatchyCredits</span> y recompensas de temporada.
                            </p>
                            <div className="grid grid-cols-1 gap-4">
                                {wallets.map((wallet) => (
                                    <button
                                        key={wallet.id}
                                        onClick={() => handleConnect(wallet.name)}
                                        className={`w-full p-6 bg-slate-950/50 border border-white/5 rounded-2xl flex items-center justify-between transition-all ${wallet.color} group hover:border-brand-primary/50`}
                                    >
                                        <div className="flex items-center gap-5">
                                            <span className="text-3xl">{wallet.logo}</span>
                                            <span className="font-black text-white brand-font tracking-tight">{wallet.name}</span>
                                        </div>
                                        <ArrowRight className="w-5 h-5 text-slate-700 group-hover:text-brand-primary group-hover:translate-x-1 transition-all" />
                                    </button>
                                ))}
                            </div>
                        </div>
                    )}

                    {step === "connecting" && (
                        <div className="py-12 flex flex-col items-center justify-center text-center space-y-8">
                            <div className="relative">
                                <div className="w-32 h-32 rounded-full border-4 border-brand-primary/20 border-t-brand-primary animate-spin" />
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <Activity className="w-10 h-10 text-brand-primary animate-pulse" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <h3 className="text-2xl font-black italic brand-font text-white">CONECTANDO A {selectedWallet?.toUpperCase()}</h3>
                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest animate-pulse">Cifrando Canal Neural...</p>
                            </div>
                        </div>
                    )}

                    {step === "success" && (
                        <div className="py-8 flex flex-col items-center justify-center text-center space-y-8 animate-in slide-in-from-bottom-5">
                            <div className="w-24 h-24 rounded-full bg-green-500/20 flex items-center justify-center border-2 border-green-500/40">
                                <CheckCircle2 className="w-12 h-12 text-green-500" />
                            </div>
                            <div className="space-y-3">
                                <h3 className="text-2xl font-black italic brand-font text-white uppercase">VINCULACIÓN COMPLETA</h3>
                                <p className="text-xs font-bold text-slate-400 italic">
                                    Tu cuenta ha sido vinculada exitosamente con <span className="text-green-500">{selectedWallet}</span>.
                                </p>
                            </div>
                            <div className="w-full bg-slate-950 p-5 rounded-2xl border border-white/5 flex items-center justify-between">
                                <div className="text-left">
                                    <p className="text-[8px] font-black text-slate-500 uppercase tracking-widest">Balance de Activos</p>
                                    <p className="text-lg font-black italic brand-font text-brand-primary">1,250 MWC</p>
                                </div>
                                <Shield className="w-6 h-6 text-green-500 opacity-50" />
                            </div>
                            <button onClick={onClose} className="game-button w-full !py-4">CONTINUAR AL HUB</button>
                        </div>
                    )}
                </div>

                {/* Footer */}
                <div className="p-8 border-t border-white/5 bg-slate-950/30 flex items-center justify-between">
                    <div className="flex items-center gap-2 text-[8px] font-black text-slate-500 tracking-widest uppercase">
                        <Shield className="w-3 h-3 text-brand-primary" /> Seguridado de Grado Militar
                    </div>
                    <a href="#" className="flex items-center gap-2 text-[8px] font-black text-brand-primary tracking-widest uppercase hover:underline">
                        ¿Cómo funciona? <ExternalLink className="w-2 h-2" />
                    </a>
                </div>
            </div>
        </div>
    );
}
