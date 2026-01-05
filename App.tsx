
import React, { useState, useEffect } from 'react';
import { Hen, EggLog, ViewType } from './types';
import { dataService } from './services/dataService';
import HenHouse from './components/HenHouse';
import HenManager from './components/HenManager';
import Statistics from './components/Statistics';
import { ClipboardList, Home, BarChart3 } from 'lucide-react';

const App: React.FC = () => {
  const [view, setView] = useState<ViewType>('house');
  const [hens, setHens] = useState<Hen[]>([]);
  const [logs, setLogs] = useState<EggLog[]>([]);
  const [activeLogId, setActiveLogId] = useState<string | null>(null);

  // 使用 Firebase 实时订阅
  useEffect(() => {
    const unsubscribeHens = dataService.subscribeHens((data) => {
      setHens(data);
    });
    const unsubscribeLogs = dataService.subscribeLogs((data) => {
      setLogs(data);
    });

    return () => {
      unsubscribeHens();
      unsubscribeLogs();
    };
  }, []);

  const handleLayEgg = async (henId: string) => {
    try {
      const logId = await dataService.logEgg(henId);
      setActiveLogId(logId);
    } catch (e) {
      console.error("Failed to log egg", e);
    }
  };

  const handleUpdateWeight = async (weight: number) => {
    if (activeLogId) {
      await dataService.updateEggWeight(activeLogId, weight);
      setActiveLogId(null);
    }
  };

  const deleteHen = async (id: string) => {
    await dataService.deleteHen(id);
  };

  const addHen = async (name: string, breed: string) => {
    await dataService.addHen(name, breed);
    setView('house');
  };

  return (
    <div className="min-h-screen bg-amber-50 flex flex-col max-w-md mx-auto shadow-2xl overflow-hidden relative border-x border-amber-200">
      <header className="bg-orange-500 text-white p-4 sticky top-0 z-50 flex justify-between items-center shadow-md">
        <h1 className="text-2xl font-bold flex items-center gap-2">
          <span className="text-3xl">🐔</span> HenHouse
        </h1>
        <div className="text-[10px] bg-orange-600 px-2 py-1 rounded-full border border-orange-400 flex items-center gap-1">
          <div className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse" />
          Cloud Sync Active
        </div>
      </header>

      <main className="flex-1 overflow-y-auto p-4 pb-24">
        {view === 'house' && (
          <HenHouse 
            hens={hens} 
            onLayEgg={handleLayEgg} 
            activeLogId={activeLogId}
          />
        )}
        {view === 'manager' && (
          <HenManager 
            hens={hens} 
            onDelete={deleteHen} 
            onAdd={addHen} 
          />
        )}
        {view === 'stats' && (
          <Statistics 
            hens={hens} 
            logs={logs} 
          />
        )}
      </main>

      {activeLogId && (
        <div className="fixed bottom-20 left-1/2 -translate-x-1/2 w-full max-w-sm px-4 z-50 animate-bounce">
          <div className="bg-white border-2 border-orange-500 rounded-2xl p-4 shadow-xl flex items-center gap-4">
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-700">How heavy was it? (g):</p>
              <div className="flex gap-2 mt-2">
                {[45, 55, 65].map(w => (
                  <button 
                    key={w}
                    onClick={() => handleUpdateWeight(w)}
                    className="bg-amber-100 hover:bg-amber-200 text-amber-800 px-3 py-1 rounded-lg text-xs font-bold"
                  >
                    {w}g
                  </button>
                ))}
                <input 
                  type="number" 
                  className="w-12 border rounded px-1 text-xs"
                  placeholder="?"
                  onKeyDown={(e) => e.key === 'Enter' && handleUpdateWeight(Number((e.target as HTMLInputElement).value))}
                />
              </div>
            </div>
            <button onClick={() => setActiveLogId(null)} className="text-gray-300">✕</button>
          </div>
        </div>
      )}

      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white border-t border-amber-200 p-2 flex justify-around items-center z-40">
        <button onClick={() => setView('house')} className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === 'house' ? 'text-orange-500 bg-orange-50' : 'text-gray-400'}`}>
          <Home size={24} />
          <span className="text-xs mt-1">Home</span>
        </button>
        <button onClick={() => setView('manager')} className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === 'manager' ? 'text-orange-500 bg-orange-50' : 'text-gray-400'}`}>
          <ClipboardList size={24} />
          <span className="text-xs mt-1">Hens</span>
        </button>
        <button onClick={() => setView('stats')} className={`flex flex-col items-center p-2 rounded-xl transition-all ${view === 'stats' ? 'text-orange-500 bg-orange-50' : 'text-gray-400'}`}>
          <BarChart3 size={24} />
          <span className="text-xs mt-1">Stats</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
