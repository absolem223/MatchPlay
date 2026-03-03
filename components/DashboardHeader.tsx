"use client";
import React from "react";
import { LayoutDashboard, Users, Trophy, Sparkles, Settings, Zap, Search, User } from "lucide-react";

interface SidebarItem {
    id: string;
    icon: any;
    label: string;
}

interface DashboardHeaderProps {
    activeTab: string;
    setActiveTab: (tab: string) => void;
    sidebarItems: SidebarItem[];
    setIsWalletOpen: (open: boolean) => void;
    avatarImage: string | null;
}

export const DashboardHeader = React.memo(function DashboardHeader({
    activeTab,
    setActiveTab,
    sidebarItems,
    setIsWalletOpen,
    avatarImage
}: DashboardHeaderProps) {
    return (
        <div className="fixed top-0 left-0 right-0 z-50">
            {/* Technical Status Bar */}
            <div className="bg-slate-950/90 border-b border-white/5 py-1 px-12 flex justify-between items-center backdrop-blur-md">
                <div className="flex items-center gap-4 text-[8px] font-black text-slate-500 uppercase tracking-[0.3em]">
                    <span className="flex items-center gap-2">
                        <div className="w-1 h-1 rounded-full bg-brand-primary animate-pulse" />
                        MatchPlay Protocol v0.6.2
                    </span>
                    <span className="text-slate-700">//</span>
                    <span className="text-brand-primary">Neural Synapse Active</span>
                </div>
                <div className="flex items-center gap-6">
                    <div className="flex items-center gap-2">
                        <span className="text-[7px] font-bold text-slate-600">STABILITY:</span>
                        <div className="flex gap-0.5">
                            {[1, 2, 3, 4, 5].map(i => (
                                <div key={i} className={`w-1 h-2 rounded-sm ${i < 5 ? 'bg-brand-primary' : 'bg-slate-800'}`} />
                            ))}
                        </div>
                    </div>
                </div>
            </div>

            <div className="h-20 bg-brand-bg/80 backdrop-blur-xl border-b border-white/5 shadow-2xl">
                <div className="max-w-[1920px] mx-auto h-full px-12 flex items-center justify-between">
                    <div className="flex items-center gap-12">
                        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setActiveTab("hub")}>
                            <div className="relative w-14 h-14 flex items-center justify-center group-hover:scale-110 transition-transform">
                                <div className="absolute inset-0 bg-brand-primary/20 blur-xl rounded-full opacity-0 group-hover:opacity-100 transition-opacity" />
                                <img src="/logo_sticker.png" alt="Logo" className="w-12 h-12 object-contain relative z-10" />
                            </div>
                            <h1 className="text-3xl font-black italic tracking-tighter brand-font text-sharp">MATCHPLAY</h1>
                        </div>

                        <nav className="hidden xl:flex items-center gap-2">
                            {sidebarItems.map((item) => (
                                <button
                                    key={item.id}
                                    onClick={() => setActiveTab(item.id)}
                                    className={`px-6 py-3 rounded-2xl text-[11px] font-black uppercase tracking-widest flex items-center gap-3 transition-all ${activeTab === item.id
                                        ? "bg-brand-primary text-white shadow-lg shadow-brand-primary/20 scale-105"
                                        : "text-slate-500 hover:text-white hover:bg-white/5"
                                        }`}
                                >
                                    <item.icon className="w-4 h-4" />
                                    {item.label}
                                </button>
                            ))}
                        </nav>
                    </div>

                    <div className="flex items-center gap-8">
                        <div
                            onClick={() => setIsWalletOpen(true)}
                            className="hidden md:flex items-center gap-3 px-5 py-3 bg-brand-primary/10 border border-brand-primary/20 rounded-2xl group cursor-pointer hover:bg-brand-primary/20 transition-all"
                        >
                            <Zap className="w-4 h-4 text-brand-primary" />
                            <div className="text-right">
                                <p className="text-[10px] font-black text-brand-primary leading-none">MATCHYCREDITS</p>
                                <p className="text-sm font-black italic brand-font text-white leading-none mt-1">1,250 MWC</p>
                            </div>
                        </div>

                        <div className="hidden lg:flex items-center gap-4 bg-slate-950 border border-white/5 px-6 py-3 rounded-2xl focus-within:border-brand-primary transition-all">
                            <Search className="w-4 h-4 text-slate-500" />
                            <input type="text" placeholder="BUSCAR LOBBIES..." className="bg-transparent text-[10px] font-bold outline-none placeholder:text-slate-700 w-48" />
                        </div>

                        <div className="flex items-center gap-5 p-1.5 pr-6 bg-slate-900/40 border border-white/5 rounded-2xl group cursor-pointer hover:border-brand-primary/50 transition-all ml-4" onClick={() => setActiveTab("settings")}>
                            <div className="relative">
                                <div className="w-11 h-11 rounded-xl bg-slate-800 overflow-hidden border border-white/10 group-hover:border-brand-primary transition-all">
                                    {avatarImage ? (
                                        <img src={avatarImage} className="w-full h-full object-cover" alt="Avatar" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <User className="w-5 h-5 text-slate-500" />
                                        </div>
                                    )}
                                </div>
                                <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-500 border-[3px] border-slate-950 rounded-full shadow-lg" />
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-[11px] font-black italic uppercase leading-none text-sharp">GAMERNODE_01</p>
                                <p className="text-[8px] font-bold text-slate-600 uppercase tracking-widest mt-1">LVL 42 • ONLINE</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
});
