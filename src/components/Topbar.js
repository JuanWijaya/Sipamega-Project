'use client';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { LogOut, User, Loader2 } from 'lucide-react';

export default function Topbar({ username, title }) {
  const router = useRouter();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [loggingOut, setLoggingOut] = useState(false);

  const handleLogout = async () => {
    setLoggingOut(true);
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  return (
    <>
      <header className="h-16 bg-primary-50 border-b border-primary-200 flex items-center justify-between px-6 sticky top-0 z-20">
        {/* Title */}
        <div className="ml-10 lg:ml-0">
          <h1 className="font-display font-bold text-primary-900 text-base">{title}</h1>
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2">
          {/* User info */}
          <div className="flex items-center gap-2 bg-primary-50 border border-primary-100 rounded-xl px-3 py-1.5">
            <div className="w-6 h-6 bg-primary-600 rounded-lg flex items-center justify-center">
              <User className="w-3 h-3 text-white" />
            </div>
            <span className="text-primary-700 text-xs font-semibold hidden sm:block">{username || 'Admin'}</span>
          </div>

          {/* Logout */}
          <button
            onClick={() => setShowLogoutModal(true)}
            title="Keluar"
            className="w-9 h-9 flex items-center justify-center rounded-xl text-primary-400 hover:text-red-500 hover:bg-red-50 border border-primary-100 transition-all"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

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
