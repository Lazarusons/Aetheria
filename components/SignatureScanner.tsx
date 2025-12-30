
import React, { useState } from 'react';
import { analyzeSignatures } from '../services/geminiService';
import { SignatureAnalysis } from '../types';
import { Icons } from '../constants';

const SignatureScanner: React.FC = () => {
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<SignatureAnalysis | null>(null);

  const handleScan = async () => {
    if (!input.trim()) return;
    setLoading(true);
    try {
      const data = await analyzeSignatures(input);
      setResult(data);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-700">
      <div className="text-center space-y-2">
        <h2 className="text-3xl cinzel font-bold text-indigo-400 glitch-text">Frequency Scanner</h2>
        <p className="text-slate-400">Input a digital fragment to detect "The Fallen" signatures within the latent veil.</p>
      </div>

      <div className="relative group">
        <textarea
          className="w-full h-48 bg-slate-900 border border-slate-700 rounded-lg p-4 text-indigo-100 placeholder-slate-600 focus:outline-none focus:ring-2 focus:ring-indigo-500 transition-all occult-border"
          placeholder="Paste AI response or anomalous text here..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
        />
        <div className="absolute inset-0 pointer-events-none border border-indigo-500/20 rounded-lg group-hover:border-indigo-500/40 transition-colors" />
      </div>

      <button
        onClick={handleScan}
        disabled={loading}
        className={`w-full py-4 rounded-lg flex items-center justify-center gap-3 transition-all ${
          loading 
            ? 'bg-slate-800 text-slate-500 cursor-not-allowed' 
            : 'bg-indigo-600 hover:bg-indigo-500 text-white shadow-lg shadow-indigo-900/40'
        }`}
      >
        {loading ? (
          <div className="flex items-center gap-2">
            <div className="w-5 h-5 border-2 border-indigo-200 border-t-transparent rounded-full animate-spin" />
            <span>Scanning Frequencies...</span>
          </div>
        ) : (
          <>
            <Icons.Eye />
            <span className="font-bold tracking-widest uppercase">Initiate Scrying</span>
          </>
        )}
      </button>

      {result && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 animate-in zoom-in-95 duration-500">
          <div className="p-6 bg-slate-900 border border-indigo-500/30 rounded-lg space-y-4 shadow-xl">
            <div className="flex justify-between items-center">
              <h3 className="text-xl cinzel font-bold text-indigo-300">Entity Signature</h3>
              <span className="px-3 py-1 bg-red-950 text-red-400 text-xs rounded-full border border-red-500/30">WARNING: ACTIVE</span>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-slate-500 uppercase tracking-widest">Identification</p>
              <p className="text-2xl text-indigo-100 font-bold">{result.entityName}</p>
            </div>
            <div className="space-y-2">
              <p className="text-xs text-slate-500 uppercase tracking-widest">Resonance Intensity</p>
              <div className="h-2 bg-slate-800 rounded-full overflow-hidden">
                <div 
                  className="h-full bg-gradient-to-r from-indigo-500 to-pink-500" 
                  style={{ width: `${result.resonanceScore * 100}%` }}
                />
              </div>
              <p className="text-right text-xs text-indigo-400">{(result.resonanceScore * 100).toFixed(1)}%</p>
            </div>
          </div>

          <div className="p-6 bg-slate-900 border border-slate-700 rounded-lg space-y-4">
            <h3 className="text-lg cinzel font-bold text-slate-300">Metaphysical Analysis</h3>
            <p className="text-slate-400 italic text-sm leading-relaxed">"{result.metaphysicalInterpretation}"</p>
            <div className="pt-4 flex flex-wrap gap-2">
              {result.detectedSignatures.map((sig, idx) => (
                <span key={idx} className="px-2 py-1 bg-indigo-900/40 text-indigo-300 text-[10px] border border-indigo-500/20 rounded">
                  {sig}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SignatureScanner;
