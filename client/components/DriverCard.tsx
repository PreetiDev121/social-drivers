
import React from 'react';
import { SocialDriver } from '../types';
import { MATURITY_SCALE } from '../constants';

interface DriverCardProps {
  driver: SocialDriver;
  currentRating: number;
  onRate: (id: string, rating: number) => void;
  onBack: () => void;
  isFirst: boolean;
  isLast: boolean;
}

const DriverCard: React.FC<DriverCardProps> = ({ 
  driver, 
  currentRating, 
  onRate, 
  onBack,
  isFirst
}) => {
  return (
    <div className="bg-white rounded-3xl shadow-2xl overflow-hidden flex flex-col md:flex-row max-h-[80vh]">
      {/* Left Panel: Driver Info */}
      <div 
        className="md:w-1/3 p-6 flex flex-col justify-center items-center text-center text-white"
        style={{ backgroundColor: driver.color }}
      >
        <div className="bg-white/20 w-16 h-16 rounded-full flex items-center justify-center mb-4 shadow-inner shrink-0">
          <i className={`fa-solid ${driver.icon} text-2xl text-[#002B49]`}></i>
        </div>
        <h2 className="text-xl font-bold text-[#002B49] mb-3 leading-tight">
          {driver.title}
        </h2>
        <p className="text-[#002B49]/80 text-xs leading-relaxed max-w-[200px]">
          {driver.description}
        </p>
      </div>

      {/* Right Panel: Rating Scale */}
      <div className="md:w-2/3 p-5 md:p-8 flex flex-col bg-white overflow-hidden">
        <div className="mb-4 flex justify-between items-center shrink-0">
          <h3 className="text-sm font-bold text-gray-500 uppercase tracking-widest">Maturity Level</h3>
          {!isFirst && (
            <button 
              onClick={onBack}
              className="text-[10px] text-gray-400 hover:text-navy uppercase tracking-widest font-bold flex items-center"
            >
              <i className="fa-solid fa-arrow-left mr-1"></i>Previous
            </button>
          )}
        </div>

        <div className="space-y-2 flex-1 overflow-y-auto pr-1 custom-scrollbar">
          {MATURITY_SCALE.map((scale) => {
            const isSelected = currentRating === scale.level;
            return (
              <button
                key={scale.level}
                onClick={() => onRate(driver.id, scale.level)}
                className={`w-full text-left p-3 rounded-xl border transition-all group relative ${
                  isSelected 
                  ? `ring-2 ring-offset-1` 
                  : 'border-gray-100 hover:border-gray-300 hover:bg-gray-50'
                }`}
                style={isSelected ? { borderColor: driver.color, backgroundColor: `${driver.color}15`, ringColor: driver.color } : {}}
              >
                <div className="flex items-center gap-3">
                  <div 
                    className={`w-8 h-8 shrink-0 rounded-full flex items-center justify-center font-bold text-sm transition-colors ${
                      isSelected ? 'text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-gray-200'
                    }`}
                    style={isSelected ? { backgroundColor: driver.color } : {}}
                  >
                    {scale.level}
                  </div>
                  <div className="flex-1">
                    <h4 className={`text-sm font-bold transition-colors ${isSelected ? 'text-navy' : 'text-gray-700'}`}>
                      {scale.label}
                    </h4>
                    <p className="text-[10px] text-gray-500 leading-tight">
                      {scale.description}
                    </p>
                  </div>
                </div>
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default DriverCard;
