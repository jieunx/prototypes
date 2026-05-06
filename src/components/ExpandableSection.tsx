import { useState } from 'react';
import type { ReactNode } from 'react';

interface Props {
  title: string;
  defaultExpanded?: boolean;
  children: ReactNode;
  onDelete?: () => void;
  actions?: ReactNode;
}

export default function ExpandableSection({ title, defaultExpanded = true, children, onDelete, actions }: Props) {
  const [expanded, setExpanded] = useState(defaultExpanded);

  return (
    <div className={`bg-white border rounded-[4px] shadow-sm mb-4 overflow-hidden transition-all duration-200 ${expanded ? 'border-google-blue/30 shadow-[0_1px_3px_0_rgba(26,115,232,0.15)]' : 'border-google-border'}`}>
      <div 
        className="flex items-center justify-between px-6 py-4 cursor-pointer hover:bg-blue-50/30 transition-colors"
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex items-center gap-4">
          <div className={`text-gray-400 transform transition-transform duration-200 flex items-center justify-center w-6 h-6 rounded-full hover:bg-gray-100 ${expanded ? 'rotate-90 text-google-blue' : ''}`}>
            {/* SVG Chevron */}
            <svg width="10" height="12" viewBox="0 0 10 12" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M0 10.59L4.58 6L0 1.41L1.41 0L7.41 6L1.41 12L0 10.59Z" fill="currentColor"/>
            </svg>
          </div>
          <h3 className={`text-[15px] font-medium tracking-wide ${expanded ? 'text-google-blue' : 'text-google-text'}`}>{title}</h3>
        </div>
        <div className="flex items-center gap-3">
          {actions}
          {onDelete && (
            <button 
              onClick={(e) => { e.stopPropagation(); onDelete(); }}
              className="text-gray-400 hover:text-red-500 w-8 h-8 rounded-full flex items-center justify-center hover:bg-red-50 transition-colors"
              title="Remove item"
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M14 1.41L12.59 0L7 5.59L1.41 0L0 1.41L5.59 7L0 12.59L1.41 14L7 8.41L12.59 14L14 12.59L8.41 7L14 1.41Z" fill="currentColor"/>
              </svg>
            </button>
          )}
        </div>
      </div>
      
      {expanded && (
        <div className="px-14 pb-10 pt-4 flex flex-col gap-8 border-t border-gray-100 bg-white">
          {children}
        </div>
      )}
    </div>
  );
}
