import { useState, useEffect } from 'react';

const codeLines = [
  { lineNumber: 1, content: '// Workflow Analysis Engine v2.4.1', isComment: true },
  { lineNumber: 2, content: "import { QuantumProcessor } from '@quantum/core';", isImport: true },
  { lineNumber: 3, content: '' },
  { lineNumber: 4, content: 'class WorkflowAnalyzer {', isKeyword: true },
  { lineNumber: 5, content: '  private metrics: PerformanceMetrics;', isProperty: true },
  { lineNumber: 6, content: '' },
  { lineNumber: 7, content: '  async analyzeWorkflow(data: WorkflowData): Promise<AnalysisResult> {', isMethod: true },
  { lineNumber: 8, content: "    console.log('Initializing quantum analysis...');", isLog: true },
  { lineNumber: 9, content: '' },
  { lineNumber: 10, content: '    const processor = new QuantumProcessor({', isCode: true },
  { lineNumber: 11, content: "      optimization: 'maximum',", isCode: true },
  { lineNumber: 12, content: '      cacheEnabled: true', isCode: true },
  { lineNumber: 13, content: '    });', isCode: true },
  { lineNumber: 14, content: '' },
  { lineNumber: 15, content: '    // Processing 1,247 workflow nodes...', isComment: true },
  { lineNumber: 16, content: '    const result = await processor.process(data);', isCode: true },
  { lineNumber: 17, content: '' },
  { lineNumber: 18, content: '    return {', isCode: true },
  { lineNumber: 19, content: '      efficiency: 98.7,', isCode: true },
  { lineNumber: 20, content: '      bottlenecks: [],', isCode: true },
  { lineNumber: 21, content: "      recommendations: ['Optimize cache layer']", isCode: true },
  { lineNumber: 22, content: '    };', isCode: true },
  { lineNumber: 23, content: '  }', isCode: true },
  { lineNumber: 24, content: '}', isKeyword: true },
];

export function CodeEditor() {
  const [activeLine, setActiveLine] = useState<number | null>(null);
  const [showSaving, setShowSaving] = useState(false);

  // Randomly highlight lines
  useEffect(() => {
    const interval = setInterval(() => {
      const randomLine = Math.floor(Math.random() * codeLines.length);
      setActiveLine(randomLine);
      
      setTimeout(() => setActiveLine(null), 500);
    }, 3000);

    return () => clearInterval(interval);
  }, []);

  // Show "Saving..." occasionally
  useEffect(() => {
    const interval = setInterval(() => {
      setShowSaving(true);
      setTimeout(() => setShowSaving(false), 1500);
    }, 8000);

    return () => clearInterval(interval);
  }, []);

  const getLineColor = (line: typeof codeLines[0]) => {
    if (line.isComment) return '#8b949e';
    if (line.isImport) return '#ff7b72';
    if (line.isKeyword) return '#ff7b72';
    if (line.isProperty) return '#79c0ff';
    if (line.isMethod) return '#d2a8ff';
    if (line.isLog) return '#a5d6ff';
    return '#c9d1d9';
  };

  return (
    <div className="flex-1 flex flex-col relative" style={{ background: '#0d1117' }}>
      {/* Tab Bar */}
      <div className="flex items-center" style={{ background: '#161b22' }}>
        <div 
          className="px-4 py-2 text-sm flex items-center gap-2"
          style={{ 
            background: '#0d1117',
            color: '#c9d1d9',
            borderTop: '1px solid #58a6ff'
          }}
        >
          <span style={{ color: '#58a6ff' }}>TS</span>
          workflow-analyzer.ts
          <span className="ml-2 hover:bg-white/10 rounded px-1 cursor-pointer">×</span>
        </div>
        <div 
          className="px-4 py-2 text-sm flex items-center gap-2 opacity-60"
          style={{ color: '#8b949e' }}
        >
          <span style={{ color: '#d29922' }}>JSON</span>
          metrics.json
        </div>
      </div>

      {/* Code Content */}
      <div className="flex-1 overflow-auto p-4 font-mono text-[13px] leading-relaxed">
        {codeLines.map((line, index) => (
          <div
            key={line.lineNumber}
            className="flex code-line relative"
            style={{
              backgroundColor: activeLine === index ? 'rgba(88, 166, 255, 0.1)' : 'transparent',
            }}
          >
            {/* Line Number */}
            <span 
              className="select-none text-right pr-4 w-12 flex-shrink-0"
              style={{ color: '#484f58' }}
            >
              {line.lineNumber}
            </span>
            
            {/* Code Content */}
            <span style={{ color: getLineColor(line) }}>
              {line.content}
            </span>

            {/* Cursor on active line */}
            {activeLine === index && (
              <span 
                className="inline-block w-2 h-5 ml-0.5 cursor-blink"
                style={{ background: '#58a6ff' }}
              />
            )}
          </div>
        ))}
      </div>

      {/* Saving Indicator */}
      {showSaving && (
        <div 
          className="absolute bottom-4 right-4 px-3 py-1.5 rounded text-xs flex items-center gap-2"
          style={{ 
            background: '#161b22',
            color: '#8b949e',
            border: '1px solid #30363d'
          }}
        >
          <div className="w-3 h-3 border-2 border-t-transparent rounded-full animate-spin" style={{ borderColor: '#58a6ff', borderTopColor: 'transparent' }} />
          Saving...
        </div>
      )}
    </div>
  );
}
