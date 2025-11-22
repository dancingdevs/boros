import React from 'react';

interface ScheduleOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

const SCHEDULE_DATA = [
  { time: "06:00", title: "Alvorada Digital", host: "Bot-X", genre: "Ambient / Glitch" },
  { time: "09:00", title: "Frequência Matinal", host: "DJ Sarah V", genre: "Lo-Fi Beats" },
  { time: "12:00", title: "Conexão Boros", host: "Radio Team", genre: "Indie / Alternative" },
  { time: "14:00", title: "Vision Lab Sounds", host: "Guest Curator", genre: "Experimental" },
  { time: "18:00", title: "Hora do Rush Cibernético", host: "CyberPunk Duo", genre: "Synthwave" },
  { time: "20:00", title: "Ouroboros Sessions", host: "Residente", genre: "Deep Techno" },
  { time: "22:00", title: "Madrugada Neon", host: "AI System", genre: "Darkwave / Industrial" },
];

export const ScheduleOverlay: React.FC<ScheduleOverlayProps> = ({ isOpen, onClose }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-[200] flex justify-end backdrop-blur-sm bg-black/50">
      {/* Backdrop click to close */}
      <div className="absolute inset-0" onClick={onClose}></div>

      {/* Sidebar Panel */}
      <div className="relative w-full max-w-md h-full bg-boros-dark border-l border-boros-orange/20 shadow-[-20px_0_50px_rgba(0,0,0,0.8)] flex flex-col animate-float overflow-hidden">
        
        {/* Header */}
        <div className="p-6 border-b border-white/10 flex justify-between items-center bg-gradient-to-r from-boros-dark to-[#1a1a24]">
          <div>
            <h2 className="text-2xl font-display font-bold text-white">GRADE</h2>
            <p className="text-boros-orange text-xs uppercase tracking-[0.2em] font-bold">Programação Diária</p>
          </div>
          <button 
            onClick={onClose}
            className="w-10 h-10 rounded-full bg-white/5 hover:bg-white/20 flex items-center justify-center transition-colors"
          >
            <i className="fas fa-times text-white"></i>
          </button>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
          
          {/* Current Live Indicator (Mock Logic) */}
          <div className="mb-8 p-4 rounded-xl bg-gradient-to-r from-boros-orange/20 to-transparent border border-boros-orange/30 relative overflow-hidden">
             <div className="absolute top-0 left-0 w-1 h-full bg-boros-orange"></div>
             <div className="flex justify-between items-start mb-2">
                <span className="text-boros-orange font-bold text-xs uppercase tracking-wider animate-pulse">● Ao Vivo Agora</span>
                <span className="text-white/50 text-xs">12:00 - 14:00</span>
             </div>
             <h3 className="text-xl font-bold text-white mb-1">Conexão Boros</h3>
             <p className="text-sm text-gray-400">Radio Team • <span className="text-white/70">Indie / Alternative</span></p>
          </div>

          <h3 className="text-white/50 text-sm font-bold uppercase tracking-wider mb-4">Próximos Shows</h3>

          <div className="space-y-3">
            {SCHEDULE_DATA.slice(3).map((show, index) => (
              <div key={index} className="group flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5">
                <div className="text-gray-500 font-display font-bold text-sm w-12">{show.time}</div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-sm group-hover:text-boros-teal transition-colors">{show.title}</h4>
                  <p className="text-xs text-gray-500">{show.host}</p>
                </div>
                <div className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400 border border-white/5">
                  {show.genre}
                </div>
              </div>
            ))}
             {SCHEDULE_DATA.slice(0, 3).map((show, index) => (
              <div key={`next-${index}`} className="group flex items-center gap-4 p-3 rounded-lg hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 opacity-50">
                <div className="text-gray-500 font-display font-bold text-sm w-12">{show.time}</div>
                <div className="flex-1">
                  <h4 className="text-white font-bold text-sm group-hover:text-boros-teal transition-colors">{show.title}</h4>
                  <p className="text-xs text-gray-500">{show.host}</p>
                </div>
                <div className="text-xs px-2 py-1 rounded bg-white/5 text-gray-400 border border-white/5">
                  {show.genre}
                </div>
              </div>
            ))}
          </div>

        </div>

        {/* Footer Banner */}
        <div className="p-6 border-t border-white/10 bg-white/5">
            <p className="text-xs text-gray-400 text-center leading-relaxed">
                Os horários estão sujeitos a interferências eletromagnéticas e mudanças dimensionais sem aviso prévio.
            </p>
        </div>
      </div>
    </div>
  );
};