// Jalankan sekali saja: node scripts/setup-drive.js
import { readFileSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

// ── Load .env.local manual ──────────────────────────────────────
const __dirname = dirname(fileURLToPath(import.meta.url));
const envPath = resolve(__dirname, '../.env.local');

try {
  const envContent = readFileSync(envPath, 'utf-8');
  for (const line of envContent.split('\n')) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eqIndex = trimmed.indexOf('=');
    if (eqIndex === -1) continue;
    const key = trimmed.slice(0, eqIndex).trim();
    const val = trimmed.slice(eqIndex + 1).trim().replace(/^"|"$/g, '');
    process.env[key] = val;
  }
  console.log('✅ .env.local berhasil dimuat\n');
} catch {
  console.error('❌ File .env.local tidak ditemukan! Pastikan sudah dibuat.');
  process.exit(1);
}

// ── Import setelah env dimuat ───────────────────────────────────
const { getDriveClient } = await import('../src/lib/google.js');

// ── GANTI INI dengan email Google kamu ─────────────────────────
const EMAIL_KAMU = 'db.desa.project@gmail.com';
// ───────────────────────────────────────────────────────────────

if (EMAIL_KAMU === 'GANTI_DENGAN_EMAIL_GOOGLE_KAMU@gmail.com') {
  console.error('❌ Ganti dulu EMAIL_KAMU di dalam file scripts/setup-drive.js!');
  process.exit(1);
}

const drive = getDriveClient();

console.log('🔄 Membuat folder di Drive Service Account...');
const res = await drive.files.create({
  requestBody: {
    name: 'SIPAMEGA Arsip Surat',
    mimeType: 'application/vnd.google-apps.folder',
  },
  fields: 'id, name, webViewLink',
});

const folderId = res.data.id;
console.log('✅ Folder berhasil dibuat!');
console.log('📁 Folder ID :', folderId);
console.log('🔗 Link      :', res.data.webViewLink);

// Share folder ke email kamu
console.log(`\n🔄 Membagikan folder ke ${EMAIL_KAMU}...`);
await drive.permissions.create({
  fileId: folderId,
  requestBody: {
    role: 'writer',
    type: 'user',
    emailAddress: EMAIL_KAMU,
  },
  sendNotificationEmail: false,
});

console.log('✅ Folder sudah di-share ke', EMAIL_KAMU);
console.log('\n════════════════════════════════════════════════');
console.log('👉 Sekarang update .env.local kamu:');
console.log(`   GOOGLE_DRIVE_FOLDER_ID=${folderId}`);
console.log('════════════════════════════════════════════════');
console.log('\nSetelah update .env.local, restart: npm run dev');