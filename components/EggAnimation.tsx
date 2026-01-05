
import React from 'react';

const EggAnimation: React.FC = () => {
  return (
    <div className="absolute top-10 left-1/2 -translate-x-1/2 pointer-events-none z-0">
      <div className="relative">
        <div 
          className="w-10 h-12 egg-gradient border border-amber-100 rounded-[50%_50%_50%_50%_/_65%_65%_35%_35%] shadow-md animate-egg-realistic"
        />
      </div>
      <style>{`
        @keyframes egg-realistic {
          0% {
            transform: translateY(0) scale(0.6);
            opacity: 0;
          }
          10% {
            opacity: 1;
            transform: translateY(5px) scale(1);
          }
          30% {
            transform: translateY(20px) translateX(2px) rotate(10deg);
          }
          60% {
            transform: translateY(80px) translateX(-2px) rotate(-10deg);
            opacity: 1;
          }
          100% {
            transform: translateY(120px) rotate(0deg);
            opacity: 0;
          }
        }
        .animate-egg-realistic {
          animation: egg-realistic 1s cubic-bezier(0.45, 0.05, 0.55, 0.95) forwards;
        }
      `}</style>
    </div>
  );
};

export default EggAnimation;
