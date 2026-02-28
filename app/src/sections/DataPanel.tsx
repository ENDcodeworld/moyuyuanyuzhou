import { useState, useEffect } from 'react';

// Bar Chart Component
function BarChart() {
  const [bars, setBars] = useState([
    { label: 'API', value: 65, color: '#238636' },
    { label: 'DB', value: 45, color: '#58a6ff' },
    { label: 'Cache', value: 80, color: '#238636' },
    { label: 'Auth', value: 30, color: '#d29922' },
    { label: 'Queue', value: 55, color: '#58a6ff' },
  ]);

  useEffect(() => {
    const interval = setInterval(() => {
      setBars(prev => prev.map(bar => ({
        ...bar,
        value: Math.max(20, Math.min(95, bar.value + (Math.random() - 0.5) * 20)),
        color: bar.value > 70 ? '#da3633' : bar.value > 50 ? '#d29922' : '#238636',
      })));
    }, 2000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="p-3">
      <div className="text-xs font-semibold mb-2" style={{ color: '#8b949e' }}>
        API Response Times (ms)
      </div>
      <div className="flex items-end gap-2 h-24">
        {bars.map((bar, i) => (
          <div key={i} className="flex-1 flex flex-col items-center gap-1">
            <div 
              className="w-full rounded-t chart-bar transition-all duration-500"
              style={{ 
                height: `${bar.value}%`,
                background: bar.color,
              }}
            />
            <span className="text-[10px]" style={{ color: '#8b949e' }}>{bar.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

// Line Chart Component
function LineChart() {
  const points = [30, 45, 35, 55, 48, 62, 58, 70, 65, 75];
  const maxVal = Math.max(...points);
  const minVal = Math.min(...points);
  
  const pathD = points.map((p, i) => {
    const x = (i / (points.length - 1)) * 100;
    const y = 100 - ((p - minVal) / (maxVal - minVal)) * 80 - 10;
    return `${i === 0 ? 'M' : 'L'} ${x} ${y}`;
  }).join(' ');

  return (
    <div className="p-3">
      <div className="text-xs font-semibold mb-2" style={{ color: '#8b949e' }}>
        Throughput (req/s)
      </div>
      <svg viewBox="0 0 100 100" className="w-full h-24">
        {/* Grid */}
        {[0, 25, 50, 75, 100].map(y => (
          <line 
            key={y} 
            x1="0" y1={y} x2="100" y2={y} 
            stroke="#30363d" 
            strokeWidth="0.5"
            strokeDasharray="2,2"
          />
        ))}
        
        {/* Line */}
        <path 
          d={pathD} 
          fill="none" 
          stroke="#58a6ff" 
          strokeWidth="2"
          className="line-chart-path"
        />
        
        {/* Area under line */}
        <path 
          d={`${pathD} L 100 100 L 0 100 Z`} 
          fill="url(#gradient)" 
          opacity="0.3"
        />
        
        <defs>
          <linearGradient id="gradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#58a6ff" />
            <stop offset="100%" stopColor="transparent" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
}

// Pie Chart Component
function PieChart() {
  const segments = [
    { label: 'CPU', value: 35, color: '#58a6ff' },
    { label: 'Memory', value: 25, color: '#238636' },
    { label: 'Network', value: 20, color: '#d29922' },
    { label: 'Disk', value: 20, color: '#a371f7' },
  ];

  let currentAngle = 0;

  return (
    <div className="p-3">
      <div className="text-xs font-semibold mb-2" style={{ color: '#8b949e' }}>
        Resource Allocation
      </div>
      <div className="flex items-center gap-4">
        <svg viewBox="0 0 100 100" className="w-20 h-20">
          {segments.map((seg, i) => {
            const angle = (seg.value / 100) * 360;
            const startAngle = currentAngle;
            currentAngle += angle;
            const endAngle = currentAngle;
            
            const x1 = 50 + 40 * Math.cos((startAngle * Math.PI) / 180);
            const y1 = 50 + 40 * Math.sin((startAngle * Math.PI) / 180);
            const x2 = 50 + 40 * Math.cos((endAngle * Math.PI) / 180);
            const y2 = 50 + 40 * Math.sin((endAngle * Math.PI) / 180);
            
            const largeArc = angle > 180 ? 1 : 0;
            
            return (
              <path
                key={i}
                d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                fill={seg.color}
                stroke="#0d1117"
                strokeWidth="2"
              />
            );
          })}
        </svg>
        
        {/* Legend */}
        <div className="flex flex-col gap-1">
          {segments.map((seg, i) => (
            <div key={i} className="flex items-center gap-1.5 text-[10px]">
              <div 
                className="w-2 h-2 rounded-sm" 
                style={{ background: seg.color }}
              />
              <span style={{ color: '#8b949e' }}>{seg.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function DataPanel() {
  return (
    <div 
      className="w-[280px] flex-shrink-0 overflow-y-auto"
      style={{ 
        background: '#161b22',
        borderLeft: '1px solid #30363d'
      }}
    >
      {/* Panel Header */}
      <div 
        className="px-3 py-2 text-xs font-semibold uppercase tracking-wide"
        style={{ color: '#8b949e', borderBottom: '1px solid #30363d' }}
      >
        Metrics Dashboard
      </div>

      {/* Charts */}
      <div style={{ borderBottom: '1px solid #30363d' }}>
        <BarChart />
      </div>
      
      <div style={{ borderBottom: '1px solid #30363d' }}>
        <LineChart />
      </div>
      
      <div>
        <PieChart />
      </div>

      {/* Status Summary */}
      <div 
        className="p-3 mt-2"
        style={{ borderTop: '1px solid #30363d' }}
      >
        <div className="text-xs font-semibold mb-2" style={{ color: '#8b949e' }}>
          System Status
        </div>
        <div className="space-y-1.5 text-xs">
          <div className="flex justify-between">
            <span style={{ color: '#8b949e' }}>Status:</span>
            <span style={{ color: '#238636' }}>● Operational</span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: '#8b949e' }}>Uptime:</span>
            <span style={{ color: '#c9d1d9' }}>99.98%</span>
          </div>
          <div className="flex justify-between">
            <span style={{ color: '#8b949e' }}>Latency:</span>
            <span style={{ color: '#c9d1d9' }}>24ms</span>
          </div>
        </div>
      </div>
    </div>
  );
}
