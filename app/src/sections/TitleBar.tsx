import { Minus, Square, X, Volume2, VolumeX } from 'lucide-react';

interface TitleBarProps {
  isMuted: boolean;
  onToggleMute: () => void;
}

export function TitleBar({ isMuted, onToggleMute }: TitleBarProps) {
  return (
    <div 
      className="h-[38px] flex items-center justify-between px-3 select-none"
      style={{ 
        background: '#161b22',
        borderBottom: '1px solid #30363d'
      }}
    >
      {/* Window Controls */}
      <div className="flex items-center gap-2">
        <div className="flex gap-1.5">
          <div 
            className="w-3 h-3 rounded-full cursor-pointer hover:opacity-80 transition-opacity"
            style={{ background: '#ff5f56' }}
          />
          <div 
            className="w-3 h-3 rounded-full cursor-pointer hover:opacity-80 transition-opacity"
            style={{ background: '#ffbd2e' }}
          />
          <div 
            className="w-3 h-3 rounded-full cursor-pointer hover:opacity-80 transition-opacity"
            style={{ background: '#27c93f' }}
          />
        </div>
      </div>

      {/* Title */}
      <div 
        className="absolute left-1/2 transform -translate-x-1/2 text-sm font-semibold"
        style={{ color: '#c9d1d9' }}
      >
        Project Quantum Workflow Analyzer
      </div>

      {/* Right Controls */}
      <div className="flex items-center gap-2">
        {/* Sound Toggle */}
        <button
          onClick={onToggleMute}
          className="p-1.5 rounded hover:bg-white/10 transition-colors sound-toggle"
          style={{ color: '#8b949e' }}
          title={isMuted ? 'Unmute' : 'Mute'}
        >
          {isMuted ? <VolumeX size={16} /> : <Volume2 size={16} />}
        </button>

        {/* Window Buttons */}
        <div className="flex items-center" style={{ color: '#8b949e' }}>
          <button className="p-1.5 hover:bg-white/10 transition-colors">
            <Minus size={16} />
          </button>
          <button className="p-1.5 hover:bg-white/10 transition-colors">
            <Square size={14} />
          </button>
          <button className="p-1.5 hover:bg-red-500/80 transition-colors">
            <X size={16} />
          </button>
        </div>
      </div>
    </div>
  );
}
