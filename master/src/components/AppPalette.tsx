import React from 'react';

export function AppPalette({ open, onClose }: { open: boolean, onClose: () => void }) {
  // Placeholder for the radial menu of sigil-etched icons.
  const icons = ['Music', 'Merch', 'AI', 'System', 'Avatar', 'Settings'];
  
  if (!open) return null;

  return (
    <div className="app-palette-overlay" onClick={onClose}>
      <div className="app-palette-apparition">
        {icons.map((icon, i) => (
          <div key={icon} className="sigil-icon" style={{ transform: `rotate(${i * 60}deg) translateY(-120px) rotate(-${i * 60}deg)` }}>
            {icon[0]}
          </div>
        ))}
      </div>
    </div>
  );
}
