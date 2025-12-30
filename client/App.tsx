
import React, { useState, useCallback } from 'react';
import { SOCIAL_DRIVERS, APP_COLORS } from './constants';
import { AssessmentData } from './types';
import DriverCard from './components/DriverCard';
import SummaryView from './components/SummaryView';
import IntroView from './components/IntroView';

const App: React.FC = () => {
  const [step, setStep] = useState<number>(0); // 0 = Intro, 1..8 = Drivers, 9 = Summary
  const [assessment, setAssessment] = useState<AssessmentData>({});

  const handleStart = () => setStep(1);

  const handleRate = useCallback((driverId: string, rating: number) => {
    setAssessment(prev => ({ ...prev, [driverId]: rating }));
    // Auto-advance after a short delay for better UX
    setTimeout(() => {
      setStep(prev => Math.min(prev + 1, SOCIAL_DRIVERS.length + 1));
    }, 300);
  }, []);

  const handleBack = () => setStep(prev => Math.max(prev - 1, 0));
  const handleNext = () => setStep(prev => Math.min(prev + 1, SOCIAL_DRIVERS.length + 1));
  const handleRestart = () => {
    setAssessment({});
    setStep(0);
  };

  const progress = step > 0 && step <= SOCIAL_DRIVERS.length 
    ? (step / SOCIAL_DRIVERS.length) * 100 
    : 0;

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-gray-50">
      {/* Header */}
      <header className="bg-[#002B49] text-white p-4 shadow-md flex justify-between items-center z-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-[#FF00FF] rounded-full flex items-center justify-center font-bold text-xl shadow-inner">
            M
          </div>
          <div>
            <h1 className="text-lg font-bold tracking-tight">CSR Social Drivers</h1>
            <p className="text-xs text-blue-200">Governance Framework Assessment</p>
          </div>
        </div>
        
        {step > 0 && step <= SOCIAL_DRIVERS.length && (
          <div className="hidden md:flex flex-col items-end">
            <span className="text-xs uppercase tracking-widest opacity-70">Assessment Progress</span>
            <div className="w-48 h-2 bg-navy-light rounded-full mt-1 overflow-hidden bg-white/10">
              <div 
                className="h-full bg-[#C4E37A] transition-all duration-500" 
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>
        )}

        {step === SOCIAL_DRIVERS.length + 1 && (
          <button 
            onClick={handleRestart}
            className="text-xs bg-white/10 hover:bg-white/20 px-3 py-1 rounded transition-colors"
          >
            <i className="fa-solid fa-rotate-right mr-2"></i>Restart
          </button>
        )}
      </header>

      {/* Main Content Area */}
      <main className="flex-1 relative overflow-hidden flex items-center justify-center p-4 md:p-8">
        {step === 0 && (
          <IntroView onStart={handleStart} />
        )}

        {step > 0 && step <= SOCIAL_DRIVERS.length && (
          <div className="w-full max-w-4xl animate-in fade-in duration-500 slide-in-from-right-8">
            <DriverCard 
              driver={SOCIAL_DRIVERS[step - 1]} 
              currentRating={assessment[SOCIAL_DRIVERS[step - 1].id] || 0}
              onRate={handleRate}
              onBack={handleBack}
              isFirst={step === 1}
              isLast={step === SOCIAL_DRIVERS.length}
            />
          </div>
        )}

        {step === SOCIAL_DRIVERS.length + 1 && (
          <SummaryView assessment={assessment} onRestart={handleRestart} />
        )}
      </main>

      {/* Persistent Navigation Controls (Mobile) */}
      {step > 0 && step <= SOCIAL_DRIVERS.length && (
        <div className="md:hidden bg-white border-t p-4 flex justify-between items-center">
          <button 
            onClick={handleBack}
            className="text-navy font-semibold px-4 py-2"
          >
            <i className="fa-solid fa-chevron-left mr-2"></i>Back
          </button>
          <span className="text-sm font-medium text-gray-500">
            Step {step} of {SOCIAL_DRIVERS.length}
          </span>
          <button 
            onClick={handleNext}
            disabled={!assessment[SOCIAL_DRIVERS[step - 1].id]}
            className={`font-semibold px-4 py-2 ${!assessment[SOCIAL_DRIVERS[step - 1].id] ? 'text-gray-300' : 'text-navy'}`}
          >
            Next<i className="fa-solid fa-chevron-right ml-2"></i>
          </button>
        </div>
      )}

      {/* Branding Footer */}
      <footer className="bg-white border-t py-2 px-4 flex justify-between items-center text-[10px] text-gray-400 uppercase tracking-widest">
        <span>FutureIQ Governance Framework</span>
        <span>&copy; 2025 CSR Maturity Model</span>
      </footer>
    </div>
  );
};

export default App;
