import React, { useState, useEffect, useRef } from 'react';

interface RadioPlayerProps {
  onToggleSchedule: () => void;
}

export const RadioPlayer: React.FC<RadioPlayerProps> = ({ onToggleSchedule }) => {
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.7);
  const [trackTitle, setTrackTitle] = useState("RÁDIO BOROS");
  const [trackArtist, setTrackArtist] = useState("Transmissão Ao Vivo");
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Dummy stream URL for demo purposes. In production, replace with real Icecast/Shoutcast URL.
  // Using a reliable copyright-free lo-fi stream for the example.
  const STREAM_URL = "https://stream.zeno.fm/0r0xa854318uv"; 

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  // Simulating metadata fetching
  useEffect(() => {
    if (isPlaying) {
      // In a real application, you would fetch metadata from an API here
      // setTrackTitle("Current Track");
      // setTrackArtist("Current Artist");
    } else {
      setTrackTitle("RÁDIO BOROS");
      setTrackArtist("Transmissão Ao Vivo");
    }
  }, [isPlaying]);

  const togglePlay = () => {
    if (!audioRef.current) return;

    if (isPlaying) {
      audioRef.current.pause();
    } else {
      audioRef.current.play().catch(e => console.error("Playback failed", e));
    }
    setIsPlaying(!isPlaying);
  };

  return (
    <div className="fixed bottom-0 left-0 w-full bg-boros-dark/95 backdrop-blur-xl border-t border-boros-teal/30 z-[100] px-4 py-3 shadow-[0_-10px_40px_rgba(0,0,0,0.5)]">
      <div className="container mx-auto flex items-center justify-between gap-2 md:gap-4">
        
        {/* Track Info - Flex 1 to take available space, shrinkable */}
        <div className="flex items-center gap-3 md:gap-4 flex-1 min-w-0 overflow-hidden">
          <div className={`w-10 h-10 md:w-12 md:h-12 rounded bg-gradient-to-br from-boros-teal to-blue-900 flex items-center justify-center overflow-hidden shrink-0 ${isPlaying ? 'animate-pulse' : ''}`}>
            <i className="fas fa-music text-white/50 text-xs md:text-base"></i>
          </div>
          <div className="flex-1 min-w-0 flex flex-col justify-center">
            <h3 className="text-boros-teal font-display font-bold text-xs md:text-sm tracking-wider truncate w-full" title={trackTitle}>{trackTitle}</h3>
            <p className="text-[10px] md:text-xs text-gray-400 truncate w-full" title={trackArtist}>{trackArtist}</p>
          </div>
        </div>

        {/* Controls - Fixed width / Don't shrink */}
        <div className="flex items-center justify-center gap-3 md:gap-6 shrink-0">
          <button className="text-gray-400 hover:text-white transition-colors hidden md:block" title="Anterior">
            <i className="fas fa-backward-step"></i>
          </button>
          
          <button 
            onClick={togglePlay}
            className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-white text-boros-dark flex items-center justify-center hover:scale-110 transition-transform hover:shadow-[0_0_15px_rgba(255,255,255,0.5)] shrink-0"
          >
            <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} text-sm md:text-lg`}></i>
          </button>

          <button className="text-gray-400 hover:text-white transition-colors hidden md:block" title="Próximo">
            <i className="fas fa-forward-step"></i>
          </button>

          {/* Schedule Button */}
          <button 
            onClick={onToggleSchedule}
            className="md:ml-4 text-gray-400 hover:text-boros-orange transition-colors relative group" 
            title="Grade de Programação"
          >
             <i className="fas fa-calendar-days text-lg md:text-xl"></i>
             <span className="absolute -top-1 -right-1 w-1.5 h-1.5 md:w-2 md:h-2 bg-boros-orange rounded-full animate-ping"></span>
          </button>
        </div>

        {/* Volume & Visualizer */}
        <div className="flex items-center justify-end gap-2 md:gap-4 flex-1 min-w-0">
          {/* CSS Visualizer */}
          {isPlaying && (
            <div className="hidden lg:flex items-end gap-1 h-6">
              {[...Array(5)].map((_, i) => (
                <div 
                  key={i} 
                  className="w-1 bg-boros-orange animate-equalizer"
                  style={{ animationDelay: `${i * 0.1}s` }}
                ></div>
              ))}
            </div>
          )}
          
          <div className="flex items-center gap-2 group shrink-0">
            <i className="fas fa-volume-up text-gray-400 text-xs hidden sm:block"></i>
            <input 
              type="range" 
              min="0" 
              max="1" 
              step="0.01" 
              value={volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
              className="w-16 md:w-20 h-1 bg-gray-700 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:w-3 [&::-webkit-slider-thumb]:h-3 [&::-webkit-slider-thumb]:bg-white [&::-webkit-slider-thumb]:rounded-full transition-all"
            />
          </div>
        </div>
      </div>

      <audio ref={audioRef} src={STREAM_URL} crossOrigin="anonymous" />
    </div>
  );
};
