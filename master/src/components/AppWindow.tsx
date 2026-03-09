import React from 'react';
import { motion } from 'framer-motion';

export function AppWindow({ title, children, onClose }) {
  return (
    <motion.div
      className="app-window"
      drag
      dragConstraints={{ left: 0, right: window.innerWidth - 350, top: 0, bottom: window.innerHeight - 250 }}
      dragMomentum={false}
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.8 }}
    >
      <div className="window-header">
        <div className="title">{title}</div>
        <button className="close-btn" onClick={onClose}>×</button>
      </div>
      <div className="window-content">
        {children}
      </div>
    </motion.div>
  );
}
