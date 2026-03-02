"use client";
import React, { useState, useRef } from "react";
import { Camera, Save, Shield, Star, Wand2, CheckCircle, Trash2 } from "lucide-react";

export function ProfileEditor() {
    const [name, setName] = useState("GamerNode_01");
    const [bio, setBio] = useState("Proplayer en progreso. Me gusta el CS2 y Dota 2.");
    const [avatar, setAvatar] = useState<string | null>(null);
    const [isSaving, setIsSaving] = useState(false);
    const [isSaved, setIsSaved] = useState(false);
    const [showEffects, setShowEffects] = useState(false);

    // Nano Banana Effects State
    const [filters, setFilters] = useState({
        brightness: 100,
        contrast: 100,
        saturate: 100,
        hueRotate: 0,
        sepia: 0,
        invert: 0
    });

    const fileInputRef = useRef<HTMLInputElement>(null);

    const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        const file = e.target.files?.[0];
        if (file) {
            const reader = new FileReader();
            reader.onloadend = () => {
                setAvatar(reader.result as string);
                setShowEffects(true); // Open effects panel automatically on upload
            };
            reader.readAsDataURL(file);
        }
    };

    const handleSave = () => {
        setIsSaving(true);
        // Simulate API call
        setTimeout(() => {
            setIsSaving(false);
            setIsSaved(true);
            setTimeout(() => setIsSaved(false), 3000);
        }, 1500);
    };

    const resetFilters = () => {
        setFilters({
            brightness: 100,
            contrast: 100,
            saturate: 100,
            hueRotate: 0,
            sepia: 0,
            invert: 0
        });
    };

    const filterStyle = {
        filter: `brightness(${filters.brightness}%) contrast(${filters.contrast}%) saturate(${filters.saturate}%) hue-rotate(${filters.hueRotate}deg) sepia(${filters.sepia}%) invert(${filters.invert}%)`
    };

    return (
        <div className="max-w-5xl mx-auto space-y-10 animate-in slide-in-from-bottom-10 duration-700 pb-20">
            <div className="game-card p-10 bg-gradient-to-br from-brand-primary/10 to-transparent relative overflow-hidden">
                {/* Decorative Pattern */}
                <div className="absolute top-0 right-0 w-64 h-64 bg-brand-primary/5 rounded-full blur-3xl -mr-20 -mt-20 pointer-events-none" />

                <h2 className="text-3xl font-black italic tracking-tighter mb-10 brand-font flex items-center gap-4">
                    <UserCircle className="w-8 h-8 text-brand-primary" /> CONFIGURACIÓN DE PERFIL
                </h2>

                <div className="flex flex-col xl:flex-row gap-12 items-start">
                    {/* Avatar Section */}
                    <div className="flex flex-col items-center gap-6 w-full xl:w-auto">
                        <div className="relative group cursor-pointer" onClick={() => fileInputRef.current?.click()}>
                            <div className="w-48 h-48 rounded-[2rem] bg-slate-950 border-[4px] border-white/10 flex items-center justify-center overflow-hidden shadow-2xl relative">
                                {avatar ? (
                                    <img src={avatar} alt="Avatar Preview" className="w-full h-full object-cover transition-transform group-hover:scale-105" style={filterStyle} />
                                ) : (
                                    <div className="w-full h-full bg-gradient-to-tr from-brand-primary/20 to-brand-secondary/20 flex flex-col items-center justify-center gap-3">
                                        <Camera className="w-12 h-12 text-white/30" />
                                        <span className="text-[10px] font-black uppercase text-white/20 tracking-widest">Sin Imagen</span>
                                    </div>
                                )}

                                <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center backdrop-blur-sm">
                                    <Camera className="w-10 h-10 text-white" />
                                </div>
                            </div>

                            <input
                                type="file"
                                ref={fileInputRef}
                                onChange={handleFileChange}
                                className="hidden"
                                accept="image/*"
                            />

                            <div className="absolute -bottom-3 -right-3 bg-brand-primary text-white p-3 rounded-2xl shadow-xl border border-white/20 animate-bounce">
                                <Wand2 className="w-4 h-4" />
                            </div>
                        </div>

                        <div className="flex flex-col items-center gap-2">
                            <p className="text-[10px] font-black text-brand-primary uppercase tracking-[0.2em] animate-pulse">¡Carga tu foto!</p>
                            <button
                                onClick={() => avatar && setShowEffects(!showEffects)}
                                className={`flex items-center gap-2 px-6 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${avatar ? 'bg-slate-800 text-white hover:bg-slate-700' : 'bg-slate-900/50 text-slate-700 cursor-not-allowed'}`}
                            >
                                <Wand2 className="w-3 h-3 text-brand-accent" /> Nano Banana Effects
                            </button>
                        </div>
                    </div>

                    {/* Basic Info Section */}
                    <div className="flex-1 space-y-8 w-full border-l-0 xl:border-l border-white/5 xl:pl-12">
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                            <div className="space-y-3">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Nickname Gaming</label>
                                <input
                                    type="text"
                                    value={name}
                                    onChange={(e) => setName(e.target.value)}
                                    placeholder="NinjaGamer_99"
                                    className="w-full game-input text-lg font-bold py-4 border-white/5 bg-slate-950/50 focus:bg-slate-950"
                                />
                            </div>
                            <div className="space-y-3 text-white/50">
                                <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Punto de Acceso</label>
                                <div className="game-input bg-slate-950/20 text-xs font-black py-4 border-dashed opacity-50 flex items-center gap-2">
                                    <div className="w-2 h-2 rounded-full bg-brand-accent shadow-[0_0_8px_cyan]" /> NODO_SUR_LATAM_01
                                </div>
                            </div>
                        </div>

                        <div className="space-y-3">
                            <label className="text-[10px] font-black text-slate-500 uppercase tracking-widest pl-1">Biografía del Agente</label>
                            <textarea
                                value={bio}
                                onChange={(e) => setBio(e.target.value)}
                                placeholder="Escribe algo sobre tu estilo de juego..."
                                className="w-full game-input h-32 resize-none py-4 border-white/5 bg-slate-950/50 focus:bg-slate-950 leading-relaxed"
                            />
                        </div>

                        <div className="flex flex-col sm:flex-row items-center gap-6 pt-4">
                            <button
                                onClick={handleSave}
                                disabled={isSaving}
                                className={`game-button w-full sm:w-auto min-w-[200px] flex items-center justify-center gap-3 py-4 shadow-[0_4px_0_0_#2d2d7a] ${isSaving ? 'opacity-70 scale-95' : ''}`}
                            >
                                {isSaving ? (
                                    <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                                ) : (
                                    <>
                                        {isSaved ? <CheckCircle className="w-5 h-5 text-green-400" /> : <Save className="w-5 h-5" />}
                                        {isSaved ? 'DATOS GUARDADOS' : 'GUARDAR CAMBIOS'}
                                    </>
                                )}
                            </button>
                            {isSaved && <span className="text-xs font-black text-brand-accent animate-pulse">Sincronización Exitosa ✓</span>}
                        </div>
                    </div>
                </div>

                {/* Nano Banana Effects Panel */}
                <div className={`mt-12 transition-all duration-500 border-t border-white/10 pt-10 ${showEffects && avatar ? 'max-h-[800px] opacity-100 scale-100' : 'max-h-0 opacity-0 scale-95 overflow-hidden'}`}>
                    <div className="flex items-center justify-between mb-8">
                        <div>
                            <h3 className="text-xl font-black italic brand-font flex items-center gap-3">
                                <Wand2 className="w-5 h-5 text-brand-accent" /> NANO BANANA EFFECTS
                            </h3>
                            <p className="text-xs text-slate-500 mt-1 uppercase font-bold tracking-widest">Aplica filtros dinámicos con tecnología de plátano nano-tecnológico</p>
                        </div>
                        <button
                            onClick={resetFilters}
                            className="text-[10px] font-black uppercase text-slate-500 hover:text-white transition-colors flex items-center gap-2 bg-slate-800/50 px-4 py-2 rounded-xl"
                        >
                            <Trash2 className="w-3 h-3" /> Resetear Filtros
                        </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
                        {/* Control 1: Brightness */}
                        <div className="space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                            <div className="flex justify-between items-center px-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Brillo</span>
                                <span className="text-xs font-black text-brand-primary">{filters.brightness}%</span>
                            </div>
                            <input
                                type="range" min="50" max="200" value={filters.brightness}
                                onChange={(e) => setFilters({ ...filters, brightness: parseInt(e.target.value) })}
                                className="w-full accent-brand-primary"
                            />
                        </div>
                        {/* Control 2: Contrast */}
                        <div className="space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                            <div className="flex justify-between items-center px-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Contraste</span>
                                <span className="text-xs font-black text-brand-primary">{filters.contrast}%</span>
                            </div>
                            <input
                                type="range" min="50" max="200" value={filters.contrast}
                                onChange={(e) => setFilters({ ...filters, contrast: parseInt(e.target.value) })}
                                className="w-full accent-brand-primary"
                            />
                        </div>
                        {/* Control 3: Saturation */}
                        <div className="space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                            <div className="flex justify-between items-center px-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Saturación</span>
                                <span className="text-xs font-black text-brand-primary">{filters.saturate}%</span>
                            </div>
                            <input
                                type="range" min="0" max="200" value={filters.saturate}
                                onChange={(e) => setFilters({ ...filters, saturate: parseInt(e.target.value) })}
                                className="w-full accent-brand-primary"
                            />
                        </div>
                        {/* Control 4: Hue Rotate */}
                        <div className="space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                            <div className="flex justify-between items-center px-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Tono (RGB Shift)</span>
                                <span className="text-xs font-black text-brand-primary">{filters.hueRotate}°</span>
                            </div>
                            <input
                                type="range" min="0" max="360" value={filters.hueRotate}
                                onChange={(e) => setFilters({ ...filters, hueRotate: parseInt(e.target.value) })}
                                className="w-full accent-brand-secondary"
                            />
                        </div>
                        {/* Control 5: Sepia */}
                        <div className="space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                            <div className="flex justify-between items-center px-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Sepia (Retro)</span>
                                <span className="text-xs font-black text-brand-primary">{filters.sepia}%</span>
                            </div>
                            <input
                                type="range" min="0" max="100" value={filters.sepia}
                                onChange={(e) => setFilters({ ...filters, sepia: parseInt(e.target.value) })}
                                className="w-full accent-brand-primary"
                            />
                        </div>
                        {/* Control 6: Invert */}
                        <div className="space-y-4 bg-black/20 p-6 rounded-2xl border border-white/5">
                            <div className="flex justify-between items-center px-1">
                                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Invertir (Glitch)</span>
                                <span className="text-xs font-black text-brand-primary">{filters.invert}%</span>
                            </div>
                            <input
                                type="range" min="0" max="100" value={filters.invert}
                                onChange={(e) => setFilters({ ...filters, invert: parseInt(e.target.value) })}
                                className="w-full accent-brand-secondary"
                            />
                        </div>
                    </div>
                </div>
            </div>

            {/* Account Status Widgets */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                <div className="game-card p-10 space-y-6 bg-slate-900 border-white/5">
                    <div className="flex items-center gap-3">
                        <Shield className="w-8 h-8 text-brand-accent" />
                        <h3 className="font-black italic text-2xl brand-font">ESTADO DE CUENTA</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center p-5 bg-black/40 rounded-2xl border border-white/5 group hover:border-brand-primary transition-all">
                            <div className="flex flex-col">
                                <span className="text-slate-400 text-xs font-bold">Steam Link</span>
                                <span className="text-white text-xs font-black">STEAM_ID: 76561198032...</span>
                            </div>
                            <span className="text-brand-accent font-black text-[10px] uppercase bg-brand-accent/10 px-3 py-1 rounded-full">Vinculado</span>
                        </div>
                        <div className="flex justify-between items-center p-5 bg-black/40 rounded-2xl border border-white/5 group hover:border-brand-secondary transition-all">
                            <div className="flex flex-col">
                                <span className="text-slate-400 text-xs font-bold">Protocolo Social</span>
                                <span className="text-white text-xs font-black">CHAT_AGENT_V2</span>
                            </div>
                            <span className="text-brand-secondary font-black text-[10px] uppercase bg-brand-secondary/10 px-3 py-1 rounded-full">Activo</span>
                        </div>
                    </div>
                </div>

                <div className="game-card p-10 space-y-6 border-brand-secondary/30 bg-brand-secondary/5 relative overflow-hidden group">
                    {/* Glow effect */}
                    <div className="absolute top-0 right-0 w-32 h-32 bg-brand-secondary/20 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />

                    <div className="flex items-center gap-3">
                        <Star className="w-8 h-8 text-brand-secondary" />
                        <h3 className="font-black italic text-2xl brand-font">RECOMPENSAS DE AGENTE</h3>
                    </div>

                    <div className="grid grid-cols-4 gap-4">
                        {[1, 2, 3].map(i => (
                            <div key={i} className="aspect-square rounded-2xl bg-slate-950 border-2 border-white/5 flex items-center justify-center italic font-black text-brand-secondary text-2xl shadow-inner group-hover:border-brand-secondary transition-colors">
                                {i}
                            </div>
                        ))}
                        <div className="aspect-square rounded-2xl border-4 border-dashed border-white/5 flex items-center justify-center group/add cursor-pointer hover:bg-white/5 transition-all">
                            <span className="text-slate-700 font-black text-2xl group-hover/add:text-brand-primary group-hover/add:scale-125 transition-all">+</span>
                        </div>
                    </div>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest text-center pt-2 italic">Progreso del Agente: 24% para el siguiente nivel</p>
                </div>
            </div>
        </div>
    );
}

// Subcomponent for convenience if needed later
function UserCircle({ className }: { className?: string }) {
    return (
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}><circle cx="12" cy="12" r="10" /><circle cx="12" cy="10" r="3" /><path d="M7 20.662V19a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v1.662" /></svg>
    )
}
