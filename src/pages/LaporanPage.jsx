import React, { useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  X,
  CheckCircle2,
  AlertCircle,
} from 'lucide-react';

const reportDataByClass = {
  'XI IPA 2': {
    sesi: 12,
    sesiSub: '4 sesi per minggu',
    skor: 71,
    skorSub: '+6 dari Oktober',
    partisipasi: '94%',
    partisipasiSub: '30 dari 32 siswa aktif',
    hots: '44%',
    hotsSub: 'Di bawah target 60%',
    bloom: [
      { level: 'C1', persen: 88, isHots: false },
      { level: 'C2', persen: 79, isHots: false },
      { level: 'C3', persen: 64, isHots: false },
      { level: 'C4', persen: 48, isHots: true },
      { level: 'C5', persen: 35, isHots: true },
    ],
    siswaPerhatian: [
      {
        inisial: 'BP',
        nama: 'Bagas Pratama',
        catatan: 'Akurasi C3 rendah, sering menjawab di 2 detik pertama',
        skor: '48',
      },
      {
        inisial: 'IP',
        nama: 'Intan Permata',
        catatan: 'Tidak ikut 3 sesi terakhir',
        skor: '—',
      },
      {
        inisial: 'FR',
        nama: 'Fajar Ramadhan',
        catatan: 'Skor turun 15 poin dalam 2 minggu',
        skor: '55',
      },
      {
        inisial: 'RM',
        nama: 'Rizky Maulana',
        catatan: 'Benar di C1–C2, hampir selalu salah di C4',
        skor: '58',
      },
    ],
  },
  'X IPA 1': {
    sesi: 9,
    sesiSub: '3 sesi per minggu',
    skor: 76,
    skorSub: '+8 dari Oktober',
    partisipasi: '97%',
    partisipasiSub: '29 dari 30 siswa aktif',
    hots: '52%',
    hotsSub: 'Mendekati target 60%',
    bloom: [
      { level: 'C1', persen: 91, isHots: false },
      { level: 'C2', persen: 83, isHots: false },
      { level: 'C3', persen: 70, isHots: false },
      { level: 'C4', persen: 54, isHots: true },
      { level: 'C5', persen: 42, isHots: true },
    ],
    siswaPerhatian: [
      {
        inisial: 'CL',
        nama: 'Citra Lestari',
        catatan: 'Belum menyelesaikan kuis Bab 2 Fungsi',
        skor: '52',
      },
      {
        inisial: 'BS',
        nama: 'Bima Sakti',
        catatan: 'Akurasi turun pada soal cerita C4',
        skor: '59',
      },
    ],
  },
  'XI IPA 1': {
    sesi: 11,
    sesiSub: '3–4 sesi per minggu',
    skor: 74,
    skorSub: '+4 dari Oktober',
    partisipasi: '90%',
    partisipasiSub: '28 dari 31 siswa aktif',
    hots: '49%',
    hotsSub: 'Di bawah target 60%',
    bloom: [
      { level: 'C1', persen: 89, isHots: false },
      { level: 'C2', persen: 81, isHots: false },
      { level: 'C3', persen: 67, isHots: false },
      { level: 'C4', persen: 51, isHots: true },
      { level: 'C5', persen: 39, isHots: true },
    ],
    siswaPerhatian: [
      {
        inisial: 'GR',
        nama: 'Gilang Ramadhan',
        catatan: 'Perlu pendampingan materi deret geometri',
        skor: '54',
      },
    ],
  },
};

