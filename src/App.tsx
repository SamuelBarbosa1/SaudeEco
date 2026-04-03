import { Droplet, ShieldCheck } from 'lucide-react';
import { Header } from './components/Header';
import { ReportForm } from './components/ReportForm';
import { ReportMural } from './components/ReportMural';
import { useReports } from './hooks/useReports';

function App() {
  const { reports, saveReport, clearReports } = useReports();

  return (
    <div className="min-h-screen flex flex-col bg-slate-50">
      <Header />

      <main className="flex-1 w-full bg-white">
        {/* Hero */}
        <section className="w-full max-w-5xl mx-auto px-6 pt-24 pb-28 relative">
          <div className="absolute top-0 right-0 -m-32 w-[40rem] h-[40rem] bg-ods6/5 rounded-full blur-3xl pointer-events-none" />
          <div className="max-w-2xl relative z-10">
            <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-ods6/10 rounded-full mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-ods6" />
              <span className="text-xs font-semibold tracking-wide text-ods6 uppercase">ODS 6 — Água e Saneamento</span>
            </div>

            <h2 className="text-4xl md:text-5xl font-bold text-slate-900 leading-[1.1] tracking-tight mb-5">
              Reflita sobre o <span className="text-ods6">saneamento</span> da sua cidade
            </h2>

            <p className="text-lg text-slate-500 leading-relaxed mb-10 max-w-xl font-light">
              Denúncias anônimas sobre falta d'água, vazamento de esgoto e descarte irregular de lixo. Sua voz sem coleta de dados pessoais.
            </p>

            <div className="flex items-center gap-4">
              <a href="#denunciar" className="btn-primary">
                Fazer denúncia
              </a>
              <a href="#mural" className="btn-secondary">
                Ver o mural
              </a>
            </div>
          </div>
        </section>

        {/* Gray section wrapper for contrast */}
        <div className="w-full bg-slate-50/80 border-t border-slate-100/60">
          {/* Form */}
          <section id="denunciar" className="w-full max-w-5xl mx-auto px-6 py-20">
            <div className="mb-10">
              <h2 className="text-xl font-bold text-slate-800 tracking-tight">Nova denúncia</h2>
              <p className="text-slate-500 mt-1.5">Sua privacidade é garantida. Nenhum dado pessoal é vinculado à ocorrência.</p>
            </div>
            <div className="bg-white p-6 sm:p-8 rounded-2xl shadow-sm border border-slate-100">
              <ReportForm onSave={saveReport} />
            </div>
          </section>
        </div>

        {/* Divider over white */}
        <div className="w-full bg-white border-t border-slate-100/60">
          {/* Mural */}
          <section id="mural" className="w-full max-w-5xl mx-auto px-6 py-20 relative">
            <div className="absolute bottom-0 left-0 -m-32 w-[30rem] h-[30rem] bg-ods6-accent/5 rounded-full blur-3xl pointer-events-none" />
            <div className="relative z-10">
              <ReportMural reports={reports} onClear={clearReports} />
            </div>
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-slate-100 py-8 px-6 bg-white">
        <div className="max-w-5xl mx-auto flex flex-col gap-6">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-2 text-slate-500">
              <Droplet size={14} className="text-ods6" />
              <span className="text-sm font-medium text-slate-700">SaúdeEco</span>
              <span className="text-xs text-slate-400">— ODS 6</span>
            </div>

            <div className="flex items-center gap-1.5 text-slate-400">
              <ShieldCheck size={13} />
              <span className="text-xs">Conforme LGPD · Sem cookies de rastreamento</span>
            </div>

            <p className="text-xs text-slate-400">© 2026 SaúdeEco</p>
          </div>

          <div className="text-center pt-4 border-t border-slate-50">
            <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold">
              Projeto acadêmico de extensão universitária · Sem fins lucrativos
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
