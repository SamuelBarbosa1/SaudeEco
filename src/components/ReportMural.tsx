import React from 'react';
import { Search, Droplets, Trash2, Home } from 'lucide-react';
import type { Report } from '../hooks/useReports';
import { ReportCard } from './ReportCard';

interface ReportMuralProps {
  reports: Report[];
  onClear: () => void;
}

const FILTERS = [
  { id: 'Tudo', icon: Search },
  { id: 'Água', icon: Droplets },
  { id: 'Esgoto', icon: Home },
  { id: 'Lixo', icon: Trash2 },
] as const;

type Filter = typeof FILTERS[number]['id'];

export const ReportMural: React.FC<ReportMuralProps> = ({ reports, onClear }) => {
  const [filter, setFilter] = React.useState<Filter>('Tudo');

  const filtered = reports.filter(r => filter === 'Tudo' || r.category === filter);

  return (
    <div>
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <div className="flex items-center gap-4">
            <h2 className="text-xl font-bold text-slate-800 tracking-tight">Mural de denúncias</h2>
            {reports.length > 0 && (
              <button 
                onClick={() => {
                  if (confirm('Tem certeza que deseja apagar todas as denúncias de teste?')) {
                    onClear();
                  }
                }}
                className="text-xs text-red-500 hover:text-red-700 font-medium px-2 py-1 bg-red-50 hover:bg-red-100 rounded-md transition-colors"
              >
                Limpar dados
              </button>
            )}
          </div>
          <p className="text-sm text-slate-500 mt-1">Acompanhe as ocorrências na sua região</p>
        </div>

        <div className="flex items-center flex-wrap gap-2">
          {FILTERS.map(({ id, icon: Icon }) => (
            <button
              key={id}
              onClick={() => setFilter(id)}
              className={`flex items-center gap-1.5 px-3 py-2 rounded-xl text-xs font-semibold transition-all shadow-sm ${
                filter === id
                  ? 'bg-slate-900 text-white shadow-md'
                  : 'bg-white text-slate-600 border border-slate-200 hover:border-slate-300 hover:bg-slate-50'
              }`}
            >
              <Icon size={14} className={filter === id ? 'text-white' : 'text-slate-400'} />
              {id}
            </button>
          ))}
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="flex flex-col items-center justify-center py-24 text-center bg-white border border-slate-100 rounded-2xl shadow-sm">
          <div className="bg-slate-50 text-slate-300 p-4 rounded-full mb-4">
            <Search size={32} />
          </div>
          <p className="text-slate-600 font-medium">Nenhuma ocorrência encontrada{filter !== 'Tudo' ? ` para ${filter}` : ''}</p>
          <p className="text-sm text-slate-400 mt-1">Seja o primeiro a reportar um problema e ajudar sua comunidade.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filtered.map((report) => (
            <ReportCard key={report.id} report={report} />
          ))}
        </div>
      )}
    </div>
  );
};
