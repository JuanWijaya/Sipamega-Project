'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Image from 'next/image';
import { Eye, EyeOff, LogIn, AlertCircle, ArrowLeft } from 'lucide-react';

export default function LoginPage() {
  const [form, setForm] = useState({ username: '', password: '' });
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const router = useRouter();

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.username || !form.password) {
      setError('Username dan password wajib diisi.');
      return;
    }
    setLoading(true);
    setError('');
    try {
      const res = await fetch('/api/auth/login', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      const data = await res.json();
      if (res.ok) {
        router.push('/dashboard');
      } else {
        setError(data.message || 'Username atau password salah.');
      }
    } catch {
      setError('Terjadi kesalahan. Coba lagi.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-200 via-primary-100 to-primary-50 flex items-center justify-center p-4 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/40 rounded-full blur-3xl" />
        <div className="absolute bottom-0 -left-20 w-72 h-72 bg-accent-300/30 rounded-full blur-3xl" />
      </div>

      {/* Back button */}
      <Link
        href="/"
        className="absolute top-6 left-6 flex items-center gap-2 text-primary-500 hover:text-primary-700 transition-colors text-sm font-medium"
      >
        <ArrowLeft className="w-4 h-4" />
        Kembali
      </Link>

      {/* Card */}
      <div className="relative z-10 w-full max-w-md animate-slide-up">
        <div className="bg-white border border-primary-100 rounded-3xl p-8 shadow-xl shadow-primary-900/5">
          {/* Logo */}
          <div className="text-center mb-8">
            <div className="flex items-center justify-center gap-3 mb-4">
              <Image src="/logo-unesa.png" alt="Logo UNESA" width={56} height={56} className="object-contain" />
              <Image src="/logo-jombang.png" alt="Logo Kabupaten Jombang" width={56} height={56} className="object-contain" />
              <Image src="/logo.png" alt="SIPAMEGA Logo" width={56} height={56} className="drop-shadow-md rounded-xl" />
            </div>
            <h1 className="font-display font-extrabold text-primary-900 text-2xl">SIPAMEGA</h1>
            <p className="text-primary-500 text-sm mt-1">Masuk ke sistem arsip</p>
          </div>

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            {/* Username */}
            <div>
              <label className="block text-sm font-semibold text-primary-700 mb-1.5">
                Username
              </label>
              <input
                type="text"
                value={form.username}
                onChange={e => setForm({ ...form, username: e.target.value })}
                placeholder="Masukkan username"
                className={`w-full px-4 py-3 rounded-xl border bg-primary-50/50 text-primary-900 placeholder-primary-300 focus:outline-none focus:ring-2 transition-all text-sm ${
                  error
                    ? 'border-red-300 focus:ring-red-400'
                    : 'border-primary-200 focus:ring-primary-400 focus:border-transparent focus:bg-white'
                }`}
                autoComplete="username"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-primary-700 mb-1.5">
                Password
              </label>
              <div className="relative">
                <input
                  type={showPassword ? 'text' : 'password'}
                  value={form.password}
                  onChange={e => setForm({ ...form, password: e.target.value })}
                  placeholder="Masukkan password"
                  className={`w-full px-4 py-3 pr-12 rounded-xl border bg-primary-50/50 text-primary-900 placeholder-primary-300 focus:outline-none focus:ring-2 transition-all text-sm ${
                    error
                      ? 'border-red-300 focus:ring-red-400'
                      : 'border-primary-200 focus:ring-primary-400 focus:border-transparent focus:bg-white'
                  }`}
                  autoComplete="current-password"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-primary-400 hover:text-primary-600 transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
              </div>
            </div>

            {/* Error */}
            {error && (
              <div className="flex items-center gap-2 bg-red-50 border border-red-200 rounded-xl px-4 py-3 animate-fade-in">
                <AlertCircle className="w-4 h-4 text-red-500 flex-shrink-0" />
                <p className="text-red-600 text-sm">{error}</p>
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-primary-600 hover:bg-primary-700 disabled:opacity-60 text-white font-bold py-3 rounded-xl transition-all duration-200 active:scale-95 flex items-center justify-center gap-2 mt-2 shadow-lg shadow-primary-600/20"
            >
              {loading ? (
                <span className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <LogIn className="w-4 h-4" />
                  Masuk
                </>
              )}
            </button>
          </form>

          {/* Hint */}
          <p className="text-center text-primary-400 text-xs mt-6">
            Lupa password? Hubungi administrator desa.
          </p>
        </div>
      </div>
    </div>
  );
}
