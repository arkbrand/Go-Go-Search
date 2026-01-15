import React, { useState } from 'react';
import { Copy, CheckCircle } from 'lucide-react';

interface AvatarProps {
  imageUrl?: string;
  loading?: boolean;
  prompt?: string;
  copyLabel: string;
}

const AvatarSystem: React.FC<AvatarProps> = ({ imageUrl, loading, prompt, copyLabel }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    if (prompt) {
      navigator.clipboard.writeText(prompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  if (loading) {
    return (
      <div className="relative w-full aspect-square flex flex-col items-center justify-center bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-100">
        <div className="animate-spin rounded-full h-10 w-10 border-t-2 border-b-2 border-indigo-600 mb-4"></div>
        <span className="text-xs text-slate-400 font-bold uppercase tracking-wide animate-pulse">Rendering...</span>
      </div>
    );
  }

  if (!imageUrl) {
    return (
      <div className="relative w-full aspect-square flex items-center justify-center bg-slate-50 rounded-[2rem] overflow-hidden border border-slate-100">
        <span className="text-slate-400 font-medium">Avatar Placeholder</span>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-4">
      <div className="relative w-full aspect-square flex items-center justify-center bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-md group border-4 border-white">
        <img 
          src={imageUrl} 
          alt="AI Generated Persona" 
          className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
        />
        <div className="absolute bottom-0 left-0 w-full bg-gradient-to-t from-black/80 via-black/40 to-transparent p-6">
          <span className="text-white text-[10px] font-bold px-2 py-1 bg-white/20 backdrop-blur-md rounded-full border border-white/10 uppercase tracking-wider">
            Nano Banana Pro
          </span>
        </div>
      </div>
      
      {/* Exposed Prompt for Copy-Paste */}
      {prompt && (
        <div className="bg-slate-50 p-5 rounded-3xl border border-slate-100 relative group transition-colors hover:bg-slate-100 hover:border-slate-200">
          <div className="flex justify-between items-center mb-3">
            <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">{copyLabel}</span>
            <button 
              onClick={handleCopy}
              className="text-indigo-600 hover:text-indigo-800 transition-colors bg-white p-1.5 rounded-full shadow-sm"
              title="Copy Prompt"
            >
              {copied ? <CheckCircle className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
            </button>
          </div>
          <p className="text-xs text-slate-500 font-mono leading-relaxed line-clamp-2 hover:line-clamp-none transition-all cursor-text selection:bg-indigo-100">
            {prompt}
          </p>
        </div>
      )}
    </div>
  );
};

export default AvatarSystem;