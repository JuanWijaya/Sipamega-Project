import './globals.css';

export const metadata = {
  title: 'SIPAMEGA - Sistem e-Arsip Desa Megaluh',
  description: 'Sistem Pengelolaan Arsip Surat Berbasis Web Desa Megaluh',
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id">
      <body>
        {children}
        {/* Copyright sticky - pojok kanan bawah, selalu terlihat di semua halaman */}
        <div
          style={{
            position: 'fixed',
            bottom: '16px',
            right: '16px',
            zIndex: 9999,
            backgroundColor: 'rgba(30, 58, 138, 0.85)',
            color: 'white',
            fontSize: '11px',
            fontWeight: 500,
            padding: '6px 14px',
            borderRadius: '9999px',
            backdropFilter: 'blur(8px)',
            boxShadow: '0 2px 8px rgba(0,0,0,0.15)',
            letterSpacing: '0.01em',
            pointerEvents: 'none',
            userSelect: 'none',
          }}
        >
          ©Sarjana Terapan Administrasi Negara
        </div>
      </body>
    </html>
  );
}
