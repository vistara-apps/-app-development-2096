import React from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Music, Users, Radio, Search } from 'lucide-react';

interface AppShellProps {
  children: React.ReactNode;
  activeView: 'feed' | 'artist' | 'social';
  onViewChange: (view: 'feed' | 'artist' | 'social') => void;
}

export function AppShell({ children, activeView, onViewChange }: AppShellProps) {
  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="glass border-b border-white/20 px-4 sm:px-6 py-4">
        <div className="max-w-screen-xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 sm:w-10 sm:h-10 rounded-xl bg-gradient-to-r from-purple-500 to-pink-500 flex items-center justify-center">
              <Music className="w-4 h-4 sm:w-5 sm:h-5 text-white" />
            </div>
            <div>
              <h1 className="text-lg sm:text-xl font-bold text-white">SoundSync</h1>
              <p className="text-xs sm:text-sm text-white/70 hidden sm:block">Discover & Support Artists</p>
            </div>
          </div>
          
          <div className="flex items-center gap-2 sm:gap-4">
            <div className="hidden sm:flex items-center gap-2 glass rounded-lg px-3 py-2">
              <Search className="w-4 h-4 text-white/70" />
              <input 
                placeholder="Search artists..."
                className="bg-transparent text-white placeholder-white/50 text-sm border-none outline-none w-32 lg:w-48"
              />
            </div>
            <ConnectButton />
          </div>
        </div>
      </header>

      {/* Navigation */}
      <nav className="glass border-b border-white/20 px-4 sm:px-6 py-2">
        <div className="max-w-screen-xl mx-auto flex items-center justify-center sm:justify-start gap-1 sm:gap-4">
          <button
            onClick={() => onViewChange('feed')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeView === 'feed' 
                ? 'bg-white/20 text-white' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Radio className="w-4 h-4" />
            <span className="hidden sm:inline">Discover</span>
          </button>
          <button
            onClick={() => onViewChange('social')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeView === 'social' 
                ? 'bg-white/20 text-white' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Users className="w-4 h-4" />
            <span className="hidden sm:inline">Social</span>
          </button>
          <button
            onClick={() => onViewChange('artist')}
            className={`flex items-center gap-2 px-3 sm:px-4 py-2 rounded-lg text-sm font-medium transition-all ${
              activeView === 'artist' 
                ? 'bg-white/20 text-white' 
                : 'text-white/70 hover:text-white hover:bg-white/10'
            }`}
          >
            <Music className="w-4 h-4" />
            <span className="hidden sm:inline">Artists</span>
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="px-4 sm:px-6 py-6">
        <div className="max-w-screen-xl mx-auto">
          {children}
        </div>
      </main>
    </div>
  );
}