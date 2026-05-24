'use client';
import Link from 'next/link';
import Image from 'next/image';
import { Shield, Cloud, BarChart3, ArrowRight } from 'lucide-react';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-primary-100 via-primary-50 to-primary-100 relative overflow-hidden flex flex-col">
      {/* Background decorations */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute -top-40 -right-40 w-96 h-96 bg-primary-200/40 rounded-full blur-3xl" />
        <div className="absolute top-1/2 -left-20 w-72 h-72 bg-accent-300/30 rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-primary-100/50 rounded-full blur-3xl" />
        {/* Grid pattern */}
        <div
          className="absolute inset-0 opacity-[0.03]"
          style={{
            backgroundImage: `linear-gradient(rgba(30,58,138,0.5) 1px, transparent 1px),
              linear-gradient(90deg, rgba(30,58,138,0.5) 1px, transparent 1px)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      {/* Header */}
      <header className="relative z-10 px-6 py-5 flex items-center justify-between max-w-6xl mx-auto w-full">
        <div className="flex items-center gap-3">
          <Image src="/logo-unesa.png" alt="Logo UNESA" width={44} height={44} className="rounded-xl object-contain" />
          <Image src="/logo-jombang.png" alt="Logo Kabupaten Jombang" width={44} height={44} className="rounded-xl object-contain" />
          <Image src="/logo.png" alt="SIPAMEGA Logo" width={44} height={44} className="rounded-xl" />
          <div>
            <span className="font-display font-bold text-primary-900 text-lg leading-none block">SIPAMEGA</span>
            <span className="text-primary-500 text-xs">Desa Megaluh</span>
          </div>
        </div>
        <Link href="/login" className="text-sm font-semibold text-primary-600 hover:text-primary-800 transition-colors">
          Masuk →
        </Link>
      </header>

      {/* Hero */}
      <main className="relative z-10 flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 bg-primary-100 border border-primary-200 rounded-full px-4 py-1.5 mb-8 animate-fade-in">
            <span className="w-2 h-2 bg-primary-500 rounded-full animate-pulse" />
            <span className="text-primary-700 text-xs font-medium">Sistem Pengelolaan Arsip Digital</span>
          </div>

          {/* Logo */}
          <div className="animate-slide-up mb-6" style={{ animationDelay: '0.05s', opacity: 0, animationFillMode: 'forwards' }}>
            <Image src="/logo.png" alt="SIPAMEGA Logo" width={140} height={140} className="mx-auto drop-shadow-lg rounded-2xl" />
          </div>

          {/* Title */}
          <h1
            className="font-display font-extrabold text-primary-950 mb-6 leading-none animate-slide-up"
            style={{ fontSize: 'clamp(2.5rem, 8vw, 5rem)', animationDelay: '0.1s', opacity: 0, animationFillMode: 'forwards' }}
          >
            SIPAMEGA
          </h1>

          <p
            className="text-primary-700 text-lg md:text-xl max-w-2xl mx-auto mb-4 leading-relaxed animate-slide-up"
            style={{ animationDelay: '0.2s', opacity: 0, animationFillMode: 'forwards' }}
          >
            Sistem e-Arsip Berbasis Web Desa Megaluh
          </p>
          <p
            className="text-primary-400 text-sm md:text-base max-w-xl mx-auto mb-12 animate-slide-up"
            style={{ animationDelay: '0.3s', opacity: 0, animationFillMode: 'forwards' }}
          >
            Kelola surat masuk, surat keluar, dan arsip desa secara digital — cepat, aman, dan terorganisir.
          </p>

          {/* CTA */}
          <div
            className="animate-slide-up"
            style={{ animationDelay: '0.4s', opacity: 0, animationFillMode: 'forwards' }}
          >
            <Link
              href="/login"
              className="inline-flex items-center gap-3 bg-primary-600 hover:bg-primary-700 text-white font-bold px-8 py-4 rounded-2xl text-base transition-all duration-200 active:scale-95 shadow-lg shadow-primary-600/25 group"
            >
              Masuk ke Sistem
              <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>

          {/* Features */}
          <div
            className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-20 animate-slide-up"
            style={{ animationDelay: '0.5s', opacity: 0, animationFillMode: 'forwards' }}
          >
            {[
              { icon: Cloud, title: 'Cloud Storage', desc: 'File tersimpan aman di cloud storage' },
              { icon: BarChart3, title: 'Terorganisir', desc: 'Data tercatat rapi di Google Sheets' },
              { icon: Shield, title: 'Aman & Terpercaya', desc: 'Akses hanya untuk admin desa' },
            ].map(({ icon: Icon, title, desc }) => (
              <div
                key={title}
                className="bg-white border border-primary-100 rounded-2xl p-5 text-left hover:shadow-md hover:border-primary-200 transition-all shadow-sm"
              >
                <div className="w-10 h-10 bg-primary-100 rounded-xl flex items-center justify-center mb-3">
                  <Icon className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="font-bold text-primary-900 text-sm mb-1">{title}</h3>
                <p className="text-primary-500 text-xs leading-relaxed">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </main>

    </div>
  );
}