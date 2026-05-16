'use client';
import { useRouter } from 'next/navigation';
import { LogOut, User, Settings, Bell } from 'lucide-react';

export default function Topbar({ username, title }) {
  const router = useRouter();

  const handleLogout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' });
    router.push('/');
  };

  return (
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
          onClick={handleLogout}
          title="Keluar"
          className="w-9 h-9 flex items-center justify-center rounded-xl text-primary-400 hover:text-red-500 hover:bg-red-50 border border-primary-100 transition-all"
        >
          <LogOut className="w-4 h-4" />
        </button>
      </div>
    </header>
  );
}
