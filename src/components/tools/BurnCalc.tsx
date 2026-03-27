import { useState } from 'react';
import { RotateCcw, Info } from 'lucide-react';

const BURN_REGIONS = [
  {
    title: "Tête & Cou",
    parts: [
      { id: 'head', label: 'Tête', front: 3.5, back: 3.5 },
      { id: 'neck', label: 'Cou', front: 1, back: 1 },
    ]
  },
  {
    title: "Tronc",
    parts: [
      { id: 'trunk', label: 'Tronc', front: 13, back: 13 },
      { id: 'buttock_r', label: 'Fesse Droite', front: 0, back: 2.5 },
      { id: 'buttock_l', label: 'Fesse Gauche', front: 0, back: 2.5 },
      { id: 'genitals', label: 'Génitaux', front: 1, back: 0 },
    ]
  },
  {
    title: "Membre Supérieur Droit",
    parts: [
      { id: 'arm_r', label: 'Bras (Haut)', front: 2, back: 2 },
      { id: 'forearm_r', label: 'Avant-bras', front: 1.5, back: 1.5 },
      { id: 'hand_r', label: 'Main', front: 1.25, back: 1.25 },
    ]
  },
  {
    title: "Membre Supérieur Gauche",
    parts: [
      { id: 'arm_l', label: 'Bras (Haut)', front: 2, back: 2 },
      { id: 'forearm_l', label: 'Avant-bras', front: 1.5, back: 1.5 },
      { id: 'hand_l', label: 'Main', front: 1.25, back: 1.25 },
    ]
  },
  {
    title: "Membre Inférieur Droit",
    parts: [
      { id: 'thigh_r', label: 'Cuisse', front: 4.75, back: 4.75 },
      { id: 'leg_r', label: 'Jambe (Bas)', front: 3.5, back: 3.5 },
      { id: 'foot_r', label: 'Pied', front: 1.75, back: 1.75 },
    ]
  },
  {
    title: "Membre Inférieur Gauche",
    parts: [
      { id: 'thigh_l', label: 'Cuisse', front: 4.75, back: 4.75 },
      { id: 'leg_l', label: 'Jambe (Bas)', front: 3.5, back: 3.5 },
      { id: 'foot_l', label: 'Pied', front: 1.75, back: 1.75 },
    ]
  }
];

export default function BurnCalc() {
  const [selected, setSelected] = useState<Record<string, boolean>>({});

  const togglePart = (id: string, side: 'front' | 'back') => {
    const key = `${id}_${side}`;
    setSelected(prev => ({ ...prev, [key]: !prev[key] }));
  };

  const total = BURN_REGIONS.reduce((sum, region) => {
    return sum + region.parts.reduce((partSum, part) => {
      let s = 0;
      if (part.front > 0 && selected[`${part.id}_front`]) s += part.front;
      if (part.back > 0 && selected[`${part.id}_back`]) s += part.back;
      return partSum + s;
    }, 0);
  }, 0);

  return (
    <div className="space-y-6 pb-10">
      
      {/* Sticky Total Header */}
      <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-xl pt-2 pb-4 border-b border-white/5 -mx-4 px-4 mb-6">
        <div className="bg-orange-500/10 rounded-3xl p-6 border border-orange-500/20 shadow-[0_0_30px_rgba(249,115,22,0.1)] flex justify-between items-center">
          <div>
            <h3 className="text-orange-400 text-xs font-bold uppercase tracking-widest mb-1">Surface Totale (SCB)</h3>
            <div className="text-6xl font-display font-bold text-white tracking-tighter">
              {total.toFixed(2).replace('.00', '')}<span className="text-2xl font-medium text-orange-400 ml-1">%</span>
            </div>
          </div>
          <button 
            onClick={() => setSelected({})}
            className="h-14 w-14 bg-orange-500/20 hover:bg-orange-500/30 text-orange-400 rounded-full flex items-center justify-center active:scale-95 transition-all"
            aria-label="Réinitialiser"
          >
            <RotateCcw size={24} />
          </button>
        </div>
      </div>

      <div className="bg-blue-500/10 border border-blue-500/20 rounded-2xl p-4 flex items-start space-x-3 mb-6">
        <Info className="text-blue-400 shrink-0 mt-0.5" size={20} />
        <p className="text-sm text-blue-200/80 leading-relaxed">
          Basé sur la table de <strong>Lund et Browder (Adulte)</strong>. <br/>
          <em>Astuce : La paume du patient (doigts inclus) représente ~1% de sa surface corporelle pour les petites brûlures éparses.</em>
        </p>
      </div>

      <div className="space-y-8">
        {BURN_REGIONS.map((region, idx) => (
          <div key={idx} className="space-y-4">
            <h4 className="text-sm font-display font-bold text-zinc-400 uppercase tracking-widest border-b border-white/5 pb-2">
              {region.title}
            </h4>
            <div className="space-y-2">
              {region.parts.map(part => (
                <div key={part.id} className="grid grid-cols-3 gap-2 items-center bg-zinc-900/50 p-2 rounded-2xl border border-white/5">
                  <div className="text-sm font-medium text-zinc-200 pl-3">
                    {part.label}
                  </div>
                  
                  {/* Front Button */}
                  {part.front > 0 ? (
                    <button
                      onClick={() => togglePart(part.id, 'front')}
                      className={`py-3 px-2 rounded-xl text-xs font-bold transition-all border ${
                        selected[`${part.id}_front`]
                          ? 'bg-orange-500 text-white border-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.3)]'
                          : 'bg-zinc-900 border-white/5 text-zinc-400 active:bg-zinc-800'
                      }`}
                    >
                      Face ({part.front}%)
                    </button>
                  ) : <div />}

                  {/* Back Button */}
                  {part.back > 0 ? (
                    <button
                      onClick={() => togglePart(part.id, 'back')}
                      className={`py-3 px-2 rounded-xl text-xs font-bold transition-all border ${
                        selected[`${part.id}_back`]
                          ? 'bg-orange-500 text-white border-orange-400 shadow-[0_0_15px_rgba(249,115,22,0.3)]'
                          : 'bg-zinc-900 border-white/5 text-zinc-400 active:bg-zinc-800'
                      }`}
                    >
                      Dos ({part.back}%)
                    </button>
                  ) : <div />}
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
      
    </div>
  );
}
