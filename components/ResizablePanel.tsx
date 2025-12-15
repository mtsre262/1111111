
import React, { useState, useRef, useCallback, useEffect } from 'react';

interface ResizablePanelProps {
  children: React.ReactNode;
  direction: 'top' | 'right';
  initialSize: number;
  minSize: number;
  maxSize: number;
  className?: string;
}

export const ResizablePanel: React.FC<ResizablePanelProps> = ({ children, direction, initialSize, minSize, maxSize, className }) => {
  const [size, setSize] = useState(initialSize);
  const isResizing = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);

  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    e.preventDefault();
    isResizing.current = true;
    document.body.style.cursor = direction === 'top' ? 'ns-resize' : 'ew-resize';
    document.body.style.userSelect = 'none';
  };

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isResizing.current || !panelRef.current) return;

    let newSize;
    if (direction === 'top') {
      const rect = panelRef.current.getBoundingClientRect();
      newSize = rect.bottom - e.clientY;
    } else { // 'right'
      const rect = panelRef.current.getBoundingClientRect();
      newSize = e.clientX - rect.left;
    }

    if (newSize >= minSize && newSize <= maxSize) {
      setSize(newSize);
    }
  }, [direction, minSize, maxSize]);

  const handleMouseUp = useCallback(() => {
    isResizing.current = false;
    document.body.style.cursor = 'default';
    document.body.style.userSelect = 'auto';
  }, []);
  
  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [handleMouseMove, handleMouseUp]);
  
  const panelStyle = direction === 'top' ? { height: `${size}px` } : { width: `${size}px` };
  const handlePosition = direction === 'top' 
    ? { top: 0, left: '50%', transform: 'translateX(-50%)', cursor: 'ns-resize', width: '100%', height: '8px' }
    : { right: 0, top: '50%', transform: 'translateY(-50%)', cursor: 'ew-resize', width: '8px', height: '100%' };

  return (
    <div ref={panelRef} style={panelStyle} className={`relative shrink-0 ${className}`}>
      <div 
        onMouseDown={handleMouseDown} 
        className="absolute z-30"
        style={handlePosition}
      >
        <div className={`w-full h-full flex items-center justify-center`}>
            <div className={`${direction === 'top' ? 'w-12 h-1.5' : 'h-12 w-1.5'} bg-gray-600/50 hover:bg-violet-500 rounded-full transition-colors`}></div>
        </div>
      </div>
      {children}
    </div>
  );
};
