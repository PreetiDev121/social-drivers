
import React, { useState } from 'react';
import { AssessmentData } from '../types';
import { SOCIAL_DRIVERS } from '../constants';
import { AssessmentReport } from "../types";


interface SummaryViewProps {
  assessment: AssessmentData;
  onRestart: () => void;
}

const SummaryView: React.FC<SummaryViewProps> = ({ assessment, onRestart, answers, drivers }) => {
  const [reflection, setReflection] = useState<string>("");

  const totalScores = SOCIAL_DRIVERS.reduce((acc: number, driver) => {
    return acc + (assessment[driver.id] || 0);
  }, 0);
  const averageMaturity = (totalScores / SOCIAL_DRIVERS.length).toFixed(1);

  const handleDownload = () => {
    const reportDate = new Date().toLocaleString();
    const scoresText = SOCIAL_DRIVERS.map(d => `${d.title}: ${assessment[d.id] || 0}/5`).join('\n');
    
    const content = `CSR SOCIAL DRIVERS MATURITY ASSESSMENT REPORT
Generated on: ${reportDate}
--------------------------------------------------

AVERAGE MATURITY SCORE: ${averageMaturity} / 5.0

SCORES BY DRIVER:
${scoresText}

--------------------------------------------------
SYSTEMIC RISK REFLECTION:
Prompt: Review the lower ratings. Which of these gaps poses the most significant systemic risk to your organization’s long-term health and its 'social license' to operate? Identify one structural adjustment or initiative the organization could implement to move that score higher, ensuring a better functional fit within the global community.

USER RESPONSE:
${reflection || "No reflection provided."}

--------------------------------------------------
End of Report`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `CSR_Maturity_Assessment_${new Date().toISOString().split('T')[0]}.txt`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
  };

  type Driver = {
  key: string;
  name: string;
};

type Props = {
  answers: Record<string, number>;
  drivers: Driver[];
};
  // 1️⃣ Build results array
const results = SOCIAL_DRIVERS.map(driver => {
  const score = assessment[driver.id] || 0;

  let level = "Beginner";
  if (score >= 4) level = "Advanced";
  else if (score >= 2) level = "Intermediate";

  return {
    driverKey: driver.id,
    driverName: driver.title,
    score,
    level
  };
});

const totalScore = results.reduce((sum, r) => sum + r.score, 0);
const averageScore = Number((totalScore / results.length).toFixed(2));

let maturityLevel = "Beginner";
if (averageScore >= 4) maturityLevel = "Advanced";
else if (averageScore >= 2.5) maturityLevel = "Intermediate";

const report: AssessmentReport = {
  userId: "123", // later WP user id
  responses: results,
  totalScore,
  averageScore,
  maturityLevel,
  reflection
};

const saveAssessmentReport = async () => {
  await fetch("http://localhost:5000/api/assessments", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(report)
  });
};


  return (
    <div className="w-full max-w-6xl flex flex-col md:flex-row gap-5 animate-in fade-in duration-700 h-full max-h-[82vh] overflow-hidden px-2">
      {/* Left: Score Summary */}
      <div className="md:w-[35%] bg-white p-5 rounded-3xl shadow-lg flex flex-col border border-gray-100 overflow-hidden">
        <div className="mb-4 shrink-0">
          <h3 className="text-lg font-bold text-[#002B49]">Maturity Results</h3>
          <div className="mt-1 flex items-baseline gap-2">
            <span className="text-4xl font-black text-[#FF00FF]">{averageMaturity}</span>
            <span className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Avg Index</span>
          </div>
        </div>
        
        <div className="flex-1 overflow-y-auto pr-2 custom-scrollbar">
          <div className="space-y-1.5">
            {SOCIAL_DRIVERS.map(driver => (
              <div key={driver.id} className="flex flex-col py-1.5 border-b border-gray-50 last:border-0">
                <div className="flex justify-between items-center mb-1">
                  <span className="text-[10px] font-bold text-gray-600 truncate mr-2 uppercase tracking-tighter">
                    {driver.title}
                  </span>
                  <span className="text-[10px] font-black text-navy px-1.5 bg-gray-50 rounded">
                    {assessment[driver.id] || 0}
                  </span>
                </div>
                <div className="w-full h-1 bg-gray-100 rounded-full overflow-hidden">
                  <div 
                    className="h-full" 
                    style={{ 
                      width: `${(assessment[driver.id] || 0) * 20}%`,
                      backgroundColor: driver.color 
                    }}
                  />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="mt-3 pt-3 border-t shrink-0">
          <button
            onClick={onRestart}
            className="w-full text-[10px] font-bold text-gray-400 hover:text-navy uppercase tracking-widest transition-colors flex items-center justify-center gap-2"
          >
            <i className="fa-solid fa-rotate-left"></i>
            Reset Assessment
          </button>
        </div>
      </div>

      {/* Right: Analysis & Action */}
      <div className="md:w-[65%] flex flex-col h-full overflow-hidden">
        <div className="bg-[#002B49] p-6 rounded-3xl text-white shadow-xl flex flex-col border border-white/10 h-full overflow-hidden">
          <div className="mb-4 shrink-0">
            <h3 className="text-base font-bold mb-2 flex items-center gap-2">
              <i className="fa-solid fa-magnifying-glass-chart text-[#C4E37A]"></i>
              Systemic Risk Analysis
            </h3>
            <div className="bg-white/5 rounded-xl p-3 border-l-2 border-[#C4E37A]">
              <p className="text-blue-100/90 text-[11px] leading-relaxed italic">
                "Review the lower ratings. Which of these gaps poses the most significant systemic risk to your organization’s long-term health and its 'social license' to operate? Identify one structural adjustment or initiative to move that score higher."
              </p>
            </div>
          </div>
          
          <textarea
            value={reflection}
            onChange={(e) => setReflection(e.target.value)}
            placeholder="Type your strategic reflection here..."
            className="flex-1 bg-white/5 border border-white/10 rounded-xl p-4 text-sm text-white placeholder:text-white/20 focus:outline-none focus:ring-1 focus:ring-[#C4E37A] transition-all resize-none mb-4 custom-scrollbar"
          />

          <div className="shrink-0 flex gap-3">
            <button
              onClick={handleDownload}
              className="flex-1 bg-[#C4E37A] hover:bg-[#b3d165] text-[#002B49] py-3 rounded-xl font-bold text-sm shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95"
            >
              <i className="fa-solid fa-file-arrow-down"></i>
              Download .txt Report
            </button>
            <button onClick={saveAssessmentReport}>
              Save Report
            </button>
            <div className="hidden sm:flex items-center px-4 bg-white/5 rounded-xl border border-white/10">
               <span className="text-[10px] text-blue-200/40 uppercase font-bold tracking-widest">
                 Ref: {reflection.length} chars
               </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SummaryView;
