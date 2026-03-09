import { FileText, ImageIcon, Music, Video, Cog } from 'lucide-react';

export function RightPanel() {
  // Simple tabs for the tool panel
  const tabs = [
    { name: 'Image', icon: ImageIcon },
    { name: 'Music', icon: Music },
    { name: 'Video', icon: Video },
    { name: 'Files', icon: FileText },
    { name: 'Settings', icon: Cog },
  ];

  return (
    <div className="flex flex-col h-full w-1/4 max-w-sm bg-forge-panel border-l border-forge-border">
      <header className="p-4 border-b border-forge-border flex items-center justify-between">
        <h2 className="text-lg font-bold text-phoenix-glow">Tools</h2>
      </header>
      <nav className="flex p-2 bg-forge-bg border-b border-forge-border">
        {tabs.map(tab => (
          <button key={tab.name} className="flex-1 p-2 text-sm text-center text-text-secondary hover:text-white hover:bg-forge-border rounded-md flex items-center justify-center gap-2">
            <tab.icon size={16} />
            {tab.name}
          </button>
        ))}
      </nav>
      <div className="flex-1 p-4 overflow-y-auto">
        <p className="text-sm text-text-secondary">Tool panel content pending...</p>
      </div>
    </div>
  );
}
