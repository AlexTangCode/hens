
import React from 'react';
import { Hen } from '../types';
import HenCharacter from './HenCharacter';

interface HenHouseProps {
  hens: Hen[];
  onLayEgg: (henId: string) => void;
  activeLogId: string | null;
}

const HenHouse: React.FC<HenHouseProps> = ({ hens, onLayEgg, activeLogId }) => {
  return (
    <div className="relative min-h-[600px] pb-10">
      {/* 顶部状态条 */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-4 shadow-sm border border-amber-100 mb-8 sticky top-0 z-10">
        <h2 className="text-lg font-bold text-amber-900 flex items-center gap-2">
          <span>🏠</span> Coop Central
        </h2>
        <p className="text-xs text-amber-700/60 font-medium">Click a hen to help her lay an egg!</p>
      </div>

      {/* 鸡舍主场景 */}
      <div className="relative flex flex-wrap justify-center gap-x-8 gap-y-16 py-8">
        {/* 地面装饰线 */}
        <div className="absolute inset-0 coop-floor rounded-3xl -z-10" />
        
        {hens.map((hen, index) => (
          <HenCharacter 
            key={hen.id}
            hen={hen}
            onLay={() => onLayEgg(hen.id)}
            index={index}
          />
        ))}

        {hens.length === 0 && (
          <div className="w-full flex flex-col items-center justify-center py-20 text-amber-800/40">
            <span className="text-6xl mb-4">🏚️</span>
            <p className="font-bold">The coop is empty...</p>
            <p className="text-sm">Go to 'Hens' tab to add some friends!</p>
          </div>
        )}
      </div>

      {/* 底部草坪/阴影修饰 */}
      <div className="h-20 w-full bg-gradient-to-t from-amber-200/50 to-transparent absolute bottom-0 -z-20 pointer-events-none" />
    </div>
  );
};

export default HenHouse;
