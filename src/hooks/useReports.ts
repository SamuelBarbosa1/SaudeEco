import { useState, useEffect } from 'react';

export interface Report {
  id: string;
  protocol: string;
  description: string;
  category: 'Esgoto' | 'Água' | 'Lixo';
  photo: string | null; // Base64 string
  status: 'Pendente';
  createdAt: string;
}

export const useReports = () => {
  const [reports, setReports] = useState<Report[]>([]);

  useEffect(() => {
    const saved = localStorage.getItem('saudeeco_reports');
    if (saved) {
      try {
        setReports(JSON.parse(saved));
      } catch (e) {
        console.error('Error loading reports', e);
      }
    }
  }, []);

  const saveReport = (reportData: Omit<Report, 'id' | 'protocol' | 'status' | 'createdAt'>) => {
    const newReport: Report = {
      ...reportData,
      id: crypto.randomUUID(),
      protocol: `SE-${Math.random().toString(36).substring(2, 8).toUpperCase()}`,
      status: 'Pendente',
      createdAt: new Date().toISOString(),
    };

    const updatedReports = [newReport, ...reports];
    setReports(updatedReports);
    localStorage.setItem('saudeeco_reports', JSON.stringify(updatedReports));
    return newReport;
  };

  const clearReports = () => {
    setReports([]);
    localStorage.removeItem('saudeeco_reports');
  };

  return { reports, saveReport, clearReports };
};
