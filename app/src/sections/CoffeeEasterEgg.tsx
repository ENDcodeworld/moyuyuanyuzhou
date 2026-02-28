import { Coffee } from 'lucide-react';
import type { CoffeeCup, Particle } from '@/types';

interface CoffeeEasterEggProps {
  isActive: boolean;
  cups: CoffeeCup[];
  particles: Particle[];
  onCupClick: (cupId: number, x: number, y: number) => void;
  onDeactivate: () => void;
}

export function CoffeeEasterEgg({ 
  isActive, 
  cups, 
  particles, 
  onCupClick, 
  onDeactivate 
}: CoffeeEasterEggProps) {
  if (!isActive) return null;

  return (
    <div 
      className="fixed inset-0 z-[100] coffee-mode overflow-hidden"
      onClick={(e) => {
        // Click outside cups to deactivate
        if (e.target === e.currentTarget) {
          onDeactivate();
        }
      }}
    >
      {/* Title */}
      <div className="absolute top-8 left-1/2 -translate-x-1/2 text-center">
        <h1 
          className="text-4xl font-bold mb-2"
          style={{ 
            color: '#d4a574',
            textShadow: '2px 2px 4px rgba(0,0,0,0.5)',
            fontFamily: 'monospace'
          }}
        >
          ☕ 咖啡时间 ☕
        </h1>
        <p style={{ color: '#a08060' }}>
          点击咖啡杯获取灵感
        </p>
      </div>

      {/* Coffee Cups */}
      {cups.map((cup, index) => (
        <button
          key={cup.id}
          onClick={(e) => {
            e.stopPropagation();
            const rect = (e.target as HTMLElement).getBoundingClientRect();
            onCupClick(cup.id, rect.left + rect.width / 2, rect.top);
          }}
          className="absolute float-animation cursor-pointer transition-transform hover:scale-110"
          style={{
            left: `${cup.x}%`,
            top: `${cup.y}%`,
            transform: `rotate(${cup.rotation}deg) scale(${cup.scale})`,
            animationDelay: `${index * 0.2}s`,
          }}
        >
          <Coffee 
            size={48} 
            style={{ 
              color: '#d4a574',
              filter: 'drop-shadow(2px 4px 6px rgba(0,0,0,0.3))'
            }} 
          />
        </button>
      ))}

      {/* Particles */}
      {particles.map((particle) => (
        <div
          key={particle.id}
          className="absolute pointer-events-none particle font-bold text-lg"
          style={{
            left: particle.x,
            top: particle.y,
            color: particle.color,
            textShadow: '0 0 10px currentColor',
          }}
        >
          {particle.text}
        </div>
      ))}

      {/* Exit Button */}
      <button
        onClick={onDeactivate}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 px-6 py-3 rounded-lg font-semibold transition-all hover:scale-105"
        style={{ 
          background: 'rgba(212, 165, 116, 0.2)',
          color: '#d4a574',
          border: '2px solid #d4a574'
        }}
      >
        按 ESC 或点击此处返回工作
      </button>

      {/* Coffee Stain Decorations */}
      <div 
        className="absolute -bottom-20 -right-20 w-64 h-64 rounded-full opacity-10 pointer-events-none"
        style={{ 
          background: 'radial-gradient(circle, #d4a574 0%, transparent 70%)',
        }}
      />
      <div 
        className="absolute -top-10 -left-10 w-48 h-48 rounded-full opacity-10 pointer-events-none"
        style={{ 
          background: 'radial-gradient(circle, #d4a574 0%, transparent 70%)',
        }}
      />
    </div>
  );
}