const hardestQuestionsList = [
  {
    id: 'hq-1',
    soal: 'Tabungan naik Rp5.000 per minggu dari Rp20.000. Kapan mencapai Rp100.000?',
    kuis: 'Bab 3 - Barisan dan deret',
    bloom: 'C4',
    benar: '31%',
    pengecoh: 'Jawaban 20 minggu (lupa nilai awal)',
    kunci: 'Minggu ke-17 (Un = 20.000 + (n - 1) × 5.000 = 100.000 → n - 1 = 16 → n = 17)',
  },
  {
    id: 'hq-2',
    soal: 'Model mana yang cocok untuk pertumbuhan bakteri: aritmetika atau geometri?',
    kuis: 'Bab 3 - Barisan dan deret',
    bloom: 'C5',
    benar: '35%',
    pengecoh: 'Aritmetika',
    kunci: 'Geometri, karena bakteri membelah diri dengan rasio pengali tetap setiap satuan waktu.',
  },
  {
    id: 'hq-3',
    soal: 'Jumlah 10 suku pertama deret 2 + 4 + 6 + ... adalah?',
    kuis: 'Bab 3 - Barisan dan deret',
    bloom: 'C3',
    benar: '52%',
    pengecoh: '100 (lupa suku pertama)',
    kunci: '110 (S10 = 10/2 × (2×2 + 9×2) = 5 × 22 = 110)',
  },
];

