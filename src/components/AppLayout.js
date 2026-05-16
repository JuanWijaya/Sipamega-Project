'use client';
import { useEffect, useState } from 'react';
import Sidebar from './Sidebar';
import Topbar from './Topbar';

export default function AppLayout({ children, title }) {
  const [username, setUsername] = useState('');

  useEffect(() => {
    fetch('/api/auth/me')
      .then(r => r.json())
      .then(d => { if (d.username) setUsername(d.username); })
      .catch(() => {});
  }, []);

  return (
    <div className="min-h-screen bg-primary-100">
      <Sidebar username={username} />
      <div className="lg:ml-64 flex flex-col min-h-screen">
        <Topbar username={username} title={title} />
        <main className="flex-1 p-6 animate-fade-in">
          {children}
        </main>
      </div>
    </div>
  );
}
