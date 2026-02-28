import { GitBranch, AlertCircle, Check, Cpu, Zap } from 'lucide-react';

interface StatusBarProps {
  onProgressHover: (isHovering: boolean) => void;
}

export function StatusBar({ onProgressHover }: StatusBarProps) {
  return (
    <div 
      className="h-[28px] flex items-center justify-between px-3 text-xs"
      style={{ 
        background: '#161b22',
        borderTop: '1px solid #30363d',
        color: '#8b949e'
      }}
    >
      {/* Left Section */}
      <div className="flex items-center gap-4">
        {/* Git Branch */}
        <div className="flex items-center gap-1.5 hover:bg-white/5 px-2 py-0.5 rounded cursor-pointer transition-colors">
          <GitBranch size={14} />
          <span>main*</span>
        </div>

        {/* Error/Warning Count */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-1" style={{ color: '#8b949e' }}>
            <AlertCircle size={14} />
            <span>0</span>
          </div>
          <div className="flex items-center gap-1" style={{ color: '#8b949e' }}>
            <Check size={14} style={{ color: '#238636' }} />
            <span>0</span>
          </div>
        </div>
      </div>

      {/* Center - Progress Bar */}
      <div 
        className="flex items-center gap-2 cursor-help"
        onMouseEnter={() => onProgressHover(true)}
        onMouseLeave={() => onProgressHover(false)}
      >
        <span>Analysis Progress:</span>
        <div 
          className="w-32 h-2 rounded-full overflow-hidden"
          style={{ background: '#21262d' }}
        >
          <div 
            className="h-full progress-stuck rounded-full"
            style={{ width: '98%' }}
          />
        </div>
        <span style={{ color: '#d29922' }}>98%</span>
      </div>

      {/* Right Section */}
      <div className="flex items-center gap-4">
        {/* Resource Usage */}
        <div className="flex items-center gap-2">
          <Cpu size={14} />
          <span className="pulse-warning font-semibold">CPU: 99%</span>
        </div>
        
        <div className="flex items-center gap-2">
          <Zap size={14} />
          <span style={{ color: '#c9d1d9' }}>Memory: 8.2GB</span>
        </div>

        {/* Encoding */}
        <span>UTF-8</span>
        
        {/* Line Ending */}
        <span>LF</span>
        
        {/* Language */}
        <span>TypeScript</span>
      </div>
    </div>
  );
}
