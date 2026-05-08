import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getDriveClient, getSheetsClient } from '@/lib/google';
import { SHEET_HEADERS, SHEET_NAME } from '@/lib/constants';
import { Readable } from 'stream';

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
    // Sheet may not exist, try to create header anyway
    await sheets.spreadsheets.values.update({
      spreadsheetId,
      range: `${SHEET_NAME}!A1`,
      valueInputOption: 'RAW',
      requestBody: { values: [SHEET_HEADERS] },
    });
  }
}

export async function POST(request) {
  // Cek session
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

    // Upload ke Google Drive
    const drive = getDriveClient();
    const folderId = process.env.GOOGLE_DRIVE_FOLDER_ID;

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);
    const stream = Readable.from(buffer);

    // Upload file (tanpa parents dulu — workaround untuk Service Account quota issue)
    const driveResponse = await drive.files.create({
      requestBody: {
        name: file.name,
        mimeType: file.type,
      },
      media: {
        mimeType: file.type,
        body: stream,
      },
      fields: 'id, webViewLink',
      supportsAllDrives: true,
    });

    const fileId = driveResponse.data.id;

    // Pindahkan file ke folder tujuan
    await drive.files.update({
      fileId,
      addParents: folderId,
      removeParents: 'root',
      supportsAllDrives: true,
      fields: 'id, parents',
    });

    // Ambil webViewLink setelah dipindah
    const fileMeta = await drive.files.get({
      fileId,
      fields: 'webViewLink',
      supportsAllDrives: true,
    });
    const fileLink = fileMeta.data.webViewLink;

    // Buat file bisa diakses siapa saja dengan link
    await drive.permissions.create({
      fileId,
      requestBody: {
        role: 'reader',
        type: 'anyone',
      },
      supportsAllDrives: true,
    });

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
    return NextResponse.json({ message: 'Gagal mengunggah dokumen: ' + err.message }, { status: 500 });
  }
}