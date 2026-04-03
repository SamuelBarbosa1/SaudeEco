import React, { useState, useRef } from 'react';
import { Camera, Send, CheckCircle2, AlertCircle, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

interface ReportFormProps {
  onSave: (report: { description: string; category: 'Esgoto' | 'Água' | 'Lixo'; photo: string | null }) => void;
}

const CATEGORIES = ['Água', 'Esgoto', 'Lixo'] as const;
type Category = typeof CATEGORIES[number];

const CATEGORY_LABELS: Record<Category, string> = {
  'Água': 'Falta d\'água',
  'Esgoto': 'Esgoto a céu aberto',
  'Lixo': 'Descarte irregular',
};

export const ReportForm: React.FC<ReportFormProps> = ({ onSave }) => {
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState<Category>('Água');
  const [photo, setPhoto] = useState<string | null>(null);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) {
        setError('A imagem deve ter no máximo 2MB.');
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        setPhoto(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!description.trim()) {
      setError('Por favor, descreva a ocorrência.');
      return;
    }
    
    // Prevent double submissions while success is showing
    if (showSuccess) return;

    onSave({ description, category, photo });
    setShowSuccess(true);
    
    setTimeout(() => {
      setDescription('');
      setCategory('Água');
      setPhoto(null);
      setShowSuccess(false);
      // Clean up the native input so the same file can be uploaded again if needed
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }, 3000);
  };

  return (
    <div className="relative max-w-xl">
      <form onSubmit={handleSubmit} className="space-y-5">
        {/* Category */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Categoria</label>
          <div className="flex gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-all border ${
                  category === cat
                    ? 'bg-ods6 text-white border-ods6'
                    : 'bg-white text-slate-600 border-slate-200 hover:border-slate-300'
                }`}
              >
                {CATEGORY_LABELS[cat]}
              </button>
            ))}
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">Descrição</label>
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            placeholder="Descreva o que está acontecendo, endereço aproximado, etc."
            rows={4}
            className="form-input resize-none"
          />
        </div>

        {/* Photo */}
        <div>
          <label className="block text-sm font-medium text-slate-700 mb-2">
            Foto <span className="text-slate-400 font-normal">(opcional)</span>
          </label>
          {!photo ? (
            <label className="flex items-center gap-3 px-4 py-3 border border-dashed border-slate-200 rounded-lg bg-white cursor-pointer hover:border-ods6 hover:bg-slate-50 transition-all">
              <Camera className="w-4 h-4 text-slate-400" />
              <span className="text-sm text-slate-400">Clique para anexar (PNG/JPG, max. 2MB)</span>
              <input ref={fileInputRef} type="file" className="hidden" accept="image/*" onChange={handleFileChange} />
            </label>
          ) : (
            <div className="relative w-full h-40 rounded-lg overflow-hidden border border-slate-100">
              <img src={photo} alt="Preview" className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => {
                  setPhoto(null);
                  if (fileInputRef.current) fileInputRef.current.value = '';
                }}
                className="absolute top-2 right-2 p-1 bg-black/40 text-white rounded-full hover:bg-black/60 transition-colors"
              >
                <X size={14} />
              </button>
            </div>
          )}
        </div>

        {/* Error */}
        {error && (
          <div className="flex items-center gap-2 text-sm text-red-600">
            <AlertCircle size={14} />
            <span>{error}</span>
          </div>
        )}

        {/* Submit */}
        <button type="submit" className="btn-primary flex items-center gap-2">
          <Send size={14} />
          Enviar denúncia
        </button>
      </form>

      {/* Success overlay */}
      <AnimatePresence>
        {showSuccess && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="absolute inset-0 bg-white/95 flex flex-col items-center justify-center gap-3 rounded-lg"
          >
            <CheckCircle2 className="w-10 h-10 text-ods6" />
            <div className="text-center">
              <p className="font-semibold text-slate-900">Denúncia enviada</p>
              <p className="text-sm text-slate-500 mt-1">Registrada com sucesso.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
