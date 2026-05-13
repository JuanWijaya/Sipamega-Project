'use client';
import { useEffect, useState, useCallback } from 'react';
import AppLayout from '@/components/AppLayout';
import ArsipTable from '@/components/ArsipTable';
import { ArrowDownToLine, RefreshCw } from 'lucide-react';

export default function SuratMasukPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(() => {
    setLoading(true);
    fetch('/api/arsip?jenis=Surat Masuk')
      .then(r => r.json())
      .then(d => { setData(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  useEffect(() => { fetchData(); }, [fetchData]);

  return (
    <AppLayout title="Surat Masuk">
      <div className="card">
        <div className="flex items-center gap-2 mb-6">
          <ArrowDownToLine className="w-5 h-5 text-blue-500" />
          <h2 className="font-display font-bold text-primary-800">Surat Masuk</h2>
          <span className="ml-auto text-xs text-blue-600 bg-blue-50 border border-blue-100 px-2.5 py-1 rounded-full">
            {data.length} surat
          </span>
          <button onClick={fetchData} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-primary-50 text-primary-400 border border-primary-100 transition-colors">
            <RefreshCw className="w-3.5 h-3.5" />
          </button>
        </div>
        <ArsipTable data={data} loading={loading} onRefresh={fetchData} />
      </div>
    </AppLayout>
  );
}