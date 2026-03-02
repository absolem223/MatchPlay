"use client";
import React, { useState } from "react";
import { Play, Tv, Share2, Heart, ExternalLink, Radio, MessageSquare, Video, Globe, Flame, Trophy, X } from "lucide-react";
import { Modal } from "./Modal";

const channels = [
    { name: "ESL_CS2", viewers: "45.2k", category: "Counter-Strike 2", type: "Live", youtubeId: "j_S_u-xY2Fk" },
    { name: "PGL_Dota2", viewers: "22.8k", category: "Dota 2", type: "Live", youtubeId: "nU1bU1qWq3c" },
    { name: "VALORANT_Masters", viewers: "112k", category: "Valorant", type: "Live", youtubeId: "O8YmX5Wv8fA" },
];

const highlights = [
    { title: "Ace de s1mple en Nuke", date: "Hace 2 horas", views: "12k", youtubeId: "X8-pGNDB1t8" },
    { title: "Wombo Combo TI12", date: "Ayer", views: "45k", youtubeId: "c_lGCH6k9vA" },
    { title: "Clutch 1v5 Radiant", date: "Hace 3 días", views: "8k", youtubeId: "O8YmX5Wv8fA" },
];

export function GamingContent() {
    const [selectedVideo, setSelectedVideo] = useState<any>(null);

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-black italic tracking-tighter brand-font uppercase">STREAMING & CLIPS</h2>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1 mt-2">Sincronización global de Matchy Activa</p>
                </div>
            </div>

            {/* Featured Stream */}
            <div className="game-card aspect-video w-full bg-slate-950 border-brand-primary/20 relative group overflow-hidden cursor-pointer" onClick={() => setSelectedVideo({ title: "IEM KATOWICE 2024 - GRAND FINALS", youtubeId: "j_S_u-xY2Fk" })}>
                <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/20 to-transparent z-10" />
                <img
                    src="https://images.unsplash.com/photo-1542751371-adc38448a05e?q=80&w=2070&auto=format&fit=crop"
                    className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:scale-105 transition-transform duration-[3s]"
                    alt="Gaming Background"
                />
                <div className="absolute inset-0 flex items-center justify-center z-20">
                    <div className="w-24 h-24 rounded-full bg-brand-primary/20 backdrop-blur-md flex items-center justify-center border-4 border-brand-primary shadow-[0_0_50px_rgba(73,73,190,0.5)] group-hover:scale-110 transition-all">
                        <Play className="w-10 h-10 text-white fill-white ml-2" />
                    </div>
                </div>
                <div className="absolute top-8 left-8 z-20 flex items-center gap-3">
                    <div className="bg-red-600 text-white text-[10px] font-black px-4 py-1.5 rounded-full flex items-center gap-2 animate-pulse shadow-lg">
                        <div className="w-1.5 h-1.5 rounded-full bg-white" /> LIVE
                    </div>
                </div>
                <div className="absolute bottom-10 left-10 z-20 right-10">
                    <h3 className="text-4xl font-black italic brand-font tracking-tighter text-white mb-2 drop-shadow-2xl">IEM KATOWICE 2024 - GRAND FINALS</h3>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] flex items-center gap-2">
                        <Radio className="w-4 h-4 text-brand-primary" /> 124K Espectadores • CS2 PRO LEAGUE
                    </p>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
                <div className="lg:col-span-8 space-y-10">
                    <div className="flex items-center justify-between">
                        <h3 className="text-2xl font-black italic brand-font flex items-center gap-3">
                            <Flame className="w-6 h-6 text-brand-secondary" /> CANALES RECOMENDADOS
                        </h3>
                        <button className="text-[10px] font-black uppercase text-slate-500 hover:text-brand-primary transition-colors flex items-center gap-2">
                            <Globe className="w-3 h-3" /> OTROS LINKS
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {channels.map((ch, i) => (
                            <div key={i} className="game-card bg-slate-900/40 p-6 flex items-center justify-between group hover:bg-slate-950 transition-all border-white/5 cursor-pointer" onClick={() => setSelectedVideo(ch)}>
                                <div className="flex items-center gap-5">
                                    <div className="w-14 h-14 rounded-2xl bg-black/40 border-2 border-white/5 flex items-center justify-center group-hover:border-brand-secondary transition-all">
                                        <div className="relative">
                                            <Video className="w-7 h-7 text-slate-600 group-hover:text-brand-secondary" />
                                            <Play className="absolute inset-0 m-auto w-3 h-3 text-white fill-white opacity-0 group-hover:opacity-100 transition-opacity" />
                                        </div>
                                    </div>
                                    <div>
                                        <p className="font-black text-sm tracking-tight group-hover:text-white uppercase italic">{ch.name}</p>
                                        <p className="text-[9px] text-slate-500 font-bold uppercase tracking-widest">{ch.category}</p>
                                    </div>
                                </div>
                                <button className="p-3 bg-slate-800 rounded-xl hover:bg-brand-secondary transition-colors text-white border border-white/5 shadow-lg">
                                    <ExternalLink className="w-4 h-4" />
                                </button>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="lg:col-span-4 space-y-10">
                    <h3 className="text-2xl font-black italic brand-font flex items-center gap-3">
                        <Trophy className="w-6 h-6 text-brand-accent" /> MEJORES MOMENTOS
                    </h3>
                    <div className="space-y-4">
                        {highlights.map((h, i) => (
                            <div key={i} className="game-card bg-slate-900/40 p-5 group flex items-start gap-4 hover:bg-slate-950 transition-all cursor-pointer border-white/5" onClick={() => setSelectedVideo(h)}>
                                <div className="w-20 h-14 rounded-xl bg-black border border-white/10 flex-shrink-0 relative overflow-hidden group-hover:border-brand-accent transition-all flex items-center justify-center">
                                    <img
                                        src={`https://img.youtube.com/vi/${h.youtubeId}/mqdefault.jpg`}
                                        className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 transition-opacity"
                                        alt={h.title}
                                    />
                                    <Play className="w-5 h-5 text-white/20 group-hover:text-brand-accent group-hover:fill-brand-accent relative z-10" />
                                </div>
                                <div className="space-y-1">
                                    <p className="text-[11px] font-black text-white group-hover:text-brand-accent transition-colors leading-tight uppercase italic">{h.title}</p>
                                    <div className="flex items-center gap-3 text-[9px] font-bold text-slate-500">
                                        <span>{h.date}</span>
                                        <span className="text-brand-accent">{h.views} VIEWS</span>
                                    </div>
                                </div>
                            </div>
                        ))}
                        <button className="game-button w-full !bg-slate-800 !border-white/10 hover:!bg-brand-accent py-4 !text-[10px]">VER TODO EL ARCHIVO</button>
                    </div>
                </div>
            </div>

            <Modal isOpen={!!selectedVideo} onClose={() => setSelectedVideo(null)} title={selectedVideo?.title || selectedVideo?.name || "REPRODUCTOR MULTIMEDIA"}>
                <div className="space-y-6">
                    <div className="aspect-video w-full bg-black rounded-3xl border-4 border-white/5 shadow-2xl relative overflow-hidden">
                        {selectedVideo?.youtubeId ? (
                            <iframe
                                className="w-full h-full"
                                src={`https://www.youtube.com/embed/${selectedVideo.youtubeId}?autoplay=1&mute=0`}
                                title="YouTube video player"
                                frameBorder="0"
                                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                                allowFullScreen
                            ></iframe>
                        ) : (
                            <div className="flex flex-col items-center justify-center h-full gap-4">
                                <div className="w-20 h-20 rounded-full border-2 border-white/20 flex items-center justify-center animate-pulse">
                                    <Play className="w-10 h-10 text-white fill-white/10" />
                                </div>
                                <p className="text-xs font-black text-white/30 uppercase tracking-[0.5em]">CARGANDO STREAM...</p>
                            </div>
                        )}
                    </div>
                    <div className="p-6 bg-slate-950 rounded-3xl border border-white/5 flex items-center justify-between">
                        <div className="space-y-1">
                            <p className="text-[10px] font-black text-brand-primary uppercase">CANAL MatchPlay_MEDIA</p>
                            <h4 className="text-xl font-black italic text-white uppercase">{selectedVideo?.title || selectedVideo?.name}</h4>
                        </div>
                        <div className="flex gap-3">
                            <button className="p-4 bg-slate-900 rounded-2xl border border-white/5 text-slate-400 hover:text-white transition-all">
                                <Share2 className="w-5 h-5" />
                            </button>
                            <button className="p-4 bg-brand-primary/10 rounded-2xl border border-brand-primary/20 text-brand-primary hover:bg-brand-primary hover:text-white transition-all">
                                <ExternalLink className="w-5 h-5" />
                            </button>
                        </div>
                    </div>
                </div>
            </Modal>
        </div>
    );
}
