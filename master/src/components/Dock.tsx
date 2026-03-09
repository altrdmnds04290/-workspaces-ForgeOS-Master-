import React from 'react';
import { motion } from 'framer-motion';

const icons = [
  { id: 'TERMINAL', label: '📟', name: 'Terminal' },
  { id: 'MUSIC', label: '🎵', name: 'Music' },
  { id: 'VIDEO', label: '🎬', name: 'Video' },
];

export function Dock({ onIconClick }) {
  return (
    <div className="dock-container">
      <motion.div className="dock">
        {icons.map(icon => (
          <motion.div
            key={icon.id}
            className="dock-icon"
            onClick={() => onIconClick(icon.id)}
            whileHover={{ scale: 1.2, y: -10 }}
            transition={{ type: 'spring', stiffness: 300 }}
          >
            <span role="img" aria-label={icon.name}>{icon.label}</span>
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}
