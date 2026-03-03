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
    TrendingUp,
    Sparkles
} from "lucide-react";
import { PlayerMatches } from "@/components/PlayerMatches";
import { GroupList } from "@/components/GroupList";
import { GameStats } from "@/components/GameStats";
import { ProfileEditor } from "@/components/ProfileEditor";
import { AgentInbox } from "@/components/AgentInbox";
import { GamingContent } from "@/components/GamingContent";
import { FriendsList } from "@/components/FriendsList";
import { AIDualChat } from "@/components/AIDualChat";
import { NetworkStats } from "@/components/NetworkStats";
import { AgentNetwork } from "@/components/AgentNetwork";
import { TournamentBrackets } from "@/components/TournamentBrackets";
import { TeamDashboard } from "@/components/TeamDashboard";
import { MatchTicker } from "@/components/MatchTicker";
import { ArenaTree } from "@/components/ArenaTree";
import { AdHoarding } from "@/components/AdHoarding";
import { WalletModal } from "@/components/WalletModal";
import { KineticLab } from "@/components/KineticLab";
import { DashboardHeader } from "@/components/DashboardHeader";
import { PlayerAvatar } from "@/components/PlayerAvatar";
import { useKinetic } from "@/hooks/useKinetic";
import { KINETIC_EVENTS } from "@/lib/kinetic-events";

export default function MatchPlayDashboard() {
    const [activeTab, setActiveTab] = useState<string>("hub");
    const [isWalletOpen, setIsWalletOpen] = useState(false);

    // Custom Hook for Kinetic and Avatar storage
    const { headRotation, avatarImage } = useKinetic(activeTab, setActiveTab);

    const sidebarItems = [
        { id: "hub", icon: LayoutDashboard, label: "HUB" },
        { id: "nexus", icon: Users, label: "NEXUS" },
        { id: "stats", icon: Trophy, label: "STATS" },
        { id: "kinetic", icon: Sparkles, label: "KINETIC LAB" },
        { id: "settings", icon: Settings, label: "CONFIG" },
    ];

    const renderContent = () => {
        switch (activeTab) {
            case "hub":
                return (
                    <div className="flex flex-col h-full gap-6 animate-in fade-in duration-700">
                        {/* Stadium Ad Banner */}
                        <div className="w-full flex-shrink-0">
                            <AdHoarding />
                        </div>

                        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 flex-1 min-h-0">
                            {/* Left Column: Player CV & Status */}
                            <div className="lg:col-span-3 h-full overflow-y-auto pr-2 custom-scrollbar space-y-6 pb-20">
                                <div className="game-card p-6 bg-gradient-to-br from-brand-primary/20 via-slate-900 to-black relative overflow-hidden border-2 border-white/5">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-primary/10 rounded-full blur-2xl -mr-16 -mt-16" />
                                    <div className="space-y-6 relative z-10">
                                        <PlayerAvatar avatarImage={avatarImage} headRotation={headRotation} />
                                        <div className="text-center space-y-1">
                                            <h2 className="text-3xl font-black italic tracking-tighter brand-font">GAMERNODE_01</h2>
                                            <div className="px-3 py-1 bg-brand-accent/20 border border-brand-accent/50 rounded-full text-[8px] font-black text-brand-accent uppercase tracking-widest mx-auto w-fit">PRO PLAYER</div>
                                        </div>
                                        <div className="space-y-4">
                                            {[
                                                { label: "RANK", value: "ELITE GOLD", icon: Target, color: "text-brand-accent" },
                                                { label: "WINS", value: "85%", icon: Trophy, color: "text-yellow-500" },
                                                { label: "PULSE", value: "ACTIVE", icon: Zap, color: "text-brand-primary" },
                                            ].map((stat, i) => (
                                                <div key={i} className="bg-white/5 border border-white/5 p-4 rounded-xl flex items-center justify-between group hover:bg-white/10 transition-colors">
                                                    <div className="flex items-center gap-3">
                                                        <stat.icon className={`w-4 h-4 ${stat.color}`} />
                                                        <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.label}</span>
                                                    </div>
                                                    <span className="text-sm font-black italic brand-font">{stat.value}</span>
                                                </div>
                                            ))}
                                        </div>
                                        <button onClick={() => setActiveTab("settings")} className="game-button w-full !py-3 !text-[10px]">AJUSTAR PERFIL</button>
                                    </div>
                                </div>
                                <TeamDashboard />
                            </div>

                            {/* Center Column: AI & Arena Tree */}
                            <div className="lg:col-span-6 h-full overflow-y-auto px-4 custom-scrollbar space-y-8 pb-20">
                                <AIDualChat />
                                <div className="space-y-6">
                                    <div className="flex items-center justify-between">
                                        <h3 className="text-xl font-black italic brand-font uppercase">ARENA COMPETITIVA</h3>
                                        <MatchTicker />
                                    </div>
                                    <ArenaTree />
                                </div>
                            </div>

                            {/* Right Column: Streaming & Social */}
                            <div className="lg:col-span-3 h-full overflow-y-auto pl-2 custom-scrollbar space-y-8 pb-20">
                                <GamingContent />
                            </div>
                        </div>
                    </div>
                );
            case "kinetic":
                return (
                    <div className="h-full overflow-y-auto custom-scrollbar pb-20">
                        <KineticLab />
                    </div>
                );
            case "nexus":
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full animate-in slide-in-from-bottom-10 duration-700">
                        <div className="lg:col-span-7 h-full overflow-y-auto pr-2 custom-scrollbar pb-20">
                            <FriendsList />
                        </div>
                        <div className="lg:col-span-5 h-full overflow-y-auto pl-2 custom-scrollbar space-y-10 pb-20">
                            <AgentInbox />
                            <AgentNetwork />
                        </div>
                    </div>
                );
            case "stats":
                return (
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 h-full animate-in slide-in-from-bottom-10 duration-700">
                        <div className="lg:col-span-8 h-full overflow-y-auto pr-2 custom-scrollbar space-y-10 pb-20">
                            <NetworkStats />
                            <GameStats />
                            <PlayerMatches />
                        </div>
                        <div className="lg:col-span-4 h-full overflow-y-auto pl-2 custom-scrollbar pb-20">
                            <GroupList />
                        </div>
                    </div>
                );
            case "settings":
                return (
                    <div className="h-full overflow-y-auto custom-scrollbar pb-20">
                        <ProfileEditor />
                    </div>
                );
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
            <DashboardHeader
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                sidebarItems={sidebarItems}
                setIsWalletOpen={setIsWalletOpen}
                avatarImage={avatarImage}
            />

            {/* Main Content Area */}
            <div className="fixed inset-0 pt-28 px-12 overflow-hidden h-screen bg-[radial-gradient(circle_at_50%_0%,rgba(73,73,190,0.05)_0%,transparent_50%)]">
                <div className="max-w-[1920px] mx-auto h-full">
                    {renderContent()}
                </div>
            </div>


            {/* Wallet Modal */}
            <WalletModal isOpen={isWalletOpen} onClose={() => setIsWalletOpen(false)} />
        </main>
    );
}
