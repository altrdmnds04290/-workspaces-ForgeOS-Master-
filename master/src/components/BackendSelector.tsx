import React from 'react';
export function BackendSelector(props: { mode: 'ubuntu'|'termux'|'both', setMode: (m: 'ubuntu'|'termux'|'both') => void, status: { ubuntu: 'up'|'down', termux: 'up'|'down' } }) {
  return (
    <div className="backend">
      <span className={`dot ${props.status.ubuntu}`}></span> U
      <span className={`dot ${props.status.termux}`} style={{marginLeft:8}}></span> T
      <select value={props.mode} onChange={(e)=>props.setMode(e.target.value as any)}>
        <option value="ubuntu">Ubuntu</option>
        <option value="termux">Termux</option>
        <option value="both">Both</option>
      </select>
    </div>
  );
}
