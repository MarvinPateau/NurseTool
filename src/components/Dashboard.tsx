import React, { useState } from 'react';
import { Calculator, Flame, Activity, ArrowLeft } from 'lucide-react';
import DoseCalc from './tools/DoseCalc';
import BurnCalc from './tools/BurnCalc';
import BioNorms from './tools/BioNorms';

export default function Dashboard() {
  const [activeTool, setActiveTool] = useState<string | null>(null);

  if (activeTool === 'dose') return <ToolWrapper title="Calcul de Dose" onBack={() => setActiveTool(null)}><DoseCalc /></ToolWrapper>;
  if (activeTool === 'burn') return <ToolWrapper title="Surface Brûlée" onBack={() => setActiveTool(null)}><BurnCalc /></ToolWrapper>;
  if (activeTool === 'bio') return <ToolWrapper title="Normes Biologie" onBack={() => setActiveTool(null)}><BioNorms /></ToolWrapper>;

  return (
    <div className="space-y-4">
      <h2 className="text-lg font-display font-medium text-zinc-400 mb-6">Outils Rapides</h2>
      
      <div className="grid grid-cols-2 gap-4">
        <ToolCard 
          icon={<Calculator size={32} className="text-blue-500" />}
          title="Calcul Dose"
          subtitle="ml/h & Gouttes"
          onClick={() => setActiveTool('dose')}
          color="blue"
        />
        <ToolCard 
          icon={<Flame size={32} className="text-orange-500" />}
          title="Brûlures"
          subtitle="Règle Wallace"
          onClick={() => setActiveTool('burn')}
          color="orange"
        />
        <ToolCard 
          icon={<Activity size={32} className="text-green-500" />}
          title="Biologie"
          subtitle="Normes usuelles"
          onClick={() => setActiveTool('bio')}
          className="col-span-2"
          color="green"
        />
      </div>
    </div>
  );
}

function ToolCard({ icon, title, subtitle, onClick, className = '', color }: { icon: React.ReactNode, title: string, subtitle: string, onClick: () => void, className?: string, color: string }) {
  return (
    <button 
      onClick={onClick}
      className={`relative overflow-hidden bg-zinc-900 border border-white/5 p-6 rounded-3xl text-left active:scale-[0.98] transition-all group ${className}`}
    >
      <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
        {icon}
      </div>
      <div className={`inline-flex p-3 rounded-2xl bg-${color}-500/10 text-${color}-400 mb-4`}>
        {icon}
      </div>
      <h3 className="text-xl font-display font-bold text-white mb-1 tracking-tight">{title}</h3>
      <p className="text-sm text-zinc-400">{subtitle}</p>
    </button>
  );
}

function ToolWrapper({ title, onBack, children }: { title: string, onBack: () => void, children: React.ReactNode }) {
  return (
    <div className="animate-in slide-in-from-right-4 fade-in duration-200">
      <button 
        onClick={onBack}
        className="flex items-center text-blue-500 mb-6 font-medium active:opacity-70"
      >
        <ArrowLeft size={20} className="mr-2" />
        Retour
      </button>
      <h2 className="text-3xl font-display font-bold text-white mb-6 tracking-tight">{title}</h2>
      {children}
    </div>
  );
}
