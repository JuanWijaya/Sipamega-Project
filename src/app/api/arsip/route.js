import { NextResponse } from 'next/server';
import { getSession } from '@/lib/auth';
import { getSheetsClient } from '@/lib/google';
import { SHEET_NAME } from '@/lib/constants';

export async function GET(request) {
  const session = await getSession();
  if (!session) {
    return NextResponse.json({ message: 'Tidak terautentikasi.' }, { status: 401 });
  }

  try {
    const sheets = getSheetsClient();
    const res = await sheets.spreadsheets.values.get({
      spreadsheetId: process.env.GOOGLE_SHEETS_ID,
      range: `${SHEET_NAME}!A:L`,
    });

    const rows = res.data.values || [];
    if (rows.length <= 1) return NextResponse.json({ data: [] });

    const data = rows.slice(1).map((row, index) => ({
      rowIndex: index + 2, // baris di sheet (1=header, 2=data pertama)
      id: row[0] || '',
      jenisDokumen: row[1] || '',
      kategori: row[2] || '',
      noDokumen: row[3] || '',
      kode: row[4] || '',
      perihal: row[5] || '',
      dariKepada: row[6] || '',
      tanggalDokumen: row[7] || '',
      tanggalUpload: row[8] || '',
      uploadedBy: row[9] || '',
      namaFile: row[10] || '',
      linkFile: row[11] || '',
    })).reverse();

    const { searchParams } = new URL(request.url);
    const jenis = searchParams.get('jenis');
    const filtered = jenis ? data.filter(d => d.jenisDokumen === jenis) : data;

    return NextResponse.json({ data: filtered });
  } catch (err) {
    console.error('Fetch arsip error:', err);
    return NextResponse.json({ message: 'Gagal memuat data: ' + err.message }, { status: 500 });
  }
}