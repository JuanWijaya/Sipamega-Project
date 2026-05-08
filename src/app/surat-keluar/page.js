'use client';
import { useEffect, useState } from 'react';
import AppLayout from '@/components/AppLayout';
import ArsipTable from '@/components/ArsipTable';
import { ArrowUpFromLine } from 'lucide-react';

export default function SuratKeluarPage() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/arsip?jenis=Surat Keluar')
      .then(r => r.json())
      .then(d => { setData(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  return (
    <AppLayout title="Surat Keluar">
      <div className="card">
        <div className="flex items-center gap-2 mb-6">
          <ArrowUpFromLine className="w-5 h-5 text-orange-500" />
          <h2 className="font-display font-bold text-primary-800">Surat Keluar</h2>
          <span className="ml-auto text-xs text-orange-600 bg-orange-50 border border-orange-100 px-2.5 py-1 rounded-full">
            {data.length} surat
          </span>
        </div>
        <ArsipTable data={data} loading={loading} />
      </div>
    </AppLayout>
  );
}
