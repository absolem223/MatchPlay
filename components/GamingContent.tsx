"use client";
import React, { useState, useEffect } from "react";
import { Play, Eye, Clock, Youtube, ExternalLink, Sparkles, Share2, Radio, Globe, Flame, Trophy } from "lucide-react";
import { Modal } from "./Modal";

const channels = [
    { name: "K/DA - POP/STARS", category: "Riot Games", viewers: "600M", youtubeId: "UOxkGD8qRB4", current: "League of Legends Official" },
    { name: "VALORANT CHAMPIONS 2024", category: "Esports", viewers: "45M", youtubeId: "DX4BE9GmpH4", current: "Cinematic Trailer" },
    { name: "CS2: OFFICIAL LAUNCH", category: "Valve", viewers: "50M", youtubeId: "nSE38xjMLqE", current: "Official Cinematic" },
    { name: "DOTA 2: JOIN THE BATTLE", category: "Valve", viewers: "30M", youtubeId: "SmnqsdeHFT0", current: "Official Trailer" },
];

const highlights = [
    { title: "K/DA - POP/STARS Official", date: "Hace 5 años", views: "612M", youtubeId: "UOxkGD8qRB4", category: "League of Legends" },
    { title: "CS2 Launch Trailer", date: "Hace 1 año", views: "24M", youtubeId: "nSE38xjMLqE", category: "Counter-Strike" },
    { title: "Valorant Champions 2024", date: "Hace 4 meses", views: "58M", youtubeId: "DX4BE9GmpH4", category: "Valorant" },
    { title: "Dota 2: Join the Battle", date: "Hace 10 años", views: "18M", youtubeId: "SmnqsdeHFT0", category: "Dota 2" },
    { title: "LEAGUE 2024 ANTHEM", date: "Hace 2 meses", views: "32M", youtubeId: "5FrhtahQiRc", category: "League of Legends" },
    { title: "Elden Ring: Shadow of the Erdtree", date: "Hace 6 meses", views: "32M", youtubeId: "qLZenOn7WUo", category: "Elden Ring" },
];

const FEATURED_VIDEO_ID = "OCAugXVyrbk";
const FEATURED_VIDEO_TITLE = "WORLD MASTERS: GLOBAL FINALS";

