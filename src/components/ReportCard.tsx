import React, { useState } from 'react';
import { Calendar, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import type { Report } from '../hooks/useReports';

interface ReportCardProps {
  report: Report;
}

const CATEGORY_COLORS: Record<string, string> = {
  'Água': 'bg-blue-50 text-blue-600',
  'Esgoto': 'bg-amber-50 text-amber-600',
  'Lixo': 'bg-green-50 text-green-700',
};

export const ReportCard: React.FC<ReportCardProps> = ({ report }) => {
  const [isImageOpen, setIsImageOpen] = useState(false);

  const formatDate = (isoString: string) =>
    new Date(isoString).toLocaleDateString('pt-BR', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

  return (
    <>
      <div className="bg-white border border-slate-100 rounded-xl overflow-hidden hover:border-slate-200 transition-colors">
        {report.photo && (
          <div 
            className="w-full h-36 overflow-hidden cursor-pointer relative group"
            onClick={() => setIsImageOpen(true)}
          >
            <img src={report.photo} alt="Evidência" className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105" />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors flex items-center justify-center">
              <span className="opacity-0 group-hover:opacity-100 text-white font-medium text-xs bg-black/50 px-2 py-1 rounded backdrop-blur-sm transition-opacity">Ver foto expandida</span>
            </div>
          </div>
        )}

        <div className="p-4 space-y-3">
          <div className="flex items-center justify-between">
            <span className={`text-xs font-medium px-2 py-0.5 rounded-full ${CATEGORY_COLORS[report.category] ?? 'bg-slate-50 text-slate-600'}`}>
              {report.category}
            </span>
            <span className="text-xs text-slate-400 font-mono">{report.protocol}</span>
          </div>

          <p className="text-sm text-slate-700 leading-relaxed line-clamp-3">
            {report.description}
          </p>

          <div className="flex items-center gap-1.5 text-xs text-slate-400 pt-1 border-t border-slate-50">
            <Calendar size={11} />
            <span>{formatDate(report.createdAt)}</span>
            <span className="ml-auto px-2 py-0.5 rounded-full bg-amber-50 text-amber-600 text-[11px] font-medium">
              {report.status}
            </span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {isImageOpen && report.photo && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/60 backdrop-blur-sm p-4 sm:p-8"
            onClick={() => setIsImageOpen(false)}
          >
            <button 
              className="absolute top-4 right-4 sm:top-6 sm:right-6 p-2 bg-black/50 text-white rounded-full hover:bg-black/80 transition-colors"
              onClick={() => setIsImageOpen(false)}
            >
              <X size={24} />
            </button>
            <motion.img 
              initial={{ scale: 0.95 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.95 }}
              src={report.photo} 
              alt="Evidência Expandida" 
              className="max-w-full max-h-[90vh] object-contain rounded-lg shadow-2xl"
              onClick={(e) => e.stopPropagation()} 
            />
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
