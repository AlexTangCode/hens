
import React, { useState } from 'react';
import { Hen } from '../types';
import EggAnimation from './EggAnimation';

interface HenCharacterProps {
  hen: Hen;
  onLay: () => void;
  index: number;
}

const HenCharacter: React.FC<HenCharacterProps> = ({ hen, onLay, index }) => {
  const [isLaying, setIsLaying] = useState(false);
  const [showEgg, setShowEgg] = useState(false);

  const handleAction = () => {
    if (isLaying) return;

    // 开始动作序列
    setIsLaying(true);
    
    // 1. 模拟憋劲蹲下 (200ms)
    setTimeout(() => {
      setShowEgg(true);
      onLay();
    }, 250);

    // 2. 产蛋完毕后恢复 (800ms)
    setTimeout(() => {
      setIsLaying(false);
    }, 800);

    // 3. 隐藏动画鸡蛋组件以便下次触发
    setTimeout(() => {
      setShowEgg(false);
    }, 1200);
  };

  return (
    <div 
      className={`relative group cursor-pointer transition-transform duration-300 ${isLaying ? 'scale-105' : 'hover:scale-105'}`}
      style={{ animationDelay: `${index * 150}ms` }}
      onClick={handleAction}
    >
      {/* 稻草巢穴 */}
      <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-24 h-8 bg-amber-200/60 blur-md rounded-[100%] -z-10 transition-transform group-hover:scale-110" />
      <div className="absolute -bottom-1 left-1/2 -translate-x-1/2 flex gap-0.5 pointer-events-none">
        {[1, 2, 3, 4, 5].map(i => (
          <div key={i} className="w-1 h-4 bg-amber-400 rotate-[20deg] rounded-full opacity-60 origin-bottom" style={{ transform: `rotate(${i * 30 - 90}deg)` }} />
        ))}
      </div>

      {/* 鸡蛋动画组件 (置于母鸡下方/后方) */}
      {showEgg && <EggAnimation />}

      {/* 母鸡主体 */}
      <div className={`relative flex flex-col items-center transition-all duration-300 ${isLaying ? 'translate-y-4 scale-y-75' : 'animate-hen-float'}`}>
        <div className="relative">
          <img 
            src={hen.avatar_url} 
            alt={hen.name} 
            className={`w-28 h-28 rounded-[40%_60%_60%_40%_/_50%_50%_50%_50%] object-cover border-4 border-white shadow-lg transition-all ${isLaying ? 'rotate-3' : ''}`}
          />
          {/* 冠子 (装饰) */}
          <div className="absolute -top-3 left-1/2 -translate-x-1/2 w-8 h-6 bg-red-500 rounded-t-full shadow-sm" />
          {/* 嘴巴 */}
          <div className="absolute top-1/2 -right-1 w-4 h-4 bg-orange-400 rotate-45 rounded-sm" />
        </div>
        
        <div className="mt-2 text-center">
          <span className="bg-amber-900/80 text-white px-3 py-0.5 rounded-full text-xs font-bold shadow-sm backdrop-blur-sm">
            {hen.name}
          </span>
        </div>
      </div>

      <style>{`
        @keyframes hen-float {
          0%, 100% { transform: translateY(0); }
          50% { transform: translateY(-4px); }
        }
        .animate-hen-float {
          animation: hen-float 3s ease-in-out infinite;
        }
      `}</style>
    </div>
  );
};

export default HenCharacter;
