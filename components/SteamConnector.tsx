"use client";
import { useState } from "react";
import { Link2, Info, CheckCircle2, Steam } from "lucide-react";

export function SteamConnector() {
    const [steamId, setSteamId] = useState("");
    const [isConnected, setIsConnected] = useState(false);
    const [loading, setLoading] = useState(false);

    const handleConnect = async () => {
        if (!steamId) return;
        setLoading(true);
        setTimeout(() => {
            setIsConnected(true);
            setLoading(false);
        }, 1500);
    };

    return (
        <div className="p-8 rounded-3xl glass-card glow-blue relative overflow-hidden group">
            <div className="absolute top-0 right-0 w-32 h-32 bg-blue-500/10 rounded-full -mr-16 -mt-16 blur-3xl group-hover:bg-blue-500/20 transition-all duration-500" />

            <div className="flex items-center gap-5 mb-8">
                <div className="p-4 bg-slate-950 rounded-2xl border border-white/5 shadow-inner">
                    <Link2 className="w-8 h-8 text-blue-400" />
                </div>
                <div>
                    <h3 className="text-2xl font-bold tracking-tight italic">NEXO STEAM</h3>
                    <p className="text-xs text-slate-500 font-medium uppercase tracking-widest mt-1">Sincronización de Perfil Publico</p>
                </div>
            </div>

            {!isConnected ? (
                <div className="space-y-5 relative">
                    <div className="relative group">
                        <input
                            type="text"
                            value={steamId}
                            onChange={(e) => setSteamId(e.target.value)}
                            placeholder="Ej: 765611980315..."
                            className="w-full bg-slate-950/80 border border-slate-800 rounded-2xl px-6 py-4 text-sm focus:outline-none focus:ring-2 focus:ring-blue-500/40 transition-all placeholder:text-slate-600 font-medium"
                        />
                    </div>
                    <button
                        onClick={handleConnect}
                        disabled={loading}
                        className={`w-full py-4 rounded-2xl font-black text-sm tracking-widest uppercase transition-all shadow-xl active:scale-[0.98] border border-white/10 ${loading
                                ? 'bg-slate-800 text-slate-500 cursor-not-allowed'
                                : 'bg-gradient-to-r from-blue-700 to-indigo-700 hover:from-blue-600 hover:to-indigo-600 text-white shadow-blue-900/40'
                            }`}
                    >
                        {loading ? "Sincronizando..." : "Vincular Cuenta Pro"}
                    </button>
                    <div className="flex items-start gap-2 p-3 bg-blue-500/5 rounded-xl border border-blue-500/10">
                        <Info className="w-4 h-4 text-blue-400 mt-0.5" />
                        <p className="text-[10px] text-slate-400 leading-relaxed">
                            Respetamos tu privacidad. Solo importamos horas de juego y biblioteca pública para optimizar tu matchmaking.
                        </p>
                    </div>
                </div>
            ) : (
                <div className="bg-green-500/10 border border-green-500/20 p-6 rounded-2xl flex items-center gap-4 animate-in fade-in slide-in-from-bottom-2 duration-500">
                    <div className="w-14 h-14 rounded-2xl bg-green-500/20 flex items-center justify-center border border-green-500/30">
                        <CheckCircle2 className="w-8 h-8 text-green-400" />
                    </div>
                    <div>
                        <p className="text-lg font-bold text-green-400 italic">CONEXIÓN EXITOSA</p>
                        <p className="text-sm text-slate-400">Tu biblioteca de 243 juegos ha sido vinculada.</p>
                    </div>
                </div>
            )}
        </div>
    );
}