export default function LaporanPage({ onNavigateBankSoal }) {
  const [selectedKelas, setSelectedKelas] = useState('XI IPA 2');
  const [selectedKuis, setSelectedKuis] = useState('Semua kuis');
  const [selectedPeriode, setSelectedPeriode] = useState('November 2026');
  const [reviewQuestion, setReviewQuestion] = useState(null);
  const [toastMsg, setToastMsg] = useState('');

  const currentData = reportDataByClass[selectedKelas] || reportDataByClass['XI IPA 2'];

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleExportExcel = () => {
    const csvRows = [
      ['Laporan Capaian Kelas DOLAN'],
      ['Kelas', selectedKelas],
      ['Kuis', selectedKuis],
      ['Periode', selectedPeriode],
      [],
      ['Ringkasan Metrik', 'Nilai', 'Keterangan'],
      ['Sesi dimainkan', currentData.sesi, currentData.sesiSub],
      ['Rata-rata skor', currentData.skor, currentData.skorSub],
      ['Partisipasi', currentData.partisipasi, currentData.partisipasiSub],
      ['Akurasi soal HOTS', currentData.hots, currentData.hotsSub],
      [],
      ['Level Bloom', 'Persentase Benar'],
      ...currentData.bloom.map((b) => [b.level, `${b.persen}%`]),
      [],
      ['Soal Paling Sulit', 'Bloom', 'Benar', 'Pengecoh Terbanyak'],
      ...hardestQuestionsList.map((q) => [
        `"${q.soal}"`,
        q.bloom,
        q.benar,
        `"${q.pengecoh}"`,
      ]),
    ];

    const csvContent =
      'data:text/csv;charset=utf-8,' +
      csvRows.map((row) => row.join(',')).join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute(
      'download',
      `Laporan_${selectedKelas.replace(/\s+/g, '_')}_${selectedPeriode.replace(/\s+/g, '_')}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast(`File Excel (.csv) laporan ${selectedKelas} berhasil diunduh!`);
  };

  const handleExportPdf = () => {
    showToast('Menyiapkan dokumen PDF laporan...');
    setTimeout(() => {
      window.print();
    }, 300);
  };

  const filteredHardestQuestions =
    selectedKuis === 'Semua kuis'
      ? hardestQuestionsList
      : hardestQuestionsList.filter((q) => q.kuis === selectedKuis);

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl">
          ✨ {toastMsg}
        </div>
      )}

      {reviewQuestion && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-lg w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-1 rounded-lg bg-amber-100 text-amber-800 text-xs font-black">
                  Level {reviewQuestion.bloom}
                </span>
                <span className="text-xs font-bold text-rose-600">
                  Akurasi Benar: {reviewQuestion.benar}
                </span>
              </div>
              <button
                type="button"
                onClick={() => setReviewQuestion(null)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <p className="text-[11px] font-extrabold text-slate-400 uppercase">
                  Pertanyaan
                </p>
                <p className="text-sm font-black text-slate-900 mt-1">
                  {reviewQuestion.soal}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-rose-50/70 border border-rose-200/70">
                <p className="text-[11px] font-extrabold text-rose-700 flex items-center gap-1">
                  <AlertCircle className="w-3.5 h-3.5" /> Pengecoh Terbanyak Siswa
                </p>
                <p className="text-xs font-bold text-slate-800 mt-1">
                  {reviewQuestion.pengecoh}
                </p>
              </div>

              <div className="p-3.5 rounded-2xl bg-emerald-50/70 border border-emerald-200/70">
                <p className="text-[11px] font-extrabold text-emerald-700 flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Kunci & Pembahasan
                </p>
                <p className="text-xs font-medium text-slate-800 mt-1 leading-relaxed">
                  {reviewQuestion.kunci}
                </p>
              </div>
            </div>

            <div className="pt-2 flex justify-end gap-2">
              <button
                type="button"
                onClick={() => setReviewQuestion(null)}
                className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
              >
                Tutup
              </button>
              {onNavigateBankSoal && (
                <button
                  type="button"
                  onClick={() => {
                    setReviewQuestion(null);
                    onNavigateBankSoal();
                  }}
                  className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
                >
                  Edit di Bank Soal
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Laporan</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Capaian kelas per level Bloom, dari semua sesi yang sudah selesai.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleExportExcel}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-extrabold transition cursor-pointer"
          >
            <FileSpreadsheet className="w-3.5 h-3.5 text-emerald-600" />
            <span>Ekspor Excel</span>
          </button>

          <button
            type="button"
            onClick={handleExportPdf}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-xs transition cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Ekspor PDF</span>
          </button>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-4 sm:p-5 border border-slate-200/80 shadow-xs grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div>
          <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
            Kelas
          </label>
          <select
            value={selectedKelas}
            onChange={(e) => setSelectedKelas(e.target.value)}
            className="w-full px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="XI IPA 2">XI IPA 2</option>
            <option value="X IPA 1">X IPA 1</option>
            <option value="XI IPA 1">XI IPA 1</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
            Kuis
          </label>
          <select
            value={selectedKuis}
            onChange={(e) => setSelectedKuis(e.target.value)}
            className="w-full px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="Semua kuis">Semua kuis</option>
            <option value="Bab 3 - Barisan dan deret">Bab 3 - Barisan dan deret</option>
            <option value="Bab 2 - Fungsi">Bab 2 - Fungsi</option>
          </select>
        </div>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
            Periode
          </label>
          <select
            value={selectedPeriode}
            onChange={(e) => setSelectedPeriode(e.target.value)}
            className="w-full px-3.5 py-2 text-xs sm:text-sm font-semibold text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            <option value="November 2026">November 2026</option>
            <option value="Oktober 2026">Oktober 2026</option>
            <option value="Semester Ganjil 2026/2027">Semester Ganjil 2026/2027</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-500">Sesi dimainkan</p>
          <p className="text-3xl font-black text-slate-900 mt-1">{currentData.sesi}</p>
          <p className="text-[11px] text-slate-400 mt-1">{currentData.sesiSub}</p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-500">Rata-rata skor</p>
          <p className="text-3xl font-black text-slate-900 mt-1">{currentData.skor}</p>
          <p className="text-[11px] font-bold text-teal-600 mt-1">{currentData.skorSub}</p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-500">Partisipasi</p>
          <p className="text-3xl font-black text-slate-900 mt-1">
            {currentData.partisipasi}
          </p>
          <p className="text-[11px] text-slate-400 mt-1">
            {currentData.partisipasiSub}
          </p>
        </div>

        <div className="bg-white rounded-3xl p-5 border border-slate-200/80 shadow-xs">
          <p className="text-xs font-bold text-slate-500">Akurasi soal HOTS</p>
          <p className="text-3xl font-black text-slate-900 mt-1">{currentData.hots}</p>
          <p className="text-[11px] font-bold text-orange-500 mt-1">
            {currentData.hotsSub}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div className="lg:col-span-7 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs flex flex-col justify-between space-y-5">
          <div>
            <h2 className="text-base font-black text-slate-900">
              Akurasi turun tajam mulai level C4
            </h2>
            <p className="text-xs text-slate-400 mt-0.5">
              Persentase jawaban benar per level Bloom, {selectedKelas}, {selectedPeriode}
            </p>
          </div>

          <div className="pt-4 pb-2 px-2">
            <div className="grid grid-cols-5 gap-3 sm:gap-5 items-end h-52 border-b border-slate-100 pb-3">
              {currentData.bloom.map((item) => (
                <div
                  key={item.level}
                  className="flex flex-col items-center justify-end h-full gap-2"
                >
                  <span className="text-xs font-extrabold text-slate-800">
                    {item.persen}%
                  </span>
                  <div
                    style={{ height: `${item.persen}%` }}
                    className={`w-full max-w-14 rounded-t-xl transition-all duration-300 ${
                      item.isHots ? 'bg-[#EA580C]' : 'bg-[#2563EB]'
                    }`}
                  />
                </div>
              ))}
            </div>

            <div className="grid grid-cols-5 gap-3 sm:gap-5 pt-2.5 text-center">
              {currentData.bloom.map((item) => (
                <span
                  key={item.level}
                  className="text-xs font-extrabold text-slate-500"
                >
                  {item.level}
                </span>
              ))}
            </div>
          </div>

          <div className="bg-amber-50/80 border border-amber-200/60 rounded-2xl px-4 py-3 text-xs text-amber-950 font-medium leading-relaxed">
            <strong>Saran:</strong> tambah 2–3 soal C4 per sesi, dan pakai Rebut Sawah supaya soal analisis dikerjakan berdiskusi.
          </div>
        </div>

        <div className="lg:col-span-5 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <h2 className="text-base font-black text-slate-900">Siswa perlu perhatian</h2>

          <div className="divide-y divide-slate-100">
            {currentData.siswaPerhatian.map((siswa) => (
              <div
                key={siswa.nama}
                className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-3"
              >
                <div className="flex items-center gap-3 min-w-0">
                  <div className="w-10 h-10 rounded-full bg-slate-100 text-slate-700 font-black text-xs flex items-center justify-center shrink-0">
                    {siswa.inisial}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900 truncate">
                      {siswa.nama}
                    </p>
                    <p className="text-[11px] text-slate-400 leading-snug mt-0.5">
                      {siswa.catatan}
                    </p>
                  </div>
                </div>

                <span
                  className={`text-sm font-black shrink-0 ${
                    siswa.skor === '—' ? 'text-slate-400' : 'text-orange-600'
                  }`}
                >
                  {siswa.skor}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <h2 className="text-base font-black text-slate-900">Soal paling sulit</h2>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-extrabold text-slate-400">
                <th className="py-3 px-3">Soal</th>
                <th className="py-3 px-3 w-20">Bloom</th>
                <th className="py-3 px-3 w-20">Benar</th>
                <th className="py-3 px-3">Pengecoh terbanyak</th>
                <th className="py-3 px-3 w-28 text-right"></th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredHardestQuestions.map((item) => (
                <tr key={item.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-4 px-3 font-extrabold text-slate-900 max-w-md">
                    {item.soal}
                  </td>
                  <td className="py-4 px-3 font-bold text-slate-600">{item.bloom}</td>
                  <td className="py-4 px-3 font-black text-orange-600">{item.benar}</td>
                  <td className="py-4 px-3 text-slate-600 font-medium">
                    {item.pengecoh}
                  </td>
                  <td className="py-4 px-3 text-right">
                    <button
                      type="button"
                      onClick={() => setReviewQuestion(item)}
                      className="text-xs font-extrabold text-blue-600 hover:underline cursor-pointer"
                    >
                      Tinjau soal
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}