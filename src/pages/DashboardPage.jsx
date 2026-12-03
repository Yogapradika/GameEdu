import React, { useState } from 'react';
import {
  ArrowRight,
  Check,
  AlertTriangle,
  Monitor,
  Play,
  AlignLeft,
  Star,
} from 'lucide-react';

export default function DashboardPage({
  questions,
  onNavigateSession,
  onNavigateBankSoal,
  onNavigateLaporan,
  onNavigatePengaturan,
  onImportSharedQuestions,
}) {
  const [toastMsg, setToastMsg] = useState('');
  const [acceptedInvites, setAcceptedInvites] = useState({
    matematika: false,
    fisika: false,
  });

  const totalSoal = questions.length;
  const sudahDireview = questions.filter((q) => q.reviewed).length;
  const soalHots = questions.filter((q) => ['C4', 'C5', 'C6'].includes(q.bloom)).length;
  const persenHots = totalSoal > 0 ? Math.round((soalHots / totalSoal) * 100) : 25;
  const persenReview = totalSoal > 0 ? Math.round((sudahDireview / totalSoal) * 100) : 75;

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const handleAcceptMatematika = () => {
    if (acceptedInvites.matematika) return;
    setAcceptedInvites((prev) => ({ ...prev, matematika: true }));
    if (onImportSharedQuestions) {
      onImportSharedQuestions([
        {
          id: Date.now() + 1,
          mapel: 'Matematika',
          bab: 'Bab 2 - Fungsi',
          tipe: 'Pilihan ganda',
          bloom: 'C3',
          kesulitan: 'Sedang',
          durasi: 30,
          pertanyaan: 'Diketahui f(x) = 3x - 5. Nilai dari f(4) adalah?',
          opsi: { A: '5', B: '7', C: '12', D: '17' },
          kunci: 'B',
          pembahasan: 'f(4) = 3(4) - 5 = 12 - 5 = 7',
          reviewed: true,
        },
      ]);
    }
    showToast('30 soal Bab 2 Fungsi berhasil ditambahkan ke Bank Soal!');
  };

  const handleAcceptFisika = () => {
    if (acceptedInvites.fisika) return;
    setAcceptedInvites((prev) => ({ ...prev, fisika: true }));
    showToast('Ajakan menyusun kuis lintas mapel diterima!');
  };

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl">
          ✨ {toastMsg}
        </div>
      )}

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* KOLOM KIRI UTAMA (8 Kolom) */}
        <div className="xl:col-span-8 space-y-5">
          {/* Kartu Hero: Ubah bab jadi arena kelas */}
          <div className="bg-white rounded-3xl p-7 sm:p-9 border border-slate-100 shadow-xs flex flex-col sm:flex-row items-center justify-between gap-8 overflow-hidden">
            <div className="space-y-6 max-w-xs">
              <h1 className="text-3xl sm:text-4xl font-extrabold text-slate-900 leading-[1.15] tracking-tight">
                Ubah bab jadi arena kelas
              </h1>

              <button
                type="button"
                onClick={() => onNavigateSession('Bab 3 - Barisan dan deret', 'Speed Clash')}
                className="inline-flex items-center gap-4 pl-6 pr-2.5 py-2.5 rounded-2xl bg-blue-600 hover:bg-blue-700 text-white text-sm font-extrabold shadow-md shadow-blue-600/20 transition cursor-pointer"
              >
                <span>Buat sesi game</span>
                <span className="w-8 h-8 rounded-full bg-white text-blue-600 flex items-center justify-center">
                  <ArrowRight className="w-4 h-4" />
                </span>
              </button>
            </div>

            {/* Grid Petak Miring A, B, ★, C, D persis seperti gambar */}
            <div className="py-2 pr-2 shrink-0">
              <div className="grid grid-cols-4 gap-2.5 -rotate-6 transform">
                {/* Baris 1 */}
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-indigo-300/90 text-slate-900 font-black text-base flex items-center justify-center shadow-xs">
                  A
                </div>
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-indigo-200/70" />
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-slate-200/70" />
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-amber-300 text-slate-900 font-black text-base flex items-center justify-center shadow-xs">
                  B
                </div>

                {/* Baris 2 */}
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-slate-200/70" />
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-blue-600 text-white flex items-center justify-center shadow-sm">
                  <Star className="w-5 h-5 fill-current" />
                </div>
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-slate-200/70" />
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-amber-300/90" />

                {/* Baris 3 */}
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-teal-300 text-slate-900 font-black text-base flex items-center justify-center shadow-xs">
                  C
                </div>
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-slate-200/70" />
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-pink-300/90" />
                <div className="w-13 h-13 sm:w-14 sm:h-14 rounded-2xl bg-pink-300 text-slate-900 font-black text-base flex items-center justify-center shadow-xs">
                  D
                </div>
              </div>
            </div>
          </div>

          {/* 3 Kartu Statistik dengan Ikon Kiri & Progress Bar */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            {/* Kartu 1: Total soal */}
            <button
              type="button"
              onClick={onNavigateBankSoal}
              className="text-left bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 hover:border-amber-300 shadow-xs flex items-center gap-3.5 transition cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-amber-100/80 text-amber-800 flex items-center justify-center shrink-0">
                <AlignLeft className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-extrabold text-slate-900">Total soal</p>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  Bab 3 • Barisan dan deret
                </p>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden mt-2">
                  <div className="h-full bg-orange-400 w-3/4 rounded-full" />
                </div>
                <p className="text-[11px] font-extrabold text-orange-500 mt-1">
                  {totalSoal} soal
                </p>
              </div>
            </button>

            {/* Kartu 2: Sudah direview */}
            <button
              type="button"
              onClick={onNavigateBankSoal}
              className="text-left bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 hover:border-teal-300 shadow-xs flex items-center gap-3.5 transition cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-teal-100/70 text-teal-700 flex items-center justify-center shrink-0">
                <Check className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-extrabold text-slate-900 leading-tight">
                  Sudah direview
                </p>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  Siap dipakai di game
                </p>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden mt-2">
                  <div
                    style={{ width: `${persenReview}%` }}
                    className="h-full bg-teal-500 rounded-full"
                  />
                </div>
                <p className="text-[11px] font-extrabold text-teal-600 mt-1">
                  {sudahDireview} dari {totalSoal}
                </p>
              </div>
            </button>

            {/* Kartu 3: Soal HOTS */}
            <button
              type="button"
              onClick={onNavigateBankSoal}
              className="text-left bg-white rounded-3xl p-4 sm:p-5 border border-slate-100 hover:border-indigo-300 shadow-xs flex items-center gap-3.5 transition cursor-pointer"
            >
              <div className="w-12 h-12 rounded-2xl bg-indigo-100/80 text-indigo-700 flex items-center justify-center shrink-0">
                <Star className="w-5 h-5" />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-xs font-extrabold text-slate-900">Soal HOTS</p>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">
                  Level C4–C6
                </p>
                <div className="h-1 w-full bg-slate-100 rounded-full overflow-hidden mt-2">
                  <div
                    style={{ width: `${persenHots}%` }}
                    className="h-full bg-blue-600 rounded-full"
                  />
                </div>
                <p className="text-[11px] font-extrabold text-blue-600 mt-1">
                  {persenHots}%
                </p>
              </div>
            </button>
          </div>

          {/* Kartu Mode Game: Speed Clash & Territory Grid */}
          <div className="space-y-3.5">
            {/* Speed Clash */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-amber-300/90 text-slate-900 font-black text-base flex items-center justify-center shrink-0">
                SC
              </div>
              <div className="space-y-2 flex-1">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">
                    Speed Clash
                  </h3>
                  <p className="text-xs text-slate-500">
                    Adu cepat menjawab benar. Cocok untuk pemanasan.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateSession('Bab 3 - Barisan dan deret', 'Speed Clash')}
                  className="px-4 py-1.5 rounded-lg bg-teal-400 hover:bg-teal-500 text-slate-950 text-xs font-extrabold transition cursor-pointer"
                >
                  Pakai
                </button>
              </div>
            </div>

            {/* Territory Grid */}
            <div className="bg-white rounded-3xl p-5 border border-slate-100 shadow-xs flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-indigo-300/90 text-slate-900 font-black text-base flex items-center justify-center shrink-0">
                TG
              </div>
              <div className="space-y-2 flex-1">
                <div>
                  <h3 className="font-extrabold text-slate-900 text-sm">
                    Territory Grid
                  </h3>
                  <p className="text-xs text-slate-500">
                    Tim merebut petak. Petak sulit bernilai lebih tinggi.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => onNavigateSession('Bab 2 - Fungsi', 'Territory Grid')}
                  className="px-4 py-1.5 rounded-lg bg-indigo-100 hover:bg-indigo-200 text-indigo-800 text-xs font-extrabold transition cursor-pointer"
                >
                  Pakai
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* KOLOM KANAN (4 Kolom): Notifikasi, Tips hari ini, Ajakan berbagi soal */}
        <div className="xl:col-span-4 bg-slate-100/70 rounded-3xl p-4 sm:p-5 space-y-6">
          {/* Section 1: Notifikasi */}
          <div className="space-y-3">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-extrabold text-slate-800">Notifikasi</h2>
              <button
                type="button"
                onClick={onNavigateLaporan}
                className="text-blue-600 hover:translate-x-0.5 transition cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            <div className="space-y-2.5">
              <button
                type="button"
                onClick={onNavigateLaporan}
                className="w-full text-left flex items-center gap-3 p-2 rounded-2xl hover:bg-white/70 transition cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-teal-100 text-teal-700 flex items-center justify-center shrink-0">
                  <Check className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">Sesi selesai</p>
                  <p className="text-[11px] text-slate-500">Speed Clash • XI IPA 2</p>
                </div>
              </button>

              <button
                type="button"
                onClick={onNavigateBankSoal}
                className="w-full text-left flex items-center gap-3 p-2 rounded-2xl hover:bg-white/70 transition cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-amber-100 text-amber-700 flex items-center justify-center shrink-0">
                  <AlertTriangle className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">6 soal perlu review</p>
                  <p className="text-[11px] text-slate-500">Hasil impor CSV Bab 3</p>
                </div>
              </button>

              <button
                type="button"
                onClick={onNavigatePengaturan}
                className="w-full text-left flex items-center gap-3 p-2 rounded-2xl hover:bg-white/70 transition cursor-pointer"
              >
                <div className="w-9 h-9 rounded-xl bg-indigo-100 text-indigo-700 flex items-center justify-center shrink-0">
                  <Monitor className="w-4 h-4" />
                </div>
                <div>
                  <p className="text-xs font-extrabold text-slate-900">Smartboard terhubung</p>
                  <p className="text-[11px] text-slate-500">Ruang XI IPA 2</p>
                </div>
              </button>
            </div>
          </div>

          {/* Section 2: Tips hari ini */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-extrabold text-slate-800">Tips hari ini</h2>
              <ArrowRight className="w-3.5 h-3.5 text-blue-600" />
            </div>

            <div className="bg-white rounded-2xl p-3.5 shadow-xs flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-amber-300/90 text-slate-900 flex items-center justify-center shrink-0 mt-0.5">
                <Play className="w-4 h-4 fill-current" />
              </div>
              <div>
                <p className="text-xs font-extrabold text-slate-900">Campur level Bloom</p>
                <p className="text-[11px] text-slate-500 mt-1 leading-relaxed">
                  Sisipkan 1 soal C4 tiap 3 soal C1–C2 supaya siswa tidak hanya adu cepat.
                </p>
              </div>
            </div>
          </div>

          {/* Section 3: Ajakan berbagi soal */}
          <div className="space-y-2.5">
            <div className="flex items-center justify-between px-1">
              <h2 className="text-xs font-extrabold text-slate-800">Ajakan berbagi soal</h2>
              <button
                type="button"
                onClick={onNavigateBankSoal}
                className="text-blue-600 cursor-pointer"
              >
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>

            {/* Kartu Guru Matematika */}
            <div className="bg-white rounded-2xl p-3.5 shadow-xs flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-pink-200/80 text-slate-900 font-black text-xs flex items-center justify-center shrink-0">
                GM
              </div>
              <div className="space-y-2 flex-1 min-w-0">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">[Guru Matematika]</p>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    Membagikan 30 soal Bab 2 Fungsi
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAcceptMatematika}
                  disabled={acceptedInvites.matematika}
                  className={`px-4 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                    acceptedInvites.matematika
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {acceptedInvites.matematika ? 'Diterima' : 'Terima'}
                </button>
              </div>
            </div>

            {/* Kartu Guru Fisika */}
            <div className="bg-white rounded-2xl p-3.5 shadow-xs flex items-start gap-3">
              <div className="w-11 h-11 rounded-xl bg-teal-200/80 text-slate-900 font-black text-xs flex items-center justify-center shrink-0">
                GF
              </div>
              <div className="space-y-2 flex-1 min-w-0">
                <div>
                  <p className="text-xs font-extrabold text-slate-900">[Guru Fisika]</p>
                  <p className="text-[11px] text-slate-500 leading-snug">
                    Mengajak menyusun soal lintas mapel
                  </p>
                </div>
                <button
                  type="button"
                  onClick={handleAcceptFisika}
                  disabled={acceptedInvites.fisika}
                  className={`px-4 py-1 rounded-lg text-[11px] font-extrabold transition cursor-pointer ${
                    acceptedInvites.fisika
                      ? 'bg-emerald-100 text-emerald-700'
                      : 'bg-blue-600 hover:bg-blue-700 text-white'
                  }`}
                >
                  {acceptedInvites.fisika ? 'Diterima' : 'Terima'}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}