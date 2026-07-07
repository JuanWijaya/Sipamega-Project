import { google } from 'googleapis';

const SCOPES = ['https://www.googleapis.com/auth/spreadsheets'];

export function getSheetsClient() {
  let privateKey = process.env.GOOGLE_PRIVATE_KEY;
  const clientEmail = process.env.GOOGLE_SERVICE_ACCOUNT_EMAIL;

  if (!privateKey || !clientEmail) {
    throw new Error('Google Service Account credentials tidak ditemukan di environment variables.');
  }

  // Handle berbagai format escape newline dari .env.local
  // Ganti literal string "\\n" menjadi actual newline
  privateKey = privateKey.replace(/\\n/g, '\n');
  
  // Hapus quotes yang mungkin ikut terbawa
  privateKey = privateKey.replace(/^["']|["']$/g, '');
  
  // Pastikan format key benar
  if (!privateKey.includes('-----BEGIN')) {
    throw new Error('Format GOOGLE_PRIVATE_KEY tidak valid. Pastikan dimulai dengan -----BEGIN PRIVATE KEY-----');
  }

  const auth = new google.auth.JWT({
    email: clientEmail,
    key: privateKey,
    scopes: SCOPES,
  });

  return google.sheets({ version: 'v4', auth });
}