export const GamingContent = React.memo(function GamingContent() {
    const [selectedVideo, setSelectedVideo] = useState<string | null>(null);
    const [isLoading, setIsLoading] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => setIsLoading(false), 2000);
        return () => clearTimeout(timer);
    }, []);

    const selectedVideoData = selectedVideo === FEATURED_VIDEO_ID
        ? { name: FEATURED_VIDEO_TITLE, category: "CS2 PRO LEAGUE" }
        : selectedVideo
            ? (channels.find(c => c.youtubeId === selectedVideo) || highlights.find(h => h.youtubeId === selectedVideo))
            : null;

    const getThumbnailUrl = (id: string) => `https://img.youtube.com/vi/${id}/hqdefault.jpg`;

    return (
        <div className="space-y-12 animate-in fade-in slide-in-from-bottom-5 duration-700 pb-20">
            <div className="flex items-center justify-between">
                <div>
                    <h2 className="text-4xl font-black italic tracking-tighter brand-font uppercase">STREAMING & CLIPS</h2>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1 mt-2">Sincronización global de Matchy Activa</p>
                </div>
            </div>

            {/* Featured Stream */}
            <div className="game-card aspect-video w-full bg-slate-950 border-brand-primary/20 relative group overflow-hidden cursor-pointer" onClick={() => setSelectedVideo(FEATURED_VIDEO_ID)}>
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
                    <h3 className="text-4xl font-black italic brand-font tracking-tighter text-white mb-2 drop-shadow-2xl uppercase">{FEATURED_VIDEO_TITLE}</h3>
                    <p className="text-slate-400 font-bold uppercase tracking-widest text-[10px] flex items-center gap-2">
                        <Radio className="w-4 h-4 text-brand-primary" /> 124K Espectadores • CS2 PRO LEAGUE
                    </p>
                </div>
            </div>

            {/* Canales Recomendados */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-black italic brand-font flex items-center gap-3">
                        <Flame className="w-6 h-6 text-brand-secondary" /> CANALES RECOMENDADOS
                    </h3>
                    <button className="text-[10px] font-black uppercase text-slate-500 hover:text-brand-primary transition-colors flex items-center gap-2">
                        <Globe className="w-3 h-3" /> OTROS LINKS
                    </button>
                </div>

                <div className="grid grid-cols-2 gap-4">
                    {isLoading ? (
                        [1, 2, 3, 4].map(i => (
                            <div key={i} className="aspect-video bg-slate-900/50 rounded-2xl animate-pulse border border-white/5" />
                        ))
                    ) : (
                        channels.map((channel, i) => (
                            <div
                                key={i}
                                onClick={() => setSelectedVideo(channel.youtubeId)}
                                className="group cursor-pointer relative aspect-video bg-black rounded-2xl overflow-hidden border border-white/5 hover:border-brand-primary/50 transition-all shadow-xl"
                            >
                                <img
                                    src={getThumbnailUrl(channel.youtubeId)}
                                    alt={channel.name}
                                    className="w-full h-full object-cover opacity-60 group-hover:opacity-100 group-hover:scale-110 transition-all duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-80" />
                                <div className="absolute bottom-3 left-3 right-3">
                                    <p className="text-[9px] font-black text-white italic truncate uppercase text-sharp">{channel.name}</p>
                                    <div className="flex items-center gap-2 mt-1">
                                        <div className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse" />
                                        <span className="text-[7px] font-bold text-slate-400 uppercase tracking-widest">{channel.viewers} VIEWERS</span>
                                    </div>
                                </div>
                                <div className="absolute top-2 right-2 p-1.5 bg-brand-primary/20 backdrop-blur-md rounded-lg opacity-0 group-hover:opacity-100 transition-opacity">
                                    <Play className="w-3 h-3 text-brand-primary fill-brand-primary" />
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </div>

            {/* Mejores Momentos */}
            <div className="space-y-6">
                <div className="flex items-center justify-between">
                    <div>
                        <h3 className="text-2xl font-black italic brand-font uppercase text-sharp flex items-center gap-3">
                            <Trophy className="w-6 h-6 text-brand-accent" /> MEJORES MOMENTOS
                        </h3>
                        <p className="text-[8px] font-black text-slate-500 uppercase tracking-[0.3em] mt-1 italic">Archivo de Sincronización</p>
                    </div>
                </div>

                <div className="space-y-3">
                    {isLoading ? (
                        [1, 2, 3].map(i => (
                            <div key={i} className="h-24 bg-slate-900/50 rounded-[2rem] animate-pulse border border-white/5" />
                        ))
                    ) : (
                        highlights.map((item, i) => (
                            <div
                                key={i}
                                onClick={() => setSelectedVideo(item.youtubeId)}
                                className="p-1 bg-slate-950/40 border border-white/5 rounded-[2rem] flex items-center gap-4 group cursor-pointer hover:border-brand-primary/30 transition-all hover:bg-slate-900/40"
                            >
                                <div className="w-20 h-20 rounded-[1.8rem] overflow-hidden relative shrink-0">
                                    <img
                                        src={getThumbnailUrl(item.youtubeId)}
                                        className="w-full h-full object-cover group-hover:scale-125 transition-transform duration-700 opacity-60 group-hover:opacity-100"
                                        alt={item.title}
                                    />
                                    <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity">
                                        <Play className="w-5 h-5 text-brand-primary fill-brand-primary" />
                                    </div>
                                </div>
                                <div className="flex-1 min-w-0 pr-4">
                                    <div className="flex items-center justify-between mb-1">
                                        <span className="text-[7px] font-black text-brand-primary uppercase tracking-[0.2em]">{item.category}</span>
                                        <span className="text-[7px] font-black text-slate-600 uppercase italic shrink-0">{item.views} VIEWS</span>
                                    </div>
                                    <p className="text-[11px] font-black text-slate-100 italic leading-tight text-sharp group-hover:text-brand-primary transition-colors truncate">{item.title}</p>
                                    <div className="flex items-center gap-3 mt-2 text-slate-500 text-[8px] font-black uppercase">
                                        <span className="flex items-center gap-1"><Clock className="w-2 h-2" /> {item.date}</span>
                                        <span className="text-slate-700 tracking-[0.3em]">// CLIP</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>
                <button className="game-button w-full !bg-slate-800 !border-white/10 hover:!bg-brand-accent py-4 !text-[10px]">VER TODO EL ARCHIVO</button>
            </div>

            <Modal
                isOpen={!!selectedVideo}
                onClose={() => setSelectedVideo(null)}
                title={(
                    (selectedVideoData && 'name' in selectedVideoData ? selectedVideoData.name : '') ||
                    (selectedVideoData && 'title' in selectedVideoData ? (selectedVideoData as any).title : '') ||
                    "PREVIEW"
                ).toUpperCase()}
            >
                <div className="space-y-6">
                    <div className="aspect-video w-full bg-black rounded-3xl border-4 border-white/5 shadow-2xl relative overflow-hidden">
                        {selectedVideo ? (
                            <iframe
                                className="w-full h-full"
                                src={`https://www.youtube.com/embed/${selectedVideo}?autoplay=1&mute=1&rel=0`}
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
                            <h4 className="text-xl font-black italic text-white uppercase">
                                {(selectedVideoData && 'name' in selectedVideoData ? selectedVideoData.name : '') ||
                                    (selectedVideoData && 'title' in selectedVideoData ? (selectedVideoData as any).title : '')}
                            </h4>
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

                    {/* AI Commentary Section */}
                    <div className="p-6 bg-brand-primary/5 border border-brand-primary/20 rounded-3xl space-y-4">
                        <div className="flex items-center gap-3">
                            <div className="w-8 h-8 rounded-xl bg-brand-primary/20 flex items-center justify-center border border-brand-primary/40">
                                <Sparkles className="w-4 h-4 text-brand-primary" />
                            </div>
                            <h5 className="text-[10px] font-black uppercase tracking-widest text-brand-primary">COMENTARIO DE MATCHY (IA)</h5>
                        </div>
                        <p className="text-xs text-slate-300 italic font-medium leading-relaxed">
                            "Análisis táctico: La rotación hacia B es inminente. Si el equipo defensor mantiene la disciplina en los ángulos, la victoria está asegurada con un 84% de probabilidad."
                        </p>
                    </div>
                </div>
            </Modal>
        </div>
    );
});
