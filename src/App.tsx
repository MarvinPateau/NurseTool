/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState } from 'react';
import { Analytics } from '@vercel/analytics/react';
import { SpeedInsights } from '@vercel/speed-insights/react';
import { Home, Droplets, Settings as SettingsIcon, StickyNote, Calendar } from 'lucide-react';
import Dashboard from './components/Dashboard';
import Perfusions from './components/Perfusions';
import Settings from './components/Settings';
import Notes from './components/Notes';
import Planning from './components/Planning';

export default function App() {
  const [activeTab, setActiveTab] = useState('home');
  const [homeKey, setHomeKey] = useState(0);

  const handleHomeClick = () => {
    if (activeTab === 'home') {
      setHomeKey(prev => prev + 1);
    } else {
      setActiveTab('home');
    }
  };

  return (
    <div className="flex flex-col h-screen bg-black text-zinc-50 font-sans overflow-hidden">
      <Analytics />
      <SpeedInsights />
      {/* Header */}
      <header className="pt-safe pb-2 px-6 bg-black flex-shrink-0 z-10 pt-12 flex items-center justify-between">
        <h1 className="text-3xl font-display font-bold text-white tracking-tighter">
          Dose<span className="text-blue-500">Safe</span>
        </h1>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto pb-32 px-4 pt-4 flex flex-col">
        {activeTab === 'home' && <Dashboard key={homeKey} />}
        {activeTab === 'planning' && <Planning />}
        {activeTab === 'perfusions' && <Perfusions />}
        {activeTab === 'notes' && <Notes />}
        {activeTab === 'settings' && <Settings />}
      </main>

      {/* Floating Bottom Navigation */}
      <div className="fixed bottom-0 left-0 right-0 pb-safe z-50 pointer-events-none">
        <div className="px-4 pb-6 pt-8 bg-gradient-to-t from-black via-black/80 to-transparent">
          <nav className="pointer-events-auto bg-zinc-900/90 backdrop-blur-xl border border-white/10 rounded-full px-2 py-2 flex justify-between items-center shadow-2xl shadow-blue-500/10">
            <NavItem 
              icon={<Home size={22} />} 
              label="Accueil" 
              isActive={activeTab === 'home'} 
              onClick={handleHomeClick} 
            />
            <NavItem 
              icon={<Calendar size={22} />} 
              label="Planning" 
              isActive={activeTab === 'planning'} 
              onClick={() => setActiveTab('planning')} 
            />
            <NavItem 
              icon={<Droplets size={22} />} 
              label="Perfs" 
              isActive={activeTab === 'perfusions'} 
              onClick={() => setActiveTab('perfusions')} 
            />
            <NavItem 
              icon={<StickyNote size={22} />} 
              label="Notes" 
              isActive={activeTab === 'notes'} 
              onClick={() => setActiveTab('notes')} 
            />
            <NavItem 
              icon={<SettingsIcon size={22} />} 
              label="Réglages" 
              isActive={activeTab === 'settings'} 
              onClick={() => setActiveTab('settings')} 
            />
          </nav>
        </div>
      </div>
    </div>
  );
}

function NavItem({ icon, label, isActive, onClick }: { icon: React.ReactNode, label: string, isActive: boolean, onClick: () => void }) {
  return (
    <button 
      onClick={onClick}
      className={`relative flex flex-col items-center justify-center w-16 h-14 rounded-full transition-all duration-300 ${isActive ? 'text-white' : 'text-zinc-500 hover:text-zinc-300'}`}
    >
      {isActive && <div className="absolute inset-0 bg-white/10 rounded-full" />}
      <div className={`relative z-10 transition-transform duration-300 ${isActive ? '-translate-y-1' : ''}`}>
        {icon}
      </div>
      {isActive && <span className="absolute bottom-1.5 text-[9px] font-medium tracking-wide z-10">{label}</span>}
    </button>
  );
}
