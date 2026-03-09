import React, { useEffect, useRef, useState } from 'react';
import { postJSON } from '../lib/api';
export function SlideChat(props: { open: boolean, onClose: ()=>void, mode: 'ubuntu'|'termux'|'both' }) {
  const [msgs, setMsgs] = useState<{role:'user'|'assistant', text:string}[]>([]);
  const [text, setText] = useState('');
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.scrollTo(0, ref.current.scrollHeight); }, [msgs]);
  async function send() {
    const t = text.trim();
    if (!t) return;
    setMsgs(m => [...m, { role:'user', text: t }]);
    setText('');
    try {
      await postJSON('/run', { prompt: t, mode: props.mode }, props.mode);
      setMsgs(m => [...m, { role:'assistant', text: `Echo from ${props.mode}: ${t}` }]);
    } catch (e:any) {
      setMsgs(m => [...m, { role:'assistant', text: `Local server not reachable. Wire /run on 127.0.0.1:3000/4000.` }]);
    }
  }
  return (
    <div className={`slidechat ${props.open ? 'open' : ''}`}>
      <div className="sc-head">
        <div>SoulMirror Chat</div>
        <button className="btn ghost" onClick={props.onClose}>×</button>
      </div>
      <div className="sc-body" ref={ref}><{msgs.map((m,i)=>(<div key={i} className={`msg ${m.role}`}>{m.text}</div>))}</div>
      <div className="sc-input">
        <input value={text} onChange={e=>setText(e.target.value)} placeholder='Say "llama chat" or type here…' onKeyDown={e=>e.key==='Enter'&&send()} />
        <button className="btn" onClick={send}>Send</button>
      </div>
    </div>
  );
}
