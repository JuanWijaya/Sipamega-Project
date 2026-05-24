'use client';
import Link from 'next/link';
import Image from 'next/image';
import { usePathname, useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';
import { AlertTriangle, Loader2 } from 'lucide-react';
import {
  LayoutDashboard, Upload, FolderOpen,
  ArrowDownToLine, ArrowUpFromLine, Database, LogOut, X, Menu, User
} from 'lucide-react';

const navItems = [
  { href: '/dashboard', icon: LayoutDashboard, label: 'Dashboard' },
  { href: '/upload', icon: Upload, label: 'Unggah Surat' },
  { href: '/arsip', icon: FolderOpen, label: 'Semua Arsip' },
  { href: '/surat-masuk', icon: ArrowDownToLine, label: 'Surat Masuk' },
  { href: '/surat-keluar', icon: ArrowUpFromLine, label: 'Surat Keluar' },
  { href: '/data-induk', icon: Database, label: 'Data Induk' },
];

export default function Sidebar({ username }) {
  const pathname = usePathname();
  const router = useRouter();
  const [open, setOpen] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  // Close sidebar on route change (mobile)
  useEffect(() => { setOpen(false); }, [pathname]);

  return (
    <>
      {/* Mobile toggle button */}
      <button
        onClick={() => setOpen(!open)}
        className="lg:hidden fixed top-4 left-4 z-50 w-10 h-10 bg-white shadow-lg rounded-xl flex items-center justify-center text-primary-700 hover:bg-primary-50 transition-colors border border-primary-100"
      >
        {open ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
      </button>

      {/* Overlay */}
      {open && (
        <div
          className="lg:hidden fixed inset-0 bg-black/20 z-30 backdrop-blur-sm"
          onClick={() => setOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 h-full w-64 bg-primary-50 border-r border-primary-200 z-40 flex flex-col transition-transform duration-300 ease-in-out shadow-lg lg:shadow-none
          ${open ? 'translate-x-0' : '-translate-x-full'} lg:translate-x-0`}
      >
        {/* Logo */}
        <div className="p-6 border-b border-primary-100">
          <div className="flex items-center gap-2">
            <Image src="/logo-unesa.png" alt="Logo UNESA" width={30} height={30} className="object-contain flex-shrink-0" />
            <Image src="/logo-jombang.png" alt="Logo Kabupaten Jombang" width={30} height={30} className="object-contain flex-shrink-0" />
            <Image src="/logo.png" alt="SIPAMEGA Logo" width={30} height={30} className="rounded-lg flex-shrink-0" />
            <div className="ml-1">
              <span className="font-display font-extrabold text-primary-900 text-base leading-none block">SIPAMEGA</span>
              <span className="text-primary-400 text-xs">Desa Megaluh</span>
            </div>
          </div>
        </div>

        {/* Nav */}
        <nav className="flex-1 px-3 py-4 space-y-1 overflow-y-auto">
          <p className="text-primary-400 text-xs font-semibold uppercase tracking-wider px-3 mb-2">Menu</p>
          {navItems.map(({ href, icon: Icon, label }) => {
            const active = pathname === href || pathname.startsWith(href + '/');
            return (
              <Link
                key={href}
                href={href}
                className={`flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-150
                  ${active
                    ? 'bg-primary-50 text-primary-700 shadow-sm border border-primary-100'
                    : 'text-primary-600 hover:bg-primary-50 hover:text-primary-800'
                  }`}
              >
                <Icon className={`w-4 h-4 ${active ? 'text-primary-600' : 'text-primary-400'}`} />
                {label}
              </Link>
            );
          })}
        </nav>

        {/* User section */}
        <div className="p-4 border-t border-primary-100 space-y-2">
          <div className="flex items-center gap-3 px-3 py-2 rounded-xl bg-primary-50">
            <div className="w-8 h-8 bg-primary-200 rounded-lg flex items-center justify-center flex-shrink-0">
              <User className="w-4 h-4 text-primary-600" />
            </div>
            <div className="min-w-0">
              <p className="text-primary-900 text-xs font-semibold truncate">{username || 'Admin'}</p>
              <p className="text-primary-400 text-xs">Administrator</p>
            </div>
          </div>
          <button
            onClick={() => setShowLogoutModal(true)}
            className="w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm font-medium text-primary-500 hover:bg-red-50 hover:text-red-600 transition-all duration-150"
          >
            <LogOut className="w-4 h-4" />
            Keluar
          </button>
        </div>
      </aside>

      {/* Logout Confirmation Modal */}
      {showLogoutModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-[60] flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm animate-slide-up">
            <div className="p-6 text-center">
              <div className="w-14 h-14 bg-red-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <LogOut className="w-7 h-7 text-red-500" />
              </div>
              <h3 className="font-display font-bold text-primary-800 text-lg mb-2">Keluar dari Sistem?</h3>
              <p className="text-primary-500 text-sm">Apakah Anda yakin ingin keluar dari SIPAMEGA?</p>
            </div>
            <div className="flex gap-3 p-6 pt-0">
              <button
                onClick={() => setShowLogoutModal(false)}
                className="btn-secondary flex-1"
              >
                Batal
              </button>
              <button
                onClick={handleLogout}
                disabled={loggingOut}
                className="btn-danger flex-1 flex items-center justify-center gap-2"
              >
                {loggingOut ? <Loader2 className="w-4 h-4 animate-spin" /> : <LogOut className="w-4 h-4" />}
                Ya, Keluar
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
