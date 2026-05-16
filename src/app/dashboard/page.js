'use client';
import { useEffect, useState } from 'react';
import Image from 'next/image';
import AppLayout from '@/components/AppLayout';
import { FileArchive, ArrowDownToLine, ArrowUpFromLine, Layers, Clock, ExternalLink } from 'lucide-react';

function StatCard({ icon: Icon, label, value, color, bgColor }) {
  return (
    <div className="card flex items-center gap-4">
      <div className={`w-12 h-12 ${bgColor} rounded-2xl flex items-center justify-center flex-shrink-0`}>
        <Icon className={`w-6 h-6 ${color}`} />
      </div>
      <div>
        <p className="text-primary-400 text-xs font-medium">{label}</p>
        <p className="font-display font-extrabold text-primary-900 text-2xl">{value}</p>
      </div>
    </div>
  );
}

function getBadgeClass(jenis) {
  if (jenis === 'Surat Masuk') return 'badge-masuk';
  if (jenis === 'Surat Keluar') return 'badge-keluar';
  return 'badge-induk';
}

export default function DashboardPage() {
  const [arsip, setArsip] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('/api/arsip')
      .then(r => r.json())
      .then(d => { setArsip(d.data || []); setLoading(false); })
      .catch(() => setLoading(false));
  }, []);

  const totalMasuk = arsip.filter(a => a.jenisDokumen === 'Surat Masuk').length;
  const totalKeluar = arsip.filter(a => a.jenisDokumen === 'Surat Keluar').length;
  const totalArsip = arsip.length;

  const riwayat = arsip.slice(0, 5);

  return (
    <AppLayout title="Dashboard">
      {/* Welcome Banner */}
      <div className="bg-gradient-to-r from-primary-600 to-primary-500 rounded-2xl p-6 mb-6 text-white relative overflow-hidden">
        <div className="absolute right-4 top-1/2 -translate-y-1/2 opacity-20">
          <Image src="/logo.png" alt="" width={120} height={120} />
        </div>
        <div className="relative z-10">
          <p className="text-primary-100 text-sm font-medium mb-1">Selamat Datang di</p>
          <h2 className="font-display font-extrabold text-2xl mb-1">SIPAMEGA</h2>
          <p className="text-primary-100 text-sm">Sistem e-Arsip Berbasis Web — Desa Megaluh</p>
        </div>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-6">
        <StatCard icon={ArrowDownToLine} label="Total Surat Masuk" value={loading ? '...' : totalMasuk} color="text-blue-600" bgColor="bg-blue-100" />
        <StatCard icon={ArrowUpFromLine} label="Total Surat Keluar" value={loading ? '...' : totalKeluar} color="text-orange-600" bgColor="bg-orange-100" />
        <StatCard icon={Layers} label="Total Semua Arsip" value={loading ? '...' : totalArsip} color="text-primary-600" bgColor="bg-primary-100" />
      </div>

      {/* Riwayat Aktivitas */}
      <div className="card">
        <div className="flex items-center gap-2 mb-4">
          <Clock className="w-4 h-4 text-primary-400" />
          <h3 className="font-display font-bold text-primary-800 text-sm">Aktivitas Terbaru</h3>
        </div>

        {loading ? (
          <div className="space-y-3">
            {[1,2,3].map(i => (
              <div key={i} className="h-14 bg-primary-50 rounded-xl animate-pulse" />
            ))}
          </div>
        ) : riwayat.length === 0 ? (
          <div className="text-center py-12">
            <FileArchive className="w-10 h-10 text-primary-200 mx-auto mb-3" />
            <p className="text-primary-400 text-sm">Belum ada arsip yang diunggah.</p>
          </div>
        ) : (
          <div className="space-y-2">
            {riwayat.map(item => (
              <div key={item.id} className="flex items-center gap-3 p-3 rounded-xl hover:bg-primary-50 transition-colors group">
                <div className="w-9 h-9 bg-primary-100 rounded-xl flex items-center justify-center flex-shrink-0">
                  <FileArchive className="w-4 h-4 text-primary-500" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-0.5">
                    <span className={getBadgeClass(item.jenisDokumen)}>{item.jenisDokumen}</span>
                    <span className="text-xs text-primary-400">{item.kategori}</span>
                  </div>
                  <p className="text-primary-800 text-sm font-medium truncate">{item.perihal}</p>
                  <p className="text-primary-400 text-xs">No. {item.noDokumen} • {item.tanggalUpload} • oleh {item.uploadedBy}</p>
                </div>
                {item.linkDrive && (
                  <a
                    href={item.linkDrive}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  >
                    <ExternalLink className="w-4 h-4 text-primary-400 hover:text-primary-600" />
                  </a>
                )}
              </div>
            ))}
          </div>
        )}
      </div>
    </AppLayout>
  );
}
