import React, { useState } from "react";
import { Users, Zap, ShieldCheck, User, Loader2, XCircle } from "lucide-react";
import { Modal } from "./Modal";

const potentialMatches = [
    { name: "ApexMaster", hours: 4200, game: "Apex Legends", match: "99%", level: "Pro" },
    { name: "Nova_Striker", hours: 2800, game: "CS2", match: "94%", level: "Veteran" },
    { name: "Ghost_Player", hours: 1500, game: "Valorant", match: "89%", level: "Elite" },
];

export const PlayerMatches = React.memo(function PlayerMatches() {
    const [selectedPlayer, setSelectedPlayer] = useState<any>(null);
    const [status, setStatus] = useState<"idle" | "requesting" | "sent">("idle");

    const handleRequest = (player: any) => {
        setSelectedPlayer(player);
        setStatus("requesting");
        setTimeout(() => setStatus("sent"), 2000);
    };

    const cancelRequest = () => {
        setStatus("idle");
        setSelectedPlayer(null);
    };

    return (
        <div className="p-8 rounded-3xl game-card glow-cyan bg-slate-900">
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                <div>
                    <h3 className="text-2xl font-black italic tracking-tighter flex items-center gap-3 brand-font">
                        MATCHMAKING <span className="text-brand-accent">PRO</span>
                    </h3>
                    <p className="text-slate-500 text-[10px] font-black uppercase tracking-widest pl-1 mt-1">Candidatos sugeridos por tu nivel de habilidad</p>
                </div>
                <div className="flex items-center gap-3 px-5 py-2.5 bg-brand-accent/10 text-brand-accent text-[10px] font-black rounded-2xl border border-brand-accent/20 uppercase tracking-widest">
                    <Zap className="w-4 h-4 fill-brand-accent" /> ALTA PRECISIÓN
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {potentialMatches.map((player, i) => (
                    <div key={i} className="p-8 game-card bg-slate-950/40 rounded-[2rem] group relative hover:bg-slate-950 transition-all border-white/5">
                        <div className="w-20 h-20 rounded-[1.5rem] bg-slate-900 mb-6 flex items-center justify-center border-2 border-white/5 group-hover:border-brand-accent transition-all shadow-inner">
                            <User className="w-10 h-10 text-slate-700 group-hover:text-brand-accent transition-colors" />
                        </div>

                        <div className="space-y-1 mb-8">
                            <p className="font-black text-xl tracking-tight brand-font group-hover:text-brand-accent transition-colors italic">{player.name}</p>
                            <p className="text-[10px] text-slate-500 font-black uppercase tracking-[0.2em]">{player.game}</p>
                        </div>

                        <div className="flex items-center justify-between mb-8">
                            <div className="text-[10px] font-black px-4 py-2 bg-slate-900 rounded-xl text-slate-400 border border-white/10">
                                {player.hours} HRS
                            </div>
                            <div className="text-sm font-black text-brand-accent drop-shadow-[0_0_8px_rgba(34,211,238,0.4)]">
                                {player.match} MATCH
                            </div>
                        </div>

                        <button
                            onClick={() => handleRequest(player)}
                            className="w-full game-button py-4 text-xs font-black"
                        >
                            Solicitar Dúo
                        </button>
                    </div>
                ))}
            </div>

            {/* Matchmaking Modal */}
            <Modal
                isOpen={!!selectedPlayer}
                onClose={cancelRequest}
                title="ESTADO DE SOLICITUD"
            >
                <div className="flex flex-col items-center text-center space-y-8 py-4">
                    <div className="w-24 h-24 rounded-full bg-slate-800 flex items-center justify-center border-4 border-white/10 shadow-2xl relative">
                        {status === "requesting" ? (
                            <Loader2 className="w-12 h-12 text-brand-primary animate-spin" />
                        ) : (
                            <ShieldCheck className="w-12 h-12 text-green-500 drop-shadow-[0_0_15px_rgba(34,197,94,0.5)]" />
                        )}
                    </div>

                    <div className="space-y-3">
                        <h4 className="text-2xl font-black brand-font italic tracking-tighter">
                            {status === "requesting" ? 'SINCRONIZANDO AGENTE...' : 'SOLICITUD ENVIADA'}
                        </h4>
                        <p className="text-slate-400 text-sm max-w-sm leading-relaxed italic">
                            {status === "requesting"
                                ? `Matchy está contactando al agente de ${selectedPlayer?.name}...`
                                : `Tu solicitud de Dúo ha sido procesada. Recibirás un aviso en tu Inbox si es aceptada.`}
                        </p>
                    </div>

                    <button
                        onClick={cancelRequest}
                        className="game-button !bg-slate-800 !border-white/10 hover:!bg-red-500/20 hover:!text-red-400 flex items-center gap-3 mt-6"
                    >
                        <XCircle className="w-4 h-4" /> CANCELAR SOLICITUD
                    </button>
                </div>
            </Modal>
        </div>
    );
});
