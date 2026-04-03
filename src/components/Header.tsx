import React from 'react';
import { Droplet, ShieldCheck } from 'lucide-react';

export const Header: React.FC = () => {
  return (
    <header className="w-full bg-white/80 backdrop-blur-md sticky top-0 z-50 border-b border-slate-100/80 px-6 py-4 shadow-sm">
      <div className="max-w-5xl mx-auto flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <Droplet className="w-5 h-5 text-ods6" />
          <h1 className="text-base font-semibold text-slate-900 tracking-tight">
            Saúde<span className="text-ods6">Eco</span>
          </h1>
        </div>

        <nav className="flex items-center gap-6">
          <div className="hidden md:flex items-center gap-1.5 text-slate-400">
            <ShieldCheck size={13} />
            <span className="text-xs">LGPD Safe</span>
          </div>
          <a href="#denunciar" className="text-sm text-slate-600 hover:text-slate-900 transition-colors font-medium">
            Denunciar
          </a>
          <a href="#mural" className="text-sm text-slate-600 hover:text-slate-900 transition-colors font-medium">
            Mural
          </a>
        </nav>
      </div>
    </header>
  );
};
