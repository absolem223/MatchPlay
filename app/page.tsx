"use client";
import React, { useState, useEffect } from "react";
import {
    LayoutDashboard,
    Inbox,
    Trophy,
    Settings,
    Search,
    User,
    Play,
    Users,
    Gamepad2,
    Shield,
    Star,
    Award,
    Target,
    BarChart3,
    Zap,
    ChevronRight,
    TrendingUp
} from "lucide-react";
import { PlayerMatches } from "@/components/PlayerMatches";
import { GroupList } from "@/components/GroupList";
import { GameStats } from "@/components/GameStats";
import { ProfileEditor } from "@/components/ProfileEditor";
import { AgentInbox } from "@/components/AgentInbox";
import { GamingContent } from "@/components/GamingContent";
import { FriendsList } from "@/components/FriendsList";
import { AIDualChat } from "@/components/AIDualChat";

export default function MatchPlayDashboard() {
    const [activeTab, setActiveTab] = useState("dashboard");
    const [avatarImage, setAvatarImage] = useState<string | null>(null);

    useEffect(() => {
        const saved = localStorage.getItem('matchplay_avatar');
        if (saved) setAvatarImage(saved);

        const handleStorage = () => {
            const current = localStorage.getItem('matchplay_avatar');
            setAvatarImage(current);
        };
        window.addEventListener('storage', handleStorage);
        return () => window.removeEventListener('storage', handleStorage);
    }, []);

    const sidebarItems = [
        { id: "dashboard", icon: LayoutDashboard, label: "DASHBOARD" },
        { id: "live", icon: Play, label: "LIVE" },
        { id: "inbox", icon: Inbox, label: "INBOX" },
        { id: "social", icon: Users, label: "SOCIAL" },
        { id: "stats", icon: Trophy, label: "LEGACY" },
        { id: "settings", icon: Settings, label: "CONFIG" },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "dashboard":
                return (
                    <div className="space-y-12 animate-in fade-in duration-700">
                        {/* CV Style Profile Section */}
                        <div className="game-card p-10 bg-gradient-to-br from-brand-primary/20 via-slate-900 to-black relative overflow-hidden border-2 border-white/5">
                            <div className="absolute top-0 right-0 w-96 h-96 bg-brand-primary/10 rounded-full blur-3xl -mr-48 -mt-48" />

                            <div className="flex flex-col lg:flex-row gap-12 items-center lg:items-start relative z-10">
                                {/* Large Avatar Plate */}
                                <div className="relative group">
                                    <div className="w-64 h-64 rounded-[3rem] bg-slate-950 border-[6px] border-white/10 overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.5)] transform -rotate-2 group-hover:rotate-0 transition-all duration-500">
                                        {avatarImage ? (
                                            <img src={avatarImage} className="w-full h-full object-cover" alt="Avatar" />
                                        ) : (
                                            <div className="w-full h-full flex items-center justify-center bg-slate-900">
                                                <User className="w-24 h-24 text-white/20" />
                                            </div>
                                        )}
                                    </div>
                                    <div className="absolute -bottom-4 -right-4 bg-brand-secondary text-white p-4 rounded-3xl shadow-2xl border-2 border-white/20 transform rotate-12 group-hover:rotate-0 transition-all">
                                        <Award className="w-6 h-6" />
                                    </div>
                                </div>

                                {/* Stats & Info CV */}
                                <div className="flex-1 space-y-8 text-center lg:text-left">
                                    <div className="space-y-2">
                                        <div className="flex items-center justify-center lg:justify-start gap-4">
                                            <h2 className="text-6xl font-black italic tracking-tighter brand-font">GAMERNODE_01</h2>
                                            <div className="px-4 py-1 bg-brand-accent/20 border border-brand-accent/50 rounded-full text-[10px] font-black text-brand-accent uppercase tracking-widest h-fit">PRO PLAYER</div>
                                        </div>
                                        <p className="text-slate-400 font-bold tracking-[0.3em] uppercase text-xs">Latencia Global: 15ms • Tiempo de Vuelo: 420h</p>
                                    </div>

                                    <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
                                        {[
                                            { label: "RANKING", value: "ELITE GOLD", icon: Target, color: "text-brand-accent" },
                                            { label: "VISTAS", value: "1.2K", icon: Play, color: "text-brand-secondary" },
                                            { label: "WINS", value: "85%", icon: Trophy, color: "text-yellow-500" },
                                            { label: "PULSO", value: "ACTIVO", icon: Zap, color: "text-brand-primary" },
                                        ].map((stat, i) => (
                                            <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-2xl hover:bg-white/10 transition-colors">
                                                <stat.icon className={`w-5 h-5 mb-2 mx-auto lg:mx-0 ${stat.color}`} />
                                                <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</p>
                                                <p className="text-xl font-black italic brand-font">{stat.value}</p>
                                            </div>
                                        ))}
                                    </div>

                                    <div className="flex flex-wrap justify-center lg:justify-start gap-4">
                                        <button onClick={() => setActiveTab("settings")} className="game-button !py-4 px-8 min-w-[200px]">EDITAR PERFIL</button>
                                        <button onClick={() => setActiveTab("live")} className="bg-white/5 hover:bg-white/10 text-white font-black text-[10px] px-8 py-4 rounded-2xl border border-white/10 tracking-widest uppercase transition-all">COMPARTIR CV</button>
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* AI Interaction Zone */}
                        <div className="space-y-6">
                            <div className="flex items-center gap-4">
                                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent" />
                                <h3 className="text-2xl font-black italic brand-font tracking-tighter uppercase">NÚCLEO DE INTELIGENCIA</h3>
                                <div className="h-px flex-1 bg-gradient-to-r from-transparent via-brand-primary/20 to-transparent" />
                            </div>
                            <AIDualChat />
                        </div>
                    </div>
                );
            case "live":
                return <GamingContent />;
            case "inbox":
                return <AgentInbox />;
            case "social":
                return <FriendsList />;
            case "stats":
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                        <div className="lg:col-span-8 space-y-10">
                            <GameStats />
                            <PlayerMatches />
                        </div>
                        <div className="lg:col-span-4">
                            <GroupList />
                        </div>
                    </div>
                );
            case "settings":
                return <ProfileEditor />;
            default:
                return (
                    <div className="flex items-center justify-center aspect-video border-4 border-dashed border-white/5 rounded-[4rem]">
                        <p className="text-slate-700 font-black italic text-4xl uppercase tracking-tighter animate-pulse">CONTENIDO EN DESARROLLO</p>
                    </div>
                );
        }
    };

    return (
        <main className="min-h-screen bg-brand-bg text-white selection:bg-brand-primary selection:text-white pb-20">
            {/* Top Navigation */}
            <div className="fixed top-0 left-0 right-0 h-24 bg-brand-bg/80 backdrop-blur-xl z-50 border-b border-white/5">
                <div className="max-w-[1800px] mx-auto h-full px-12 flex items-center justify-between">
                    <div className="flex items-center gap-12">
                        <div className="flex items-center gap-4 group cursor-pointer" onClick={() => setActiveTab("dashboard")}>
                            <div className="w-12 h-12 bg-gradient-to-br from-brand-primary to-brand-secondary rounded-2xl flex items-center justify-center rotate-3 group-hover:rotate-12 transition-all shadow-[0_0_20px_rgba(73,73,190,0.4)]">
                                <Gamepad2 className="w-7 h-7 text-white" />
                            </div>
                            <h1 className="text-3xl font-black italic tracking-tighter brand-font">MATCHPLAY</h1>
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
                        <div className="hidden lg:flex items-center gap-4 bg-slate-950 border border-white/5 px-6 py-3 rounded-2xl focus-within:border-brand-primary transition-all">
                            <Search className="w-4 h-4 text-slate-500" />
                            <input type="text" placeholder="BUSCAR LOBBIES..." className="bg-transparent text-[10px] font-bold outline-none placeholder:text-slate-700 w-48" />
                        </div>

                        <div className="flex items-center gap-6 p-2 pr-6 bg-slate-950 border border-white/5 rounded-3xl group cursor-pointer hover:border-brand-primary transition-all" onClick={() => setActiveTab("settings")}>
                            <div className="relative">
                                <div className="w-12 h-12 rounded-2xl bg-brand-secondary overflow-hidden border-2 border-white/10 group-hover:border-brand-primary transition-all">
                                    {avatarImage ? (
                                        <img src={avatarImage} className="w-full h-full object-cover" alt="Avatar" />
                                    ) : (
                                        <div className="w-full h-full flex items-center justify-center">
                                            <User className="w-6 h-6 text-white" />
                                        </div>
                                    )}
                                </div>
                                <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-500 border-4 border-slate-950 rounded-full" />
                            </div>
                            <div className="hidden sm:block">
                                <p className="text-xs font-black italic uppercase leading-none">GAMERNODE_01</p>
                                <p className="text-[9px] font-bold text-slate-500 uppercase tracking-widest mt-1">LVL 42 • ONLINE</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Main Content Area */}
            <div className="pt-32 px-12 max-w-[1800px] mx-auto min-h-[calc(100vh-8rem)]">
                {renderContent()}
            </div>

            {/* Decorative Footer (Mini) */}
            <div className="max-w-[1800px] mx-auto px-12 py-10 border-t border-white/5 mt-20 flex justify-between items-center opacity-30">
                <p className="text-[9px] font-black tracking-widest uppercase">MatchPlay Protocol v0.6.2 // Neural Synapse Active</p>
                <div className="flex gap-4">
                    <TrendingUp className="w-4 h-4" />
                    <Shield className="w-4 h-4" />
                    <Zap className="w-4 h-4" />
                </div>
            </div>
        </main>
    );
}
