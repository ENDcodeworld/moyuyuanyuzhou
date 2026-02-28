import { useState, useEffect } from 'react';
import { Terminal, Cpu, Database, Activity } from 'lucide-react';

interface LoadingScreenProps {
  onComplete: () => void;
}

const loadingMessages = [
  'Initializing quantum core...',
  'Loading workflow modules...',
  'Connecting to data streams...',
  'Optimizing cache layer...',
  'Calibrating performance metrics...',
  'Almost there...',
  'Optimizing workflow...',
];

export function LoadingScreen({ onComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const [showCursor, setShowCursor] = useState(true);

  useEffect(() => {
    // Progress animation
    const progressInterval = setInterval(() => {
      setProgress(prev => {
        if (prev >= 98) {
          clearInterval(progressInterval);
          return 98;
        }
        return prev + Math.random() * 3;
      });
    }, 100);

    // Message rotation
    const messageInterval = setInterval(() => {
      setMessageIndex(prev => (prev + 1) % loadingMessages.length);
    }, 800);

    // Cursor blink
    const cursorInterval = setInterval(() => {
      setShowCursor(prev => !prev);
    }, 500);

    // Complete after delay
    const completeTimeout = setTimeout(() => {
      onComplete();
    }, 3000);

    return () => {
      clearInterval(progressInterval);
      clearInterval(messageInterval);
      clearInterval(cursorInterval);
      clearTimeout(completeTimeout);
    };
  }, [onComplete]);

  return (
    <div 
      className="fixed inset-0 z-[200] flex items-center justify-center"
      style={{ background: '#0d1117' }}
    >
      <div className="w-full max-w-md px-8">
        {/* Logo */}
        <div className="text-center mb-8">
          <div className="flex justify-center gap-4 mb-4">
            <Terminal size={32} style={{ color: '#58a6ff' }} />
            <Cpu size={32} style={{ color: '#238636' }} />
            <Database size={32} style={{ color: '#d29922' }} />
            <Activity size={32} style={{ color: '#a371f7' }} />
          </div>
          <h1 
            className="text-2xl font-bold mb-2"
            style={{ color: '#c9d1d9', fontFamily: 'monospace' }}
          >
            Project Quantum
          </h1>
          <p style={{ color: '#8b949e', fontSize: '14px' }}>
            Workflow Analyzer v2.4.1
          </p>
        </div>

        {/* Progress Bar */}
        <div className="mb-4">
          <div 
            className="h-2 rounded-full overflow-hidden"
            style={{ background: '#21262d' }}
          >
            <div 
              className="h-full transition-all duration-100 ease-out rounded-full"
              style={{ 
                width: `${Math.min(progress, 98)}%`,
                background: progress >= 98 
                  ? 'linear-gradient(90deg, #238636 0%, #d29922 100%)' 
                  : '#58a6ff'
              }}
            />
          </div>
          <div className="flex justify-between mt-2 text-xs" style={{ color: '#8b949e' }}>
            <span>{Math.floor(Math.min(progress, 98))}%</span>
            <span>{progress >= 98 ? 'Optimizing...' : 'Loading...'}</span>
          </div>
        </div>

        {/* Loading Message */}
        <div 
          className="text-center text-sm font-mono"
          style={{ color: '#58a6ff' }}
        >
          <span className="mr-2">$</span>
          {loadingMessages[messageIndex]}
          <span 
            className="inline-block w-2 h-4 ml-1 align-middle"
            style={{ 
              background: showCursor ? '#58a6ff' : 'transparent',
              transition: 'background 0.1s'
            }}
          />
        </div>

        {/* System Info */}
        <div 
          className="mt-8 pt-4 text-center text-xs"
          style={{ color: '#484f58', borderTop: '1px solid #21262d' }}
        >
          <p>System: Linux x86_64</p>
          <p>Node: v18.17.0 | TypeScript: v5.0.0</p>
        </div>
      </div>
    </div>
  );
}
