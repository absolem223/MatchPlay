"use client";
import React, { useState } from "react";
import { User, MessageCircle, Gamepad2, Radio, Send, X, Sword, Shield, Clock, Wifi, Trophy, Star, Mic, Paperclip } from "lucide-react";
import { Modal } from "./Modal";

const CS2_RANKS = ["Silver I", "Silver Elite", "Gold Nova I", "Gold Nova Master", "Master Guardian I", "Legendary Eagle", "Global Elite"];
const DOTA_RANKS = ["Herald", "Guardian", "Crusader", "Archon", "Legend", "Ancient", "Divine", "Immortal"];
const VALORANT_RANKS = ["Iron 1", "Bronze 3", "Silver 2", "Gold 1", "Platinum 3", "Diamond 1", "Ascendant 2", "Immortal 1", "Radiant"];
const APEX_RANKS = ["Bronze II", "Silver I", "Gold III", "Platinum II", "Diamond I", "Master", "Apex Predator"];

const friends = [
    {
        name: "NinjaSlayer", game: "CS2", status: "online", rank: "Legendary Eagle Master", agents: 2, ping: 14,
        hours: "2,140 hrs", wins: 831, losses: 402, kda: "1.82", peakRank: "Global Elite",
        messages: [
            { from: "NinjaSlayer", text: "¿Jugamos Mirage esta noche?", time: "21:43" },
            { from: "me", text: "A las 22 me libero", time: "21:45" },
            { from: "NinjaSlayer", text: "Dale, te mando invitación", time: "21:45" },
        ]
    },
    {
        name: "MechaWolf", game: "Dota 2", status: "online", rank: "Immortal — 6,240 MMR", agents: 1, ping: 22,
        hours: "4,820 hrs", wins: 1204, losses: 980, kda: "5.2", peakRank: "Top 500 Leaderboard",
        messages: [
            { from: "MechaWolf", text: "Offlane duo esta semana?", time: "18:10" },
            { from: "me", text: "Claro, pero antes de las 23", time: "18:15" },
        ]
    },
    {
        name: "ViperScope", game: "Valorant", status: "offline", rank: "Ascendant 3", agents: 3, ping: 0,
        hours: "890 hrs", wins: 312, losses: 279, kda: "1.35", peakRank: "Immortal 1",
        messages: [
            { from: "ViperScope", text: "Tengo nuevo lineup de Viper!", time: "Ayer" },
        ]
    },
    {
        name: "CyberKing", game: "Apex Legends", status: "online", rank: "Apex Predator", agents: 1, ping: 31,
        hours: "1,200 hrs", wins: 540, losses: 290, kda: "4.7", peakRank: "Apex Predator #241",
        messages: [
            { from: "CyberKing", text: "Ranked ranked RANKED", time: "20:00" },
            { from: "me", text: "Jaja ahora me uno", time: "20:02" },
        ]
    },
];

