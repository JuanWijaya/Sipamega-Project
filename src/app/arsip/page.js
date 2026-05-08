'use client';
import { useEffect, useState } from 'react';
import AppLayout from '@/components/AppLayout';
import ArsipTable from '@/components/ArsipTable';
import { FolderOpen } from 'lucide-react';

export default function ArsipPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/arsip')
      .then(r => r.json())
      .then(d => { setData(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <AppLayout title="Semua Arsip">
      <div className="card">
        <div className="flex items-center gap-2 mb-6">
          <FolderOpen className="w-5 h-5 text-primary-500" /> 
          <h2 className="font-display font-bold text-primary-800">Semua Arsip</h2>
          <span className="ml-auto text-xs text-primary-400 bg-primary-50 border border-primary-100 px-2.5 py-1 rounded-full">
            {data.length} dokumen
          </span>
        </div>
        <ArsipTable data={data} loading={loading} /> 
      </div>
    </AppLayout>
  ); 
}
