"use client";
import React, { useEffect, useState } from "react";
import { X } from "lucide-react";

interface ModalProps {
    isOpen?: boolean;
    onClose: () => void;
    title?: string;
    children: React.ReactNode;
}

export function Modal({ isOpen = true, onClose, title, children }: ModalProps) {
    const [mounted, setMounted] = useState(false);

    useEffect(() => {
        setMounted(true);
        if (isOpen) {
            document.body.style.overflow = "hidden";
        } else {
            document.body.style.overflow = "unset";
        }
    }, [isOpen]);

    if (!mounted || !isOpen) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-6 animate-in fade-in duration-300">
            {/* Backdrop */}
            <div
                className="absolute inset-0 bg-[#001220]/80 backdrop-blur-md"
                onClick={onClose}
            />

            {/* Modal Content */}
            <div className="relative w-full max-w-2xl bg-slate-900 border-[4px] border-white/10 rounded-[2.5rem] shadow-game overflow-hidden animate-in zoom-in-95 duration-300">
                <div className="bg-gradient-to-r from-brand-primary/20 to-brand-secondary/20 p-8 border-b border-white/5 flex items-center justify-between">
                    <h3 className="text-2xl font-black italic tracking-tighter brand-font text-white">{title ?? ""}</h3>
                    <button
                        onClick={onClose}
                        className="p-2 hover:bg-white/10 rounded-xl transition-colors text-slate-400 hover:text-white"
                    >
                        <X className="w-6 h-6" />
                    </button>
                </div>

                <div className="p-8 max-h-[80vh] overflow-y-auto custom-scrollbar">
                    {children}
                </div>
            </div>
        </div>
    );
}
