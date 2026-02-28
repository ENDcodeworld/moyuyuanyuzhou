import { AlertTriangle, Eye, Keyboard } from 'lucide-react';

interface BossWarningProps {
  isVisible: boolean;
}

export function BossWarning({ isVisible }: BossWarningProps) {
  if (!isVisible) return null;

  return (
    <div 
      className="fixed bottom-16 left-1/2 -translate-x-1/2 z-50 tooltip-fade-in"
      style={{ maxWidth: '400px' }}
    >
      <div 
        className="px-4 py-3 rounded-lg shadow-2xl"
        style={{ 
          background: '#161b22',
          border: '2px solid #d29922',
          boxShadow: '0 0 20px rgba(210, 153, 34, 0.3)'
        }}
      >
        <div className="flex items-start gap-3">
          <div 
            className="p-2 rounded-full flex-shrink-0"
            style={{ background: 'rgba(210, 153, 34, 0.2)' }}
          >
            <Eye size={20} style={{ color: '#d29922' }} />
          </div>
          
          <div>
            <div className="flex items-center gap-2 mb-1">
              <AlertTriangle size={14} style={{ color: '#d29922' }} />
              <span className="font-semibold text-sm" style={{ color: '#d29922' }}>
                检测到老板靠近
              </span>
            </div>
            
            <p className="text-xs" style={{ color: '#c9d1d9' }}>
              已自动隐藏游戏界面
            </p>
            
            <div 
              className="mt-2 flex items-center gap-2 text-xs px-2 py-1 rounded"
              style={{ background: 'rgba(88, 166, 255, 0.1)' }}
            >
              <Keyboard size={12} style={{ color: '#58a6ff' }} />
              <span style={{ color: '#8b949e' }}>
                按 <kbd className="px-1 py-0.5 rounded bg-white/10 mx-1" style={{ color: '#58a6ff' }}>Ctrl+Shift+Z</kbd> 恢复游戏
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Arrow */}
      <div 
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-4 h-4 rotate-45"
        style={{ 
          background: '#161b22',
          borderRight: '2px solid #d29922',
          borderBottom: '2px solid #d29922'
        }}
      />
    </div>
  );
}
