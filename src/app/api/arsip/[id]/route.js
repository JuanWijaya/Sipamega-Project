import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getSheetsClient } from '@/lib/google';
import { SHEET_NAME } from '@/lib/constants';
import { v2 as cloudinary } from 'cloudinary';

cloudinary.config({
  cloud_name: process.env.CLOUDINARY_CLOUD_NAME,
  api_key: process.env.CLOUDINARY_API_KEY,
  api_secret: process.env.CLOUDINARY_API_SECRET,
});

async function findRowById(sheets, id) {
  const res = await sheets.spreadsheets.values.get({
    spreadsheetId: process.env.GOOGLE_SHEETS_ID,
    range: `${SHEET_NAME}!A:L`,
  });
  const rows = res.data.values || [];
  for (let i = 1; i < rows.length; i++) {
    if (rows[i][0] === id) {
      return { rowIndex: i + 1, row: rows[i] };
    }
  }
  return null;
}

// PUT - Edit data surat
export async function PUT(request, { params }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: 'Tidak terautentikasi.' }, { status: 401 });

  try {
    const { id } = params;
    const body = await request.json();
    const { jenisDokumen, kategori, noDokumen, kode, perihal, dariKepada, tanggalDokumen } = body;

    if (!jenisDokumen || !kategori || !noDokumen || !perihal || !dariKepada || !tanggalDokumen) {
      return NextResponse.json({ message: 'Semua field wajib diisi.' }, { status: 400 });
    }

    const sheets = getSheetsClient();
    const found = await findRowById(sheets, id);
    if (!found) return NextResponse.json({ message: 'Data tidak ditemukan.' }, { status: 404 });

    const { rowIndex, row } = found;

    const jenisDokumenLabel = {
      surat_masuk: 'Surat Masuk',
      surat_keluar: 'Surat Keluar',
      data_induk: 'Data Induk',
    }[jenisDokumen] || jenisDokumen;

    const updatedRow = [
      row[0], jenisDokumenLabel, kategori, noDokumen,
      kode || '-', perihal, dariKepada, tanggalDokumen,
      row[8], row[9], row[10], row[11],
    ];

    await sheets.spreadsheets.values.update({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: `${SHEET_NAME}!A${rowIndex}:L${rowIndex}`,
      valueInputOption: 'RAW',
      requestBody: { values: [updatedRow] },
    });

    return NextResponse.json({ success: true, message: 'Data berhasil diperbarui.' });
  } catch (err) {
    console.error('Edit error:', err);
    return NextResponse.json({ message: 'Gagal memperbarui data: ' + err.message }, { status: 500 });
  }
}

// DELETE - Hapus surat
export async function DELETE(request, { params }) {
  const session = await getSession();
  if (!session) return NextResponse.json({ message: 'Tidak terautentikasi.' }, { status: 401 });

  try {
    const { id } = params;
    const sheets = getSheetsClient();
    const found = await findRowById(sheets, id);
    if (!found) return NextResponse.json({ message: 'Data tidak ditemukan.' }, { status: 404 });

    const { rowIndex, row } = found;
    const fileLink = row[11];

    // Hapus file dari Cloudinary
    if (fileLink && fileLink.includes('cloudinary.com')) {
      try {
        const urlParts = fileLink.split('/');
        const uploadIndex = urlParts.indexOf('upload');
        if (uploadIndex !== -1) {
          const afterUpload = urlParts.slice(uploadIndex + 1);
          if (afterUpload[0]?.startsWith('v')) afterUpload.shift();
          const publicIdWithExt = afterUpload.join('/');
          const publicId = publicIdWithExt.replace(/\.[^/.]+$/, '');
          try {
            await cloudinary.uploader.destroy(publicId, { resource_type: 'raw' });
          } catch {
            await cloudinary.uploader.destroy(publicId, { resource_type: 'image' });
          }
        }
      } catch (cloudErr) {
        console.warn('Gagal hapus file dari Cloudinary:', cloudErr.message);
      }
    }

    // Ambil semua data, hapus baris, tulis ulang
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: `${SHEET_NAME}!A:L`,
    });
    const allRows = res.data.values || [];
    allRows.splice(rowIndex - 1, 1);

    await sheets.spreadsheets.values.clear({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: `${SHEET_NAME}!A:L`,
    });

    if (allRows.length > 0) {
      await sheets.spreadsheets.values.update({
        spreadsheetId: process.env.GOOGLE_SHEETS_ID,
        range: `${SHEET_NAME}!A1`,
        valueInputOption: 'RAW',
        requestBody: { values: allRows },
      });
    }

    return NextResponse.json({ success: true, message: 'Data berhasil dihapus.' });
  } catch (err) {
    console.error('Delete error:', err);
    return NextResponse.json({ message: 'Gagal menghapus data: ' + err.message }, { status: 500 });
  }
}