export const FriendsList = React.memo(function FriendsList() {
    const [chatFriend, setChatFriend] = useState<typeof friends[0] | null>(null);
    const [profileFriend, setProfileFriend] = useState<typeof friends[0] | null>(null);
    const [chatInput, setChatInput] = useState("");
    const [messages, setMessages] = useState<{ from: string; text: string; time: string }[]>([]);
    const [inviting, setInviting] = useState<string | null>(null);
    const [invited, setInvited] = useState(false);

    const openChat = (friend: typeof friends[0]) => {
        setChatFriend(friend);
        setMessages([...friend.messages]);
        setChatInput("");
    };

    const sendMessage = () => {
        if (!chatInput.trim()) return;
        const newMsg = { from: "me", text: chatInput, time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }) };
        setMessages(prev => [...prev, newMsg]);
        setChatInput("");
        setTimeout(() => {
            setMessages(prev => [...prev, {
                from: chatFriend!.name,
                text: "👾 OK! Agente notificado. Estaré disponible.",
                time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
            }]);
        }, 1200);
    };

    const handleInvite = (name: string) => {
        setInviting(name);
        setInvited(false);
        setTimeout(() => setInvited(true), 1500);
    };

    return (
        <div className="max-w-4xl mx-auto space-y-8 animate-in slide-in-from-bottom-10 duration-700">
            <div className="game-card p-10 bg-gradient-to-br from-brand-secondary/10 to-transparent">
                <div className="flex justify-between items-center mb-10">
                    <h2 className="text-3xl font-black italic tracking-tighter brand-font">LISTA DE AMIGOS</h2>
                    <div className="flex items-center gap-4">
                        <span className="text-[10px] font-black uppercase text-slate-500 tracking-widest">AGENTES ACTIVOS: 7</span>
                        <div className="flex -space-x-3">
                            {[1, 2, 3].map(i => (
                                <div key={i} className="w-8 h-8 rounded-full bg-brand-primary border-2 border-slate-900 flex items-center justify-center">
                                    <Radio className="w-4 h-4 text-white p-0.5" />
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                <div className="grid grid-cols-1 gap-4">
                    {friends.map((friend, i) => (
                        <div key={i} className="game-card bg-slate-950/40 p-6 flex flex-col md:flex-row items-center justify-between gap-6 hover:border-brand-primary/50 transition-all group cursor-pointer" onClick={() => setProfileFriend(friend)}>
                            <div className="flex items-center gap-6">
                                <div className="relative">
                                    <div className="w-16 h-16 rounded-2xl bg-slate-800 border-2 border-white/5 flex items-center justify-center overflow-hidden group-hover:scale-105 transition-transform">
                                        <User className="w-8 h-8 text-slate-500 group-hover:text-brand-primary transition-colors" />
                                    </div>
                                    <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-slate-900 ${friend.status === 'online' ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-slate-600'}`} />
                                </div>
                                <div className="space-y-1">
                                    <div className="flex items-center gap-3">
                                        <p className="font-black text-lg tracking-tight group-hover:text-brand-primary transition-colors uppercase italic">{friend.name}</p>
                                        <span className="text-[9px] font-black bg-brand-primary/10 text-brand-primary px-2 py-0.5 rounded-md uppercase">{friend.rank}</span>
                                    </div>
                                    <div className="flex items-center gap-4">
                                        <p className="text-xs text-slate-500 flex items-center gap-2 font-bold uppercase tracking-widest">
                                            <Gamepad2 className="w-3 h-3 text-brand-accent" /> {friend.game}
                                        </p>
                                        {friend.status === 'online' && (
                                            <p className="text-[9px] font-black text-green-400 flex items-center gap-1">
                                                <Wifi className="w-3 h-3" /> {friend.ping}ms
                                            </p>
                                        )}
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-4 w-full md:w-auto" onClick={e => e.stopPropagation()}>
                                <div className="flex gap-2 flex-1 md:flex-none justify-center">
                                    <button
                                        onClick={() => openChat(friend)}
                                        className="game-button !py-2 !px-4 !text-[10px] flex items-center gap-2 !bg-slate-800 !border-white/5 hover:!bg-brand-primary"
                                    >
                                        <MessageCircle className="w-3 h-3" /> CHAT
                                    </button>
                                    <button
                                        onClick={() => handleInvite(friend.name)}
                                        className="game-button !py-2 !px-4 !text-[10px] !bg-brand-secondary !border-black/30"
                                    >
                                        INVITAR
                                    </button>
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>

            <div className="bg-brand-primary/5 border border-white/5 rounded-[2rem] p-8 text-center">
                <p className="text-xs text-slate-500 font-bold uppercase tracking-[0.3em]">Protocolo Agéntico v2.4 Activo - Escaneando Red de Amigos</p>
            </div>

            {/* Chat Modal */}
            {chatFriend && (
                <Modal onClose={() => setChatFriend(null)}>
                    <div className="flex flex-col h-[500px]">
                        <div className="flex items-center gap-4 pb-6 border-b border-white/10 mb-4">
                            <div className="relative">
                                <div className="w-12 h-12 rounded-2xl bg-slate-800 border-2 border-brand-primary/50 flex items-center justify-center">
                                    <User className="w-6 h-6 text-brand-primary" />
                                </div>
                                <div className={`absolute -bottom-1 -right-1 w-4 h-4 rounded-full border-4 border-slate-900 ${chatFriend.status === 'online' ? 'bg-green-500' : 'bg-slate-600'}`} />
                            </div>
                            <div>
                                <h3 className="font-black italic text-xl brand-font uppercase">{chatFriend.name}</h3>
                                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{chatFriend.game} • {chatFriend.rank}</p>
                            </div>
                        </div>

                        <div className="flex-1 overflow-y-auto space-y-3 pr-2 scrollbar-hide">
                            {messages.map((msg, i) => (
                                <div key={i} className={`flex ${msg.from === 'me' ? 'justify-end' : 'justify-start'}`}>
                                    <div className={`max-w-[75%] p-3 rounded-2xl text-xs font-bold leading-relaxed ${msg.from === 'me'
                                        ? 'bg-brand-primary text-white rounded-br-none'
                                        : 'bg-slate-900 border border-white/5 text-slate-300 rounded-bl-none italic'
                                        }`}>
                                        {msg.text}
                                        <p className="text-[8px] opacity-50 mt-1">{msg.time}</p>
                                    </div>
                                </div>
                            ))}
                        </div>

                        <div className="relative mt-4 pt-4 border-t border-white/10 flex items-center gap-3">
                            <button className="p-3 bg-slate-900 text-slate-500 rounded-xl hover:text-brand-primary transition-all">
                                <Paperclip className="w-4 h-4" />
                            </button>
                            <button className="p-3 bg-slate-900 text-slate-500 rounded-xl hover:text-brand-primary transition-all">
                                <Mic className="w-4 h-4" />
                            </button>
                            <div className="relative flex-1">
                                <input
                                    type="text"
                                    value={chatInput}
                                    onChange={e => setChatInput(e.target.value)}
                                    onKeyDown={e => e.key === 'Enter' && sendMessage()}
                                    placeholder={`Mensaje a ${chatFriend.name}...`}
                                    className="w-full bg-slate-950 border-2 border-white/5 rounded-2xl py-3 pl-4 pr-12 text-xs font-bold focus:border-brand-primary outline-none transition-all"
                                />
                                <button onClick={sendMessage} className="absolute right-2 top-1.5 p-2 bg-brand-primary text-white rounded-xl hover:scale-110 active:scale-95 transition-all">
                                    <Send className="w-4 h-4" />
                                </button>
                            </div>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Profile Modal */}
            {profileFriend && (
                <Modal onClose={() => setProfileFriend(null)}>
                    <div className="space-y-8">
                        <div className="flex items-center gap-6">
                            <div className="relative">
                                <div className="w-20 h-20 rounded-3xl bg-slate-800 border-2 border-brand-secondary/50 flex items-center justify-center">
                                    <User className="w-10 h-10 text-brand-secondary" />
                                </div>
                                <div className={`absolute -bottom-1 -right-1 w-5 h-5 rounded-full border-4 border-slate-900 ${profileFriend.status === 'online' ? 'bg-green-500 shadow-[0_0_8px_#22c55e]' : 'bg-slate-600'}`} />
                            </div>
                            <div>
                                <h2 className="text-3xl font-black italic brand-font tracking-tighter uppercase">{profileFriend.name}</h2>
                                <p className="text-brand-primary text-sm font-black">{profileFriend.rank}</p>
                                <p className="text-slate-500 text-[10px] font-bold uppercase tracking-widest mt-1">{profileFriend.game} • {profileFriend.hours}</p>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                            {[
                                { label: "Victorias", value: profileFriend.wins, icon: Trophy, color: "text-yellow-400" },
                                { label: "Derrotas", value: profileFriend.losses, icon: X, color: "text-red-400" },
                                { label: "KDA", value: profileFriend.kda, icon: Sword, color: "text-brand-primary" },
                                { label: "Ping", value: profileFriend.status === "online" ? `${profileFriend.ping}ms` : "—", icon: Wifi, color: profileFriend.ping < 20 ? "text-green-400" : "text-yellow-400" },
                            ].map((item, i) => (
                                <div key={i} className="bg-slate-950 border border-white/5 rounded-2xl p-5 text-center">
                                    <item.icon className={`w-5 h-5 mx-auto mb-2 ${item.color}`} />
                                    <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">{item.label}</p>
                                    <p className="text-xl font-black italic brand-font">{item.value}</p>
                                </div>
                            ))}
                        </div>

                        <div className="flex items-center justify-between bg-brand-accent/5 border border-brand-accent/20 rounded-2xl p-5">
                            <div>
                                <p className="text-[9px] font-black text-slate-500 uppercase tracking-widest">Rango Pico</p>
                                <p className="text-sm font-black text-brand-accent">{profileFriend.peakRank}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                {Array.from({ length: profileFriend.agents }).map((_, idx) => (
                                    <div key={idx} className="w-3 h-3 rounded-full bg-brand-secondary animate-pulse" />
                                ))}
                                <span className="text-[9px] font-black text-slate-500">{profileFriend.agents} agente{profileFriend.agents !== 1 ? 's' : ''} activo{profileFriend.agents !== 1 ? 's' : ''}</span>
                            </div>
                        </div>

                        <div className="flex gap-4">
                            <button onClick={() => { setProfileFriend(null); openChat(profileFriend); }} className="game-button flex-1 flex items-center justify-center gap-2">
                                <MessageCircle className="w-4 h-4" /> ABRIR CHAT
                            </button>
                            <button onClick={() => handleInvite(profileFriend.name)} className="game-button flex-1 !bg-brand-secondary !border-black/20">
                                INVITAR A PARTIDA
                            </button>
                        </div>
                    </div>
                </Modal>
            )}

            {/* Invite confirmation modal */}
            {inviting && (
                <Modal onClose={() => { setInviting(null); setInvited(false); }}>
                    <div className="text-center space-y-8 py-4">
                        {!invited ? (
                            <>
                                <div className="w-20 h-20 rounded-full bg-brand-secondary/10 border-2 border-brand-secondary/30 flex items-center justify-center mx-auto">
                                    <div className="w-8 h-8 border-4 border-brand-secondary border-t-transparent rounded-full animate-spin" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black italic brand-font">ENVIANDO INVITACIÓN</h3>
                                    <p className="text-slate-500 font-bold text-sm mt-2">Contactando al agente de {inviting}...</p>
                                </div>
                            </>
                        ) : (
                            <>
                                <div className="w-20 h-20 rounded-full bg-green-500/10 border-2 border-green-500/30 flex items-center justify-center mx-auto">
                                    <Star className="w-10 h-10 text-green-400" />
                                </div>
                                <div>
                                    <h3 className="text-2xl font-black italic brand-font text-green-400">¡INVITACIÓN ENVIADA!</h3>
                                    <p className="text-slate-400 font-bold text-sm mt-2">El agente de {inviting} fue notificado. Te avisará cuando confirme.</p>
                                </div>
                                <button onClick={() => { setInviting(null); setInvited(false); }} className="game-button !bg-green-600 !border-green-800">
                                    CERRAR
                                </button>
                            </>
                        )}
                    </div>
                </Modal>
            )}
        </div>
    );
});
