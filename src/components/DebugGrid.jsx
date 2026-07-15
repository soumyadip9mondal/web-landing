import React from 'react';

const DebugGrid = () => {
  // Generate lines every 5vw from 0 to 100
  const lines = Array.from({ length: 21 }, (_, i) => i * 5);

  return (
    <div style={{
      position: 'absolute',
      top: 0, left: 0,
      width: '100vw',
      height: '100vw',
      pointerEvents: 'none',
      zIndex: 9999,
      overflow: 'hidden'
    }}>
      {/* Vertical lines (left: Xvw) */}
      {lines.map(x => (
        <div key={`v-${x}`} style={{
          position: 'absolute',
          left: `${x}vw`,
          top: 0,
          bottom: 0,
          borderLeft: '1px solid rgba(255, 100, 100, 0.4)',
        }}>
          <span style={{
            position: 'absolute',
            top: '2vw',
            left: '2px',
            color: 'rgba(255, 100, 100, 0.9)',
            fontSize: '11px',
            fontFamily: 'monospace',
            fontWeight: 'bold',
            background: 'rgba(0,0,0,0.5)',
            padding: '2px'
          }}>x:{x}vw</span>
        </div>
      ))}

      {/* Horizontal lines (top: Yvw) */}
      {lines.map(y => (
        <div key={`h-${y}`} style={{
          position: 'absolute',
          top: `${y}vw`,
          left: 0,
          right: 0,
          borderTop: '1px solid rgba(100, 255, 100, 0.4)',
        }}>
          <span style={{
            position: 'absolute',
            left: '2vw',
            top: '2px',
            color: 'rgba(100, 255, 100, 0.9)',
            fontSize: '11px',
            fontFamily: 'monospace',
            fontWeight: 'bold',
            background: 'rgba(0,0,0,0.5)',
            padding: '2px'
          }}>y:{y}vw</span>
        </div>
      ))}
    </div>
  );
};

export default DebugGrid;
