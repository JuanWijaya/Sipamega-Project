'use client';
import { useState } from 'react';
import {
  Search, ExternalLink, FileText, ChevronLeft, ChevronRight,
  Pencil, Trash2, X, Save, Loader2, AlertTriangle
} from 'lucide-react';
import { KATEGORI, JENIS_DOKUMEN } from '@/lib/constants';

function getBadgeClass(jenis) {
  if (jenis === 'Surat Masuk') return 'badge-masuk';
  if (jenis === 'Surat Keluar') return 'badge-keluar';
  return 'badge-induk';
}

const PAGE_SIZE = 10;

// Modal Edit
function EditModal({ item, onClose, onSaved }) {
  const jenisValue = {
    'Surat Masuk': 'surat_masuk',
    'Surat Keluar': 'surat_keluar',
    'Data Induk': 'data_induk',
  }[item.jenisDokumen] || 'surat_masuk';

  const [form, setForm] = useState({
    jenisDokumen: jenisValue,
    kategori: item.kategori,
    noDokumen: item.noDokumen,
    kode: item.kode === '-' ? '' : item.kode,
    perihal: item.perihal,
    dariKepada: item.dariKepada,
    tanggalDokumen: item.tanggalDokumen,
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const setField = (k, v) => setForm(p => ({ ...p, [k]: v }));

  const handleSave = async () => {
    if (!form.jenisDokumen || !form.kategori || !form.noDokumen || !form.perihal || !form.dariKepada || !form.tanggalDokumen) {
      setError('Semua field wajib diisi.'); return;
    }
    setLoading(true); setError('');
    try {
      const res = await fetch(`/api/arsip/${item.id}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) { onSaved(); onClose(); }
      else setError(data.message || 'Gagal menyimpan.');
    } catch { setError('Terjadi kesalahan.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto animate-slide-up">
        <div className="flex items-center justify-between p-6 border-b border-primary-100">
          <h3 className="font-display font-bold text-primary-800">Edit Data Surat</h3>
          <button onClick={onClose} className="w-8 h-8 flex items-center justify-center rounded-xl hover:bg-primary-50 text-primary-400">
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-6 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Jenis Dokumen</label>
              <select value={form.jenisDokumen} onChange={e => setField('jenisDokumen', e.target.value)} className="input-field">
                {JENIS_DOKUMEN.map(j => <option key={j.value} value={j.value}>{j.label}</option>)}
              </select>
            </div>
            <div>
              <label className="label">Kategori</label>
              <select value={form.kategori} onChange={e => setField('kategori', e.target.value)} className="input-field">
                <option value="">-- Pilih --</option>
                {KATEGORI.map(k => <option key={k.value} value={k.label}>{k.label}</option>)}
              </select>
            </div>
            <div>
              <label className="label">No. Dokumen</label>
              <input type="text" value={form.noDokumen} onChange={e => setField('noDokumen', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label">Kode</label>
              <input type="text" value={form.kode} onChange={e => setField('kode', e.target.value)} placeholder="Opsional" className="input-field" />
            </div>
          </div>
          <div>
            <label className="label">Perihal</label>
            <input type="text" value={form.perihal} onChange={e => setField('perihal', e.target.value)} className="input-field" />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="label">Dari / Kepada</label>
              <input type="text" value={form.dariKepada} onChange={e => setField('dariKepada', e.target.value)} className="input-field" />
            </div>
            <div>
              <label className="label">Tanggal Dokumen</label>
              <input type="date" value={form.tanggalDokumen} onChange={e => setField('tanggalDokumen', e.target.value)} className="input-field" />
            </div>
          </div>

          {error && (
            <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
              <AlertTriangle className="w-4 h-4 text-red-500 flex-shrink-0" />
              <p className="text-red-600 text-sm">{error}</p>
            </div>
          )}
        </div>

        <div className="flex gap-3 justify-end p-6 border-t border-primary-100">
          <button onClick={onClose} className="btn-secondary">Batal</button>
          <button onClick={handleSave} disabled={loading} className="btn-primary flex items-center gap-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
            Simpan
          </button>
        </div>
      </div>
    </div>
  );
}

// Modal Konfirmasi Hapus
function DeleteModal({ item, onClose, onDeleted }) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const handleDelete = async () => {
    setLoading(true); setError('');
    try {
      const res = await fetch(`/api/arsip/${item.id}`, { method: 'DELETE' });
      const data = await res.json();
      if (res.ok) { onDeleted(); onClose(); }
      else setError(data.message || 'Gagal menghapus.');
    } catch { setError('Terjadi kesalahan.'); }
    finally { setLoading(false); }
  };

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-slide-up">
        <div className="p-6 text-center">
          <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trash2 className="w-7 h-7 text-red-500" />
          </div>
          <h3 className="font-display font-bold text-primary-800 text-lg mb-2">Hapus Dokumen?</h3>
          <p className="text-primary-500 text-sm mb-1">Dokumen berikut akan dihapus permanen:</p>
          <p className="text-primary-800 font-semibold text-sm bg-primary-50 rounded-xl px-4 py-2 mb-4">{item.perihal}</p>
          <p className="text-red-500 text-xs">⚠️ File dan data tidak dapat dipulihkan.</p>

          {error && <p className="text-red-500 text-sm mt-3">{error}</p>}
        </div>
        <div className="flex gap-3 p-6 pt-0">
          <button onClick={onClose} className="btn-secondary flex-1">Batal</button>
          <button onClick={handleDelete} disabled={loading} className="btn-danger flex-1 flex items-center justify-center gap-2">
            {loading ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
            Hapus
          </button>
        </div>
      </div>
    </div>
  );
}

export default function ArsipTable({ data, loading, onRefresh }) {
  const [search, setSearch] = useState('');
  const [filterKategori, setFilterKategori] = useState('');
  const [page, setPage] = useState(1);
  const [editItem, setEditItem] = useState(null);
  const [deleteItem, setDeleteItem] = useState(null);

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
      {/* Edit Modal */}
      {editItem && (
        <EditModal
          item={editItem}
          onClose={() => setEditItem(null)}
          onSaved={() => { onRefresh(); setEditItem(null); }}
        />
      )}

      {/* Delete Modal */}
      {deleteItem && (
        <DeleteModal
          item={deleteItem}
          onClose={() => setDeleteItem(null)}
          onDeleted={() => { onRefresh(); setDeleteItem(null); }}
        />
      )}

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
                  <th className="text-center px-4 py-3 text-xs font-bold text-primary-500 uppercase tracking-wider">Aksi</th>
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
                    <td className="px-4 py-3">
                      <div className="flex items-center justify-center gap-1">
                        {/* Lihat File */}
                        {item.linkFile && (
                          <a href={item.linkFile} target="_blank" rel="noopener noreferrer"
                            title="Lihat File"
                            className="w-8 h-8 flex items-center justify-center bg-primary-100 hover:bg-primary-200 text-primary-600 rounded-lg transition-colors">
                            <ExternalLink className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {/* Edit */}
                        <button
                          onClick={() => setEditItem(item)}
                          title="Edit"
                          className="w-8 h-8 flex items-center justify-center bg-blue-50 hover:bg-blue-100 text-blue-600 rounded-lg transition-colors">
                          <Pencil className="w-3.5 h-3.5" />
                        </button>
                        {/* Hapus */}
                        <button
                          onClick={() => setDeleteItem(item)}
                          title="Hapus"
                          className="w-8 h-8 flex items-center justify-center bg-red-50 hover:bg-red-100 text-red-500 rounded-lg transition-colors">
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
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