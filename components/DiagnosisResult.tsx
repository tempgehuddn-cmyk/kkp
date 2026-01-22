
import React from 'react';
import { CropDiagnosis } from '../types';

interface DiagnosisResultProps {
  diagnosis: CropDiagnosis;
}

const DiagnosisResult: React.FC<DiagnosisResultProps> = ({ diagnosis }) => {
  const confidencePercent = Math.round(diagnosis.confidence * 100);

  return (
    <div className="space-y-6 animate-fadeIn">
      <div className="bg-white border border-emerald-100 rounded-2xl shadow-sm overflow-hidden">
        <div className="bg-emerald-600 px-6 py-4 text-white flex justify-between items-center">
          <div>
            <h2 className="text-2xl font-bold">{diagnosis.diseaseName}</h2>
            <p className="text-emerald-100 font-medium">Crop: {diagnosis.cropName}</p>
          </div>
          <div className="bg-white/20 px-3 py-1 rounded-full text-sm font-semibold">
            {confidencePercent}% Match
          </div>
        </div>

        <div className="p-6 space-y-6">
          <section>
            <h3 className="text-lg font-bold text-emerald-900 mb-2 flex items-center">
              <span className="mr-2">📝</span> Overview
            </h3>
            <p className="text-gray-700 leading-relaxed">{diagnosis.description}</p>
          </section>

          <div className="grid md:grid-cols-2 gap-6">
            <section className="bg-amber-50 p-4 rounded-xl border border-amber-100">
              <h3 className="text-amber-900 font-bold mb-3 flex items-center">
                <span className="mr-2">🔍</span> Visible Symptoms
              </h3>
              <ul className="space-y-2">
                {diagnosis.symptoms.map((s, i) => (
                  <li key={i} className="text-sm text-amber-800 flex items-start">
                    <span className="mr-2">•</span> {s}
                  </li>
                ))}
              </ul>
            </section>

            <section className="bg-rose-50 p-4 rounded-xl border border-rose-100">
              <h3 className="text-rose-900 font-bold mb-3 flex items-center">
                <span className="mr-2">⚠️</span> Likely Causes
              </h3>
              <ul className="space-y-2">
                {diagnosis.causes.map((c, i) => (
                  <li key={i} className="text-sm text-rose-800 flex items-start">
                    <span className="mr-2">•</span> {c}
                  </li>
                ))}
              </ul>
            </section>
          </div>

          <section>
            <h3 className="text-lg font-bold text-emerald-900 mb-4 flex items-center">
              <span className="mr-2">🛠️</span> Treatment & Solutions
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              <div className="border border-emerald-100 rounded-xl overflow-hidden">
                <div className="bg-emerald-50 px-4 py-2 font-semibold text-emerald-800 border-b border-emerald-100">
                  Organic / Natural
                </div>
                <ul className="p-4 space-y-2">
                  {diagnosis.solutions.organic.map((s, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start">
                      <span className="mr-2 text-emerald-500">✓</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="border border-blue-100 rounded-xl overflow-hidden">
                <div className="bg-blue-50 px-4 py-2 font-semibold text-blue-800 border-b border-blue-100">
                  Chemical / Expert
                </div>
                <ul className="p-4 space-y-2">
                  {diagnosis.solutions.chemical.map((s, i) => (
                    <li key={i} className="text-sm text-gray-700 flex items-start">
                      <span className="mr-2 text-blue-500">🛡️</span> {s}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <section className="bg-emerald-900 text-emerald-50 p-6 rounded-xl">
            <h3 className="text-lg font-bold mb-3 flex items-center">
              <span className="mr-2">🛡️</span> Prevention for Future
            </h3>
            <div className="grid md:grid-cols-2 gap-4">
              {diagnosis.prevention.map((p, i) => (
                <div key={i} className="flex items-start space-x-3 text-sm">
                  <div className="mt-1 w-2 h-2 rounded-full bg-emerald-400 shrink-0"></div>
                  <span>{p}</span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
      
      <div className="text-center p-4 bg-gray-100 rounded-lg text-sm text-gray-500 italic">
        * Always consult with local agricultural experts before applying chemical treatments.
      </div>
    </div>
  );
};

export default DiagnosisResult;
