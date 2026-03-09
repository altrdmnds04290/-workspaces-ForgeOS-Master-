import { MessageSquare, Mic } from 'lucide-react';

export function LeftPanel() {
  return (
    <div className="flex flex-col h-full w-1/4 max-w-sm bg-forge-panel border-r border-forge-border">
      <header className="p-4 border-b border-forge-border flex items-center justify-between">
        <h2 className="text-lg font-bold text-phoenix-glow">LLM Chat</h2>
        <MessageSquare className="text-text-secondary" />
      </header>
      <div className="flex-1 p-4 overflow-y-auto">
        {/* Chat history will go here */}
        <p className="text-sm text-text-secondary">Chat interface pending...</p>
      </div>
      <footer className="p-4 border-t border-forge-border">
        <div className="relative">
          <input 
            type="text" 
            placeholder="Prompt (Ctrl+L)..." 
            className="w-full bg-forge-bg border border-forge-border rounded-md p-2 pl-4 pr-10 focus:outline-none focus:ring-1 focus:ring-phoenix-ember"
          />
          <button className="absolute right-2 top-1/2 -translate-y-1/2 text-text-secondary hover:text-phoenix-glow">
            <Mic size={20} />
          </button>
        </div>
      </footer>
    </div>
  );
}
