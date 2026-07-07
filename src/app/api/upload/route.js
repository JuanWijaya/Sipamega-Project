import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getSheetsClient } from '@/lib/google';
import { SHEET_HEADERS, SHEET_NAME } from '@/lib/constants';
import { v2 as cloudinary } from 'cloudinary';

// Konfigurasi Cloudinary
cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

function generateId() {
  return `DOC-${Date.now()}-${Math.random().toString(36).slice(2, 7).toUpperCase()}`;
}

async function ensureSheetHeaders(sheets) {
  const spreadsheetId = process.env.GOOGLE_SHEETS_ID;
  try {
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId,
      range: `${SHEET_NAME}!A1:L1`,
    });
    if (!res.data.values || res.data.values.length === 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId,
        range: `${SHEET_NAME}!A1`,
        valueInputOption: 'RAW',
        requestBody: { values: [SHEET_HEADERS] },
      });
    }
  } catch {
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${SHEET_NAME}!A1`,
      valueInputOption: 'RAW',
      requestBody: { values: [SHEET_HEADERS] },
    });
  }
}

// Upload buffer ke Cloudinary
function uploadToCloudinary(buffer, filename) {
  return new Promise((resolve, reject) => {
    const uploadStream = cloudinary.uploader.upload_stream(
      {
        folder: 'sipamega-arsip',
        public_id: `${Date.now()}-${filename.replace(/[^a-zA-Z0-9._-]/g, '_')}`,
        resource_type: 'auto',
        use_filename: true,
        unique_filename: false,
        access_mode: 'public',
      },
      (error, result) => {
        if (error) reject(error);
        else resolve(result);
      }
    );
    uploadStream.end(buffer);
  });
}

export async function POST(request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: 'Tidak terautentikasi.' }, { status: 401 });
  }

  try {
    const formData = await request.formData();
    const file = formData.get('file');
    const jenisDokumen = formData.get('jenisDokumen');
    const kategori = formData.get('kategori');
    const noDokumen = formData.get('noDokumen');
    const kode = formData.get('kode');
    const perihal = formData.get('perihal');
    const dariKepada = formData.get('dariKepada');
    const tanggalDokumen = formData.get('tanggalDokumen');

    if (!file || !jenisDokumen || !kategori || !noDokumen || !perihal || !dariKepada || !tanggalDokumen) {
      return NextResponse.json({ message: 'Semua field wajib diisi.' }, { status: 400 });
    }

    // Upload ke Cloudinary
    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const cloudResult = await uploadToCloudinary(buffer, file.name);
    const fileLink = cloudResult.secure_url;

    // Simpan ke Google Sheets
    const sheets = getSheetsClient();
    await ensureSheetHeaders(sheets);

    const id = generateId();
    const now = new Date().toLocaleString('id-ID', { timeZone: 'Asia/Jakarta' });

    const jenisDokumenLabel = {
      surat_masuk: 'Surat Masuk',
      surat_keluar: 'Surat Keluar',
      data_induk: 'Data Induk',
    }[jenisDokumen] || jenisDokumen;

    const row = [
      id,
      jenisDokumenLabel,
      kategori,
      noDokumen,
      kode || '-',
      perihal,
      dariKepada,
      tanggalDokumen,
      now,
      session.username,
      file.name,
      fileLink,
    ];

    await sheets.spreadsheets.values.append({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: `${SHEET_NAME}!A:L`,
      valueInputOption: 'RAW',
      insertDataOption: 'INSERT_ROWS',
      requestBody: { values: [row] },
    });

    return NextResponse.json({
      success: true,
      id,
      fileLink,
      message: 'Dokumen berhasil diunggah.',
    });
  } catch (err) {
    console.error('Upload error:', err);
    
    // Deteksi error private key / credential
    if (err.message?.includes('DECODER') || err.message?.includes('unsupported') || err.message?.includes('PEM')) {
      return NextResponse.json({ 
        message: 'Gagal mengunggah dokumen: Format GOOGLE_PRIVATE_KEY tidak valid. Pastikan private key disalin dengan benar dari file JSON service account.' 
      }, { status: 500 });
    }
    
    return NextResponse.json({ message: 'Gagal mengunggah dokumen: ' + err.message }, { status: 500 });
  }
}