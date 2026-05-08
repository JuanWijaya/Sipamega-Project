'use client';
import { useState } from 'react';
import { Search, ExternalLink, FileText, ChevronLeft, ChevronRight } from 'lucide-react';
import { KATEGORI } from '@/lib/constants';

function getBadgeClass(jenis) {
  if (jenis === 'Surat Masuk') return 'badge-masuk';
  if (jenis === 'Surat Keluar') return 'badge-keluar';
  return 'badge-induk';
}

const PAGE_SIZE = 10;

export default function ArsipTable({ data, loading }) {
  const [search, setSearch] = useState('');
  const [filterKategori, setFilterKategori] = useState('');
  const [page, setPage] = useState(1);

  const filtered = data.filter(item => {
    const q = search.toLowerCase();
    const matchSearch = !q || (
      item.perihal?.toLowerCase().includes(q) ||
      item.noDokumen?.toLowerCase().includes(q) ||
      item.dariKepada?.toLowerCase().includes(q) ||
      item.namaFile?.toLowerCase().includes(q)
    );
    const matchKategori = !filterKategori || item.kategori === filterKategori;
    return matchSearch && matchKategori;
  });

  const totalPages = Math.ceil(filtered.length / PAGE_SIZE);
  const paginated = filtered.slice((page - 1) * PAGE_SIZE, page * PAGE_SIZE);

  const handleSearch = (val) => { setSearch(val); setPage(1); };
  const handleKategori = (val) => { setFilterKategori(val); setPage(1); };

  return (
    <div>
      {/* Filters */}
      <div className="flex flex-col sm:flex-row gap-3 mb-4">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-primary-300" />
          <input
            type="text"
            placeholder="Cari perihal, no. dokumen, dari/kepada..."
            value={search}
            onChange={e => handleSearch(e.target.value)}
            className="input-field pl-9"
          />
        </div>
        <select value={filterKategori} onChange={e => handleKategori(e.target.value)} className="input-field sm:w-44">
          <option value="">Semua Kategori</option>
          {KATEGORI.map(k => <option key={k.value} value={k.label}>{k.label}</option>)}
        </select>
      </div>

      {/* Table */}
      {loading ? (
        <div className="space-y-2">
          {[1,2,3,4,5].map(i => <div key={i} className="h-12 bg-primary-50 rounded-xl animate-pulse" />)}
        </div>
      ) : paginated.length === 0 ? (
        <div className="text-center py-16">
          <FileText className="w-10 h-10 text-primary-200 mx-auto mb-3" />
          <p className="text-primary-400 text-sm">Tidak ada data ditemukan.</p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto rounded-xl border border-primary-100">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-primary-50 border-b border-primary-100">
                  <th className="text-left px-4 py-3 text-xs font-bold text-primary-500 uppercase tracking-wider">Jenis</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-primary-500 uppercase tracking-wider">No. Dokumen</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-primary-500 uppercase tracking-wider">Perihal</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-primary-500 uppercase tracking-wider hidden md:table-cell">Kategori</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-primary-500 uppercase tracking-wider hidden lg:table-cell">Dari / Kepada</th>
                  <th className="text-left px-4 py-3 text-xs font-bold text-primary-500 uppercase tracking-wider hidden lg:table-cell">Tanggal</th>
                  <th className="text-center px-4 py-3 text-xs font-bold text-primary-500 uppercase tracking-wider">File</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-primary-50">
                {paginated.map(item => (
                  <tr key={item.id} className="hover:bg-primary-50 transition-colors">
                    <td className="px-4 py-3">
                      <span className={getBadgeClass(item.jenisDokumen)}>{item.jenisDokumen}</span>
                    </td>
                    <td className="px-4 py-3 text-primary-700 font-mono text-xs">{item.noDokumen}</td>
                    <td className="px-4 py-3 text-primary-800 font-medium max-w-xs">
                      <span className="truncate block">{item.perihal}</span>
                    </td>
                    <td className="px-4 py-3 text-primary-500 text-xs hidden md:table-cell">{item.kategori}</td>
                    <td className="px-4 py-3 text-primary-500 text-xs hidden lg:table-cell">{item.dariKepada}</td>
                    <td className="px-4 py-3 text-primary-500 text-xs hidden lg:table-cell">{item.tanggalDokumen}</td>
                    <td className="px-4 py-3 text-center">
                      {item.linkDrive ? (
                        <a href={item.linkDrive} target="_blank" rel="noopener noreferrer"
                          className="inline-flex items-center justify-center w-8 h-8 bg-primary-100 hover:bg-primary-200 text-primary-600 rounded-lg transition-colors">
                          <ExternalLink className="w-3.5 h-3.5" />
                        </a>
                      ) : (
                        <span className="text-primary-200 text-xs">—</span>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between mt-4">
              <p className="text-primary-400 text-xs">
                Menampilkan {(page-1)*PAGE_SIZE+1}–{Math.min(page*PAGE_SIZE, filtered.length)} dari {filtered.length} data
              </p>
              <div className="flex gap-1">
                <button onClick={() => setPage(p => Math.max(1, p-1))} disabled={page === 1}
                  className="w-8 h-8 rounded-lg border border-primary-200 flex items-center justify-center text-primary-500 hover:bg-primary-50 disabled:opacity-40 transition-colors">
                  <ChevronLeft className="w-4 h-4" />
                </button>
                {Array.from({ length: totalPages }, (_, i) => i+1).map(p => (
                  <button key={p} onClick={() => setPage(p)}
                    className={`w-8 h-8 rounded-lg text-xs font-semibold transition-colors ${p === page ? 'bg-primary-700 text-white' : 'border border-primary-200 text-primary-500 hover:bg-primary-50'}`}>
                    {p}
                  </button>
                ))}
                <button onClick={() => setPage(p => Math.min(totalPages, p+1))} disabled={page === totalPages}
                  className="w-8 h-8 rounded-lg border border-primary-200 flex items-center justify-center text-primary-500 hover:bg-primary-50 disabled:opacity-40 transition-colors">
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          )}
        </>
      )}
    </div>
  );
}
