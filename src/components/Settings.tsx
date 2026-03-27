import { useState } from 'react';
import { AlertTriangle, Trash2, Info, Check, X } from 'lucide-react';

export default function Settings() {
  const [confirmClear, setConfirmClear] = useState(false);

  const handleClearData = () => {
    window.localStorage.removeItem('dosesafe_perfusions');
    window.localStorage.removeItem('dosesafe_scratchpad');
    window.localStorage.removeItem('dosesafe_chat_notes');
    window.localStorage.removeItem('dosesafe_planning');
    window.location.reload();
  };

  return (
    <div className="space-y-6 pb-10">
      <h2 className="text-2xl font-bold text-slate-100 mb-6">Réglages</h2>
      
      <div className="bg-slate-800 rounded-2xl border border-slate-700 overflow-hidden">
        <div className="p-4 border-b border-slate-700 flex items-start space-x-3">
          <Info className="text-sky-500 shrink-0 mt-0.5" size={20} />
          <div>
            <h3 className="font-medium text-slate-200">À propos de DoseSafe</h3>
            <p className="text-sm text-slate-400 mt-1 leading-relaxed">
              Application conçue pour une utilisation rapide en milieu hospitalier. 
              Toutes les données sont stockées localement sur votre appareil.
            </p>
          </div>
        </div>
        
        {!confirmClear ? (
          <button 
            onClick={() => setConfirmClear(true)}
            className="w-full p-4 flex items-center justify-between text-left hover:bg-slate-700/50 active:bg-slate-700 transition-colors"
          >
            <div className="flex items-center space-x-3">
              <Trash2 className="text-red-400" size={20} />
              <div>
                <div className="font-medium text-red-400">Effacer les données</div>
                <div className="text-xs text-slate-500">Supprime l'historique, notes et planning</div>
              </div>
            </div>
          </button>
        ) : (
          <div className="p-4 bg-red-500/10">
            <p className="text-sm text-red-300 mb-3 font-medium">Confirmer la suppression ?</p>
            <div className="flex space-x-3">
              <button 
                onClick={handleClearData}
                className="flex-1 flex justify-center items-center py-2 bg-red-500 text-white rounded-lg font-medium"
              >
                <Check size={18} className="mr-1" /> Oui
              </button>
              <button 
                onClick={() => setConfirmClear(false)}
                className="flex-1 flex justify-center items-center py-2 bg-slate-700 text-white rounded-lg font-medium"
              >
                <X size={18} className="mr-1" /> Annuler
              </button>
            </div>
          </div>
        )}
      </div>

      <div className="bg-orange-500/10 border border-orange-500/30 rounded-2xl p-4 flex items-start space-x-3">
        <AlertTriangle className="text-orange-500 shrink-0 mt-0.5" size={20} />
        <p className="text-xs text-orange-200/80 leading-relaxed">
          <strong>Avertissement :</strong> Cette application est un outil d'aide au calcul. 
          Les résultats doivent toujours être vérifiés par le professionnel de santé selon 
          les protocoles du service avant administration.
        </p>
      </div>
      
      <div className="text-center text-xs text-slate-600 mt-8">
        DoseSafe v1.0.0
      </div>
    </div>
  );
}
