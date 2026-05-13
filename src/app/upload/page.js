'use client';
import { useState, useRef } from 'react';
import { useRouter } from 'next/navigation';
import AppLayout from '@/components/AppLayout';
import { JENIS_DOKUMEN, KATEGORI } from '@/lib/constants';
import {
  Upload, FileText, CheckCircle, AlertCircle, X,
  CloudUpload, ArrowLeft, ArrowRight, Loader2, FileArchive
} from 'lucide-react';

const STEPS = ['Isi Formulir', 'Verifikasi', 'Selesai'];

function StepIndicator({ current }) {
  return (
    <div className="flex items-center gap-2 mb-8">
      {STEPS.map((label, i) => (
        <div key={i} className="flex items-center gap-2">
          <div className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold transition-all ${
            i < current ? 'bg-primary-600 text-white' :
            i === current ? 'bg-primary-700 text-white ring-4 ring-primary-100' :
            'bg-primary-100 text-primary-400'
          }`}>
            {i < current ? <CheckCircle className="w-4 h-4" /> : i + 1}
          </div>
          <span className={`text-xs font-medium hidden sm:block ${i === current ? 'text-primary-700' : 'text-primary-400'}`}>
            {label}
          </span>
          {i < STEPS.length - 1 && (
            <div className={`w-8 h-0.5 mx-1 ${i < current ? 'bg-primary-600' : 'bg-primary-100'}`} />
          )}
        </div>
      ))}
    </div>
  );
}

export default function UploadPage() {
  const router = useRouter();
  const fileInputRef = useRef();
  const [step, setStep] = useState(0);
  const [uploading, setUploading] = useState(false);
  const [uploadResult, setUploadResult] = useState(null);
  const [error, setError] = useState('');

  const [form, setForm] = useState({
    file: null,
    jenisDokumen: '',
    kategori: '',
    noDokumen: '',
    kode: '',
    perihal: '',
    dariKepada: '',
    tanggalDokumen: '',
  });

  const setField = (key, val) => setForm(prev => ({ ...prev, [key]: val }));

  const handleFileChange = (e) => {
    const f = e.target.files[0];
    if (f) setField('file', f);
  };

  const handleDrop = (e) => {
    e.preventDefault();
    const f = e.dataTransfer.files[0];
    if (f) setField('file', f);
  };

  const validateForm = () => {
    if (!form.file) return 'File dokumen wajib diunggah.';
    if (!form.jenisDokumen) return 'Jenis dokumen wajib dipilih.';
    if (!form.kategori) return 'Kategori wajib dipilih.';
    if (!form.noDokumen) return 'No. Dokumen wajib diisi.';
    if (!form.perihal) return 'Perihal wajib diisi.';
    if (!form.dariKepada) return 'Dari / Kepada wajib diisi.';
    if (!form.tanggalDokumen) return 'Tanggal wajib diisi.';
    return null;
  };

  const handleNext = () => {
    const err = validateForm();
    if (err) { setError(err); return; }
    setError('');
    setStep(1);
  };

  const handleSubmit = async () => {
    setUploading(true);
    setError('');
    try {
      const fd = new FormData();
      fd.append('file', form.file);
      fd.append('jenisDokumen', form.jenisDokumen);
      fd.append('kategori', form.kategori);
      fd.append('noDokumen', form.noDokumen);
      fd.append('kode', form.kode);
      fd.append('perihal', form.perihal);
      fd.append('dariKepada', form.dariKepada);
      fd.append('tanggalDokumen', form.tanggalDokumen);

      const res = await fetch('/api/upload', { method: 'POST', body: fd });
      const data = await res.json();

      if (res.ok) {
        setUploadResult(data);
        setStep(2);
      } else {
        setError(data.message || 'Gagal mengunggah.');
      }
    } catch {
      setError('Terjadi kesalahan. Coba lagi.');
    } finally {
      setUploading(false);
    }
  };

  const jenisDokumenLabel = JENIS_DOKUMEN.find(j => j.value === form.jenisDokumen)?.label || '-';
  const kategoriLabel = KATEGORI.find(k => k.value === form.kategori)?.label || '-';

  return (
    <AppLayout title="Unggah Surat">
      <div className="max-w-2xl mx-auto">
        <StepIndicator current={step} />

        {/* STEP 0: Form */}
        {step === 0 && (
          <div className="card animate-fade-in">
            <h2 className="font-display font-bold text-primary-800 text-lg mb-6">Formulir Unggah Dokumen</h2>

            <div className="space-y-4">
              {/* File Upload */}
              <div>
                <label className="label">File Dokumen <span className="text-red-500">*</span></label>
                <div
                  onClick={() => fileInputRef.current.click()}
                  onDrop={handleDrop}
                  onDragOver={e => e.preventDefault()}
                  className="border-2 border-dashed border-primary-200 rounded-xl p-6 text-center cursor-pointer hover:border-primary-400 hover:bg-primary-50 transition-all"
                >
                  {form.file ? (
                    <div className="flex items-center justify-center gap-3">
                      <FileText className="w-8 h-8 text-primary-500" />
                      <div className="text-left">
                        <p className="text-primary-800 text-sm font-semibold">{form.file.name}</p>
                        <p className="text-primary-400 text-xs">{(form.file.size / 1024).toFixed(1)} KB</p>
                      </div>
                      <button
                        type="button"
                        onClick={e => { e.stopPropagation(); setField('file', null); }}
                        className="ml-2 text-primary-300 hover:text-red-500 transition-colors"
                      >
                        <X className="w-4 h-4" />
                      </button>
                    </div>
                  ) : (
                    <>
                      <CloudUpload className="w-10 h-10 text-primary-300 mx-auto mb-2" />
                      <p className="text-primary-500 text-sm font-medium">Klik atau seret file ke sini</p>
                      <p className="text-primary-300 text-xs mt-1">PDF, DOC, DOCX, JPG, PNG (Maks. 10MB)</p>
                    </>
                  )}
                </div>
                <input ref={fileInputRef} type="file" className="hidden" onChange={handleFileChange}
                  accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" />
              </div>

              {/* Grid fields */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">Jenis Dokumen <span className="text-red-500">*</span></label>
                  <select value={form.jenisDokumen} onChange={e => setField('jenisDokumen', e.target.value)} className="input-field">
                    <option value="">-- Pilih Jenis --</option>
                    {JENIS_DOKUMEN.map(j => <option key={j.value} value={j.value}>{j.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">Kategori <span className="text-red-500">*</span></label>
                  <select value={form.kategori} onChange={e => setField('kategori', e.target.value)} className="input-field">
                    <option value="">-- Pilih Kategori --</option>
                    {KATEGORI.map(k => <option key={k.value} value={k.value}>{k.label}</option>)}
                  </select>
                </div>
                <div>
                  <label className="label">No. Dokumen <span className="text-red-500">*</span></label>
                  <input type="text" value={form.noDokumen} onChange={e => setField('noDokumen', e.target.value)}
                    placeholder="Contoh: 001/SK/2024" className="input-field" />
                </div>
                <div>
                  <label className="label">Kode</label>
                  <input type="text" value={form.kode} onChange={e => setField('kode', e.target.value)}
                    placeholder="Kode dokumen (opsional)" className="input-field" />
                </div>
              </div>

              <div>
                <label className="label">Perihal <span className="text-red-500">*</span></label>
                <input type="text" value={form.perihal} onChange={e => setField('perihal', e.target.value)}
                  placeholder="Perihal / judul dokumen" className="input-field" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="label">
                    {form.jenisDokumen === 'surat_keluar' ? 'Kepada' : 'Dari'} <span className="text-red-500">*</span>
                  </label>
                  <input type="text" value={form.dariKepada} onChange={e => setField('dariKepada', e.target.value)}
                    placeholder={form.jenisDokumen === 'surat_keluar' ? 'Tujuan surat' : 'Pengirim surat'}
                    className="input-field" />
                </div>
                <div>
                  <label className="label">Tanggal Dokumen <span className="text-red-500">*</span></label>
                  <input type="date" value={form.tanggalDokumen} onChange={e => setField('tanggalDokumen', e.target.value)}
                    className="input-field" />
                </div>
              </div>

              {error && (
                <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3">
                  <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                  <p className="text-red-600 text-sm">{error}</p>
                </div>
              )}

              <div className="flex justify-end pt-2">
                <button onClick={handleNext} className="btn-primary flex items-center gap-2">
                  Lanjut ke Verifikasi
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* STEP 1: Verifikasi */}
        {step === 1 && (
          <div className="card animate-fade-in">
            <h2 className="font-display font-bold text-primary-800 text-lg mb-2">Verifikasi Data</h2>
            <p className="text-primary-400 text-sm mb-6">Periksa kembali data sebelum mengunggah.</p>

            <div className="bg-primary-50 rounded-xl p-5 space-y-3 text-sm mb-6">
              {[
                ['File', form.file?.name],
                ['Jenis Dokumen', jenisDokumenLabel],
                ['Kategori', kategoriLabel],
                ['No. Dokumen', form.noDokumen],
                ['Kode', form.kode || '-'],
                ['Perihal', form.perihal],
                ['Dari / Kepada', form.dariKepada],
                ['Tanggal Dokumen', form.tanggalDokumen],
              ].map(([label, value]) => (
                <div key={label} className="flex gap-3">
                  <span className="text-primary-500 font-medium w-36 flex-shrink-0">{label}</span>
                  <span className="text-primary-900 font-semibold">{value}</span>
                </div>
              ))}
            </div>

            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 mb-4">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            <div className="flex gap-3 justify-between">
              <button onClick={() => { setStep(0); setError(''); }} className="btn-secondary flex items-center gap-2">
                <ArrowLeft className="w-4 h-4" />
                Kembali & Koreksi
              </button>
              <button onClick={handleSubmit} disabled={uploading} className="btn-primary flex items-center gap-2">
                {uploading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Mengunggah...</>
                ) : (
                  <><Upload className="w-4 h-4" /> Ya, Unggah Sekarang</>
                )}
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: Sukses */}
        {step === 2 && (
          <div className="card text-center animate-slide-up">
            <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <CheckCircle className="w-10 h-10 text-green-500" />
            </div>
            <div className="w-12 h-12 bg-accent-400 rounded-2xl flex items-center justify-center mx-auto mb-4">
              <FileArchive className="w-6 h-6 text-primary-900" />
            </div>
            <h2 className="font-display font-extrabold text-primary-800 text-2xl mb-2">Berhasil Diunggah!</h2>
            <p className="text-primary-400 text-sm mb-2">Dokumen telah tersimpan di Google Drive dan tercatat di Google Sheets.</p>
            {uploadResult?.id && (
              <p className="text-primary-500 text-xs mb-6">ID Dokumen: <span className="font-mono font-bold">{uploadResult.id}</span></p>
            )}
            {uploadResult?.fileLink && (
              <a
                href={uploadResult.fileLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-primary-600 hover:text-primary-700 text-sm font-semibold mb-6 underline underline-offset-2"
              >
                Lihat File di Google Drive →
              </a>
            )}
            <div className="flex gap-3 justify-center">
              <button
                onClick={() => { setStep(0); setForm({ file:null,jenisDokumen:'',kategori:'',noDokumen:'',kode:'',perihal:'',dariKepada:'',tanggalDokumen:'' }); setUploadResult(null); }}
                className="btn-secondary"
              >
                Unggah Lagi
              </button>
              <button onClick={() => router.push('/dashboard')} className="btn-primary">
                Ke Beranda
              </button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
