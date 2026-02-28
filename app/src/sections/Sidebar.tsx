import { useState } from 'react';
import { ChevronRight, ChevronDown, Folder, FileCode, FileJson, FileText, Settings } from 'lucide-react';
import type { FileNode } from '@/types';

const fileTree: FileNode[] = [
  {
    name: 'project-quantum',
    type: 'folder',
    isOpen: true,
    children: [
      {
        name: 'src',
        type: 'folder',
        isOpen: true,
        children: [
          { name: 'workflow-analyzer.ts', type: 'file' },
          { name: 'data-processor.ts', type: 'file' },
          { name: 'performance-monitor.ts', type: 'file' },
        ],
      },
      {
        name: 'assets',
        type: 'folder',
        isOpen: false,
        children: [
          { name: 'charts.svg', type: 'file' },
          { name: 'metrics.json', type: 'file' },
        ],
      },
      { name: 'config.yml', type: 'file' },
      { name: 'README.md', type: 'file' },
    ],
  },
];

function FileTreeItem({ node, depth = 0 }: { node: FileNode; depth?: number }) {
  const [isOpen, setIsOpen] = useState(node.isOpen ?? false);

  const getFileIcon = (name: string) => {
    if (name.endsWith('.ts')) return <FileCode size={16} style={{ color: '#58a6ff' }} />;
    if (name.endsWith('.json')) return <FileJson size={16} style={{ color: '#d29922' }} />;
    if (name.endsWith('.yml')) return <Settings size={16} style={{ color: '#da3633' }} />;
    if (name.endsWith('.md')) return <FileText size={16} style={{ color: '#8b949e' }} />;
    return <FileCode size={16} style={{ color: '#8b949e' }} />;
  };

  const handleClick = () => {
    if (node.type === 'folder') {
      setIsOpen(!isOpen);
    }
  };

  return (
    <div>
      <div
        className="flex items-center gap-1.5 py-1 px-2 cursor-pointer hover:bg-white/5 transition-colors rounded text-sm"
        style={{ 
          paddingLeft: `${depth * 12 + 8}px`,
          color: '#c9d1d9'
        }}
        onClick={handleClick}
      >
        {node.type === 'folder' && (
          <span className="text-xs" style={{ color: '#8b949e' }}>
            {isOpen ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
          </span>
        )}
        {node.type === 'folder' ? (
          <Folder size={16} style={{ color: '#d29922' }} />
        ) : (
          getFileIcon(node.name)
        )}
        <span className="truncate">{node.name}</span>
      </div>
      
      {node.type === 'folder' && isOpen && node.children && (
        <div>
          {node.children.map((child, index) => (
            <FileTreeItem key={`${child.name}-${index}`} node={child} depth={depth + 1} />
          ))}
        </div>
      )}
    </div>
  );
}

export function Sidebar() {
  return (
    <div 
      className="w-[240px] flex-shrink-0 overflow-y-auto"
      style={{ 
        background: '#161b22',
        borderRight: '1px solid #30363d'
      }}
    >
      {/* Explorer Header */}
      <div 
        className="px-4 py-2 text-xs font-semibold uppercase tracking-wide"
        style={{ color: '#8b949e' }}
      >
        Explorer
      </div>
      
      {/* File Tree */}
      <div className="py-2">
        {fileTree.map((node, index) => (
          <FileTreeItem key={`${node.name}-${index}`} node={node} />
        ))}
      </div>
    </div>
  );
}
