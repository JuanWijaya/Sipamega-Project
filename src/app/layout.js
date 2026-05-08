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
      <body>{children}</body>
    </html>
  );
}
