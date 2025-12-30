import React, { useState } from 'react';
import { AssessmentReport } from '../types';

interface IntroViewProps {
  onStart: () => void;
}

const IntroView: React.FC<IntroViewProps> = ({ onStart }) => {

  // ✅ HOOKS MUST BE HERE
  const [previousReport, setPreviousReport] =
    useState<AssessmentReport | null>(null);

  const [loadingPrev, setLoadingPrev] = useState(false);

  const fetchPreviousReport = async () => {
    try {
      setLoadingPrev(true);

      const res = await fetch(
        'http://localhost:5000/api/assessments/123'
      );

      if (!res.ok) throw new Error();

      const data = await res.json();
      setPreviousReport(data);

    } catch {
      alert('No previous report found');
    } finally {
      setLoadingPrev(false);
    }
  };

  const downloadPreviousReport = () => {
     if (!previousReport?.responses || !Array.isArray(previousReport.responses)) {
      alert("Invalid or incomplete report data");
      return;
    }

    const scoresText = previousReport.responses
      .map(r => `${r.driverName}: ${r.score}/5`)
      .join('\n');


    const content = `CSR SOCIAL DRIVERS MATURITY ASSESSMENT REPORT
Generated on: ${new Date(previousReport.createdAt).toLocaleString()}

AVERAGE MATURITY SCORE: ${previousReport.averageScore} / 5.0
MATURITY LEVEL: ${previousReport.maturityLevel}

SCORES BY DRIVER:
${scoresText}

SYSTEMIC RISK REFLECTION:
${previousReport.reflection || 'No reflection provided.'}
`;

    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);

    const a = document.createElement('a');
    a.href = url;
    a.download = `Previous_CSR_Report_${previousReport.userId}.txt`;
    a.click();

    URL.revokeObjectURL(url);
  };

  return (
    <div className="max-w-3xl w-full flex flex-col items-center text-center animate-in fade-in duration-700 px-4">
      <div className="mb-6">
        <h2 className="text-2xl md:text-3xl font-extrabold text-[#002B49] mb-3">
          CSR Social Drivers Maturity
        </h2>
        <div className="w-12 h-1 bg-[#FF00FF] mx-auto mb-4 rounded-full"></div>
        <p className="text-gray-600 leading-relaxed text-base max-w-xl mx-auto">
          Assess your organization's maturity across eight critical social drivers using our 1-5 integration scale. Determine your path from reactive compliance to integral social contribution.
        </p>
      </div>

      <div className="grid grid-cols-3 gap-4 mb-8 w-full max-w-2xl">
        <div className="bg-[#85D9F7] p-4 rounded-2xl shadow-sm border border-black/5">
          <div className="bg-white/30 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
            <i className="fa-solid fa-people-group text-[#002B49] text-lg"></i>
          </div>
          <h3 className="font-bold text-[#002B49] text-xs uppercase tracking-wider">People</h3>
        </div>
        <div className="bg-[#C4E37A] p-4 rounded-2xl shadow-sm border border-black/5">
          <div className="bg-white/30 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
            <i className="fa-solid fa-seedling text-[#002B49] text-lg"></i>
          </div>
          <h3 className="font-bold text-[#002B49] text-xs uppercase tracking-wider">Planet</h3>
        </div>
        <div className="bg-[#F9C82E] p-4 rounded-2xl shadow-sm border border-black/5">
          <div className="bg-white/30 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
            <i className="fa-solid fa-chart-line text-[#002B49] text-lg"></i>
          </div>
          <h3 className="font-bold text-[#002B49] text-xs uppercase tracking-wider">Prosperity</h3>
        </div>
      </div>
      <div className="flex flex-col items-center gap-4">

      <button
        onClick={onStart}
        className="bg-[#002B49] hover:bg-[#003d69] text-white px-10 py-3 rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105 active:scale-95"
      >
        Begin Assessment
      </button>

      {!previousReport && (
        <button
          onClick={fetchPreviousReport}
          className="bg-gray-200 px-6 py-3 rounded-full mb-3 font-bold text-lg shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          {loadingPrev ? 'Loading…' : 'Load Previous Report'}
        </button>
      )}

      {previousReport && (
        <button
          onClick={downloadPreviousReport}
          className="bg-pink-600 text-white px-6 py-3 rounded-full font-bold text-lg shadow-xl transition-all hover:scale-105 active:scale-95"
        >
          Download Previous Report
        </button>
      )}
       </div>
    </div>
  );
};

export default IntroView;
