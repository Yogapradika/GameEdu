import React, { useState, useEffect } from 'react';
import {
  Plus,
  ArrowLeft,
  Monitor,
  Play,
  X,
  CheckCircle2,
  Users,
  Trophy,
} from 'lucide-react';

const initialSessionsData = [
  {
    id: 'sesi-1',
    judul: 'Pemanasan Bab 3',
    bab: 'Bab 3 - Barisan dan deret',
    mode: 'Latihan',
    template: 'Speed Clash',
    kelas: 'XI IPA 2',
    jadwal: 'Hari ini, 07.30',
    status: 'Berlangsung',
    jumlahSoal: 10,
  },
  {
    id: 'sesi-2',
    judul: 'Turnamen fungsi',
    bab: 'Bab 2 - Fungsi',
    mode: 'Arena',
    template: 'Rebut Sawah',
    kelas: 'X IPA 1',
    jadwal: 'Kamis 3 Des, 09.00',
    status: 'Terjadwal',
    jumlahSoal: 15,
  },
  {
    id: 'sesi-3',
    judul: 'Remedial Bab 3',
    bab: 'Bab 3 - Barisan dan deret',
    mode: 'Latihan',
    template: 'Speed Clash',
    kelas: 'XI IPA 2',
    jadwal: 'Jumat 4 Des, 10.15',
    status: 'Terjadwal',
    jumlahSoal: 10,
  },
  {
    id: 'sesi-4',
    judul: 'Kuis gerak manusia',
    bab: 'Sistem gerak manusia',
    mode: 'Latihan',
    template: 'Speed Clash',
    kelas: 'XI IPA 1',
    jadwal: 'Senin 30 Nov, 08.00',
    status: 'Selesai',
    jumlahSoal: 12,
  },
  {
    id: 'sesi-5',
    judul: 'Rebut Sawah eksponen',
    bab: 'Bab 1 - Eksponen dan logaritma',
    mode: 'Arena',
    template: 'Rebut Sawah',
    kelas: 'X IPA 1',
    jadwal: 'Belum dijadwalkan',
    status: 'Draf',
    jumlahSoal: 10,
  },
];

export default function SesiGamePage({
  questions,
  initialMode = 'list',
  presetBab = 'Bab 3 - Barisan dan deret',
  presetTemplate = 'Speed Clash',
  onBackToBankSoal,
  onNavigateLaporan,
}) {
  const [sessions, setSessions] = useState(() => {
    const saved = localStorage.getItem('gameedu_sessions');
    return saved ? JSON.parse(saved) : initialSessionsData;
  });

  useEffect(() => {
    localStorage.setItem('gameedu_sessions', JSON.stringify(sessions));
  }, [sessions]);

  const [viewMode, setViewMode] = useState(initialMode); // 'list' | 'form'
  const [statusFilter, setStatusFilter] = useState('Semua');
  const [editingSessionId, setEditingSessionId] = useState(null);
  const [toastMsg, setToastMsg] = useState('');
  const [smartboardSession, setSmartboardSession] = useState(null);

  // State Form Buat / Edit Sesi Game (Tampilan 5)
  const [form, setForm] = useState({
    judul: '',
    kelas: 'XI IPA 2',
    bab: presetBab || 'Bab 3 - Barisan dan deret',
    jumlahSoal: 10,
    template: presetTemplate || 'Speed Clash',
    mode: 'Latihan',
    jadwal: 'Hari ini, Sekarang',
  });

  useEffect(() => {
    if (initialMode === 'form') {
      setEditingSessionId(null);
      setForm({
        judul: '',
        kelas: 'XI IPA 2',
        bab: presetBab || 'Bab 3 - Barisan dan deret',
        jumlahSoal: 10,
        template: presetTemplate || 'Speed Clash',
        mode: 'Latihan',
        jadwal: 'Hari ini, Sekarang',
      });
      setViewMode('form');
    }
  }, [initialMode, presetBab, presetTemplate]);

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const openCreateForm = () => {
    setEditingSessionId(null);
    setForm({
      judul: '',
      kelas: 'XI IPA 2',
      bab: 'Bab 3 - Barisan dan deret',
      jumlahSoal: 10,
      template: 'Speed Clash',
      mode: 'Latihan',
      jadwal: 'Hari ini, Sekarang',
    });
    setViewMode('form');
  };

  const openEditForm = (session) => {
    setEditingSessionId(session.id);
    setForm({
      judul: session.judul,
      kelas: session.kelas,
      bab: session.bab,
      jumlahSoal: session.jumlahSoal || 10,
      template: session.template === 'Rebut Sawah' ? 'Territory Grid' : session.template,
      mode: session.mode,
      jadwal: session.jadwal,
    });
    setViewMode('form');
  };

  const handleDuplicate = (session) => {
    const copy = {
      ...session,
      id: `sesi-${Date.now()}`,
      judul: `${session.judul} (Salinan)`,
      status: 'Draf',
      jadwal: 'Belum dijadwalkan',
    };
    setSessions((prev) => [copy, ...prev]);
    showToast(`Sesi "${session.judul}" berhasil diduplikat ke Draf!`);
  };

  const handleDelete = (id, judul) => {
    setSessions((prev) => prev.filter((s) => s.id !== id));
    showToast(`Sesi "${judul}" dihapus.`);
  };

  const handleStartNow = (session) => {
    setSessions((prev) =>
      prev.map((s) =>
        s.id === session.id
          ? { ...s, status: 'Berlangsung', jadwal: 'Hari ini, Berlangsung' }
          : s
      )
    );
    setSmartboardSession({ ...session, status: 'Berlangsung' });
  };

  const handleSaveAndShowSmartboard = () => {
    const babShort = form.bab.split(' - ')[0] || form.bab;
    const generatedTitle = form.judul.trim() || `Sesi ${babShort}`;

    const newOrUpdated = {
      id: editingSessionId || `sesi-${Date.now()}`,
      judul: generatedTitle,
      bab: form.bab,
      mode: form.mode,
      template: form.template,
      kelas: form.kelas,
      jadwal: 'Hari ini, Aktif',
      status: 'Berlangsung',
      jumlahSoal: Number(form.jumlahSoal) || 10,
    };

    if (editingSessionId) {
      setSessions((prev) =>
        prev.map((s) => (s.id === editingSessionId ? newOrUpdated : s))
      );
    } else {
      setSessions((prev) => [newOrUpdated, ...prev]);
    }

    setSmartboardSession(newOrUpdated);
    setViewMode('list');
  };

  // Hitung jumlah status
  const countBerlangsung = sessions.filter((s) => s.status === 'Berlangsung').length;
  const countTerjadwal = sessions.filter((s) => s.status === 'Terjadwal').length;
  const countSelesai = sessions.filter((s) => s.status === 'Selesai').length;
  const countDraf = sessions.filter((s) => s.status === 'Draf').length;

  const filteredSessions =
    statusFilter === 'Semua'
      ? sessions
      : sessions.filter((s) => s.status === statusFilter);

  const templateBadgeStyle = (tpl) => {
    if (tpl === 'Rebut Sawah' || tpl === 'Territory Grid') {
      return 'bg-emerald-100 text-emerald-800';
    }
    if (tpl === 'Coin Wager') {
      return 'bg-purple-100 text-purple-800';
    }
    return 'bg-amber-100 text-amber-800';
  };

  const statusBadgeStyle = (st) => {
    switch (st) {
      case 'Berlangsung':
        return 'bg-teal-100 text-teal-800';
      case 'Terjadwal':
        return 'bg-sky-100 text-sky-800';
      case 'Selesai':
        return 'bg-slate-100 text-slate-600';
      default:
        return 'bg-amber-100 text-amber-800';
    }
  };

  // =========================================================================
  // MODAL PRATINJAU HOST VIEW SMARTBOARD (SAAT TOMBOL SMARTBOARD DIKLIK)
  // =========================================================================
  const renderSmartboardModal = () => {
    if (!smartboardSession) return null;
    const babQuestions = questions.filter((q) => q.bab === smartboardSession.bab);
    const activeQuestions = babQuestions.length > 0 ? babQuestions : questions;

    return (
      <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-xs flex items-center justify-center p-4">
        <div className="bg-[#0F172A] text-white border border-slate-800 rounded-3xl max-w-3xl w-full p-6 sm:p-8 shadow-2xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-2xl bg-blue-600 flex items-center justify-center">
                <Monitor className="w-5 h-5 text-white" />
              </div>
              <div>
                <span className="text-[11px] font-extrabold uppercase tracking-wider text-teal-400">
                  Smartboard Host View • {smartboardSession.kelas}
                </span>
                <h3 className="text-lg font-black text-white">
                  {smartboardSession.judul} ({smartboardSession.template})
                </h3>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setSmartboardSession(null)}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-400">PIN Gabung Siswa</p>
              <p className="text-3xl font-black tracking-widest text-amber-400 mt-1">
                482 910
              </p>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-400">Materi & Mode</p>
              <p className="text-sm font-extrabold text-white mt-1">
                {smartboardSession.bab}
              </p>
              <p className="text-xs text-teal-400 mt-0.5">
                Mode {smartboardSession.mode} • {smartboardSession.jumlahSoal} soal
              </p>
            </div>
            <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4">
              <p className="text-xs text-slate-400">Siswa Terhubung</p>
              <p className="text-2xl font-black text-emerald-400 mt-1 flex items-center gap-2">
                <Users className="w-5 h-5" /> 32 / 34
              </p>
            </div>
          </div>

          <div className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 space-y-2">
            <p className="text-xs font-extrabold text-slate-400 uppercase">
              Pratinjau Soal Aktif ({activeQuestions.length} butir tersedia)
            </p>
            <p className="text-sm font-bold text-white">
              1. {activeQuestions[0]?.pertanyaan || 'Siap memulai kuis interaktif...'}
            </p>
          </div>

          <div className="flex items-center justify-between pt-2">
            <span className="text-xs text-slate-400 flex items-center gap-1.5">
              <Trophy className="w-4 h-4 text-amber-400" /> Papan skor langsung aktif di layar kelas
            </span>
            <button
              type="button"
              onClick={() => {
                setSmartboardSession(null);
                showToast('Sesi Smartboard ditutup & skor tersimpan.');
              }}
              className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs font-extrabold cursor-pointer"
            >
              Selesai & Tutup Layar
            </button>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // TAMPILAN 5 : BUAT / EDIT SESI GAME (PERSIS REFERENSI KANAN)
  // =========================================================================
  if (viewMode === 'form') {
    const babShortLabel = form.bab.split(' - ')[0] || form.bab;

    return (
      <div className="max-w-4xl mx-auto space-y-5">
        {renderSmartboardModal()}

        {/* Link Kembali */}
        <div>
          <button
            type="button"
            onClick={() => {
              if (initialMode === 'form' && onBackToBankSoal) {
                setViewMode('list');
              } else {
                setViewMode('list');
              }
            }}
            className="inline-flex items-center gap-1.5 text-xs font-extrabold text-slate-500 hover:text-blue-600 transition cursor-pointer"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Kembali ke daftar sesi</span>
          </button>
          <h1 className="text-2xl font-black text-slate-900 mt-1">
            {editingSessionId ? 'Edit sesi game' : 'Buat sesi game'}
          </h1>
        </div>

        {/* 1 · Pilih materi */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <h2 className="text-sm font-black text-slate-900">1 · Pilih materi</h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
                Kelas
              </label>
              <select
                value={form.kelas}
                onChange={(e) => setForm({ ...form, kelas: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="XI IPA 2">XI IPA 2</option>
                <option value="XI IPA 1">XI IPA 1</option>
                <option value="X IPA 1">X IPA 1</option>
                <option value="X IPA 2">X IPA 2</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
                Bab
              </label>
              <select
                value={form.bab}
                onChange={(e) => setForm({ ...form, bab: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
              >
                <option value="Bab 3 - Barisan dan deret">Bab 3 - Barisan dan deret</option>
                <option value="Bab 2 - Fungsi">Bab 2 - Fungsi</option>
                <option value="Bab 1 - Eksponen dan logaritma">Bab 1 - Eksponen dan logaritma</option>
                <option value="Sistem gerak manusia">Sistem gerak manusia</option>
                <option value="Pergerakan nasional">Pergerakan nasional</option>
              </select>
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
                Jumlah soal
              </label>
              <input
                type="number"
                min="1"
                max="50"
                value={form.jumlahSoal}
                onChange={(e) => setForm({ ...form, jumlahSoal: e.target.value })}
                className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-semibold text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
        </div>

        {/* 2 · Pilih template game */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
          <h2 className="text-sm font-black text-slate-900">2 · Pilih template game</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Speed Clash */}
            <button
              type="button"
              onClick={() => setForm({ ...form, template: 'Speed Clash' })}
              className={`text-left p-4 rounded-2xl transition cursor-pointer flex flex-col justify-between ${
                form.template === 'Speed Clash'
                  ? 'border-2 border-blue-600 bg-blue-50/20 shadow-xs'
                  : 'border border-slate-200 hover:border-blue-300 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black text-slate-900 text-sm">Speed Clash</h3>
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                    MVP
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Tercepat menjawab benar dapat poin terbanyak. Buzzer di HP siswa.
                </p>
              </div>
              <p className="text-[11px] font-bold text-slate-400 mt-4">
                C1–C2 • individu
              </p>
            </button>

            {/* Territory Grid */}
            <button
              type="button"
              onClick={() => setForm({ ...form, template: 'Territory Grid' })}
              className={`text-left p-4 rounded-2xl transition cursor-pointer flex flex-col justify-between ${
                form.template === 'Territory Grid'
                  ? 'border-2 border-blue-600 bg-blue-50/20 shadow-xs'
                  : 'border border-slate-200 hover:border-blue-300 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black text-slate-900 text-sm">Territory Grid</h3>
                  <span className="px-2 py-0.5 rounded-md bg-orange-100 text-orange-800 text-[10px] font-extrabold">
                    Bonus
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Tim merebut petak papan di smartboard. Petak sulit bernilai lebih tinggi.
                </p>
              </div>
              <p className="text-[11px] font-bold text-slate-400 mt-4">
                C2–C3 • tim
              </p>
            </button>

            {/* Coin Wager */}
            <button
              type="button"
              onClick={() => setForm({ ...form, template: 'Coin Wager' })}
              className={`text-left p-4 rounded-2xl transition cursor-pointer flex flex-col justify-between ${
                form.template === 'Coin Wager'
                  ? 'border-2 border-blue-600 bg-blue-50/20 shadow-xs'
                  : 'border border-slate-200 hover:border-blue-300 bg-white'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-black text-slate-900 text-sm">Coin Wager</h3>
                  <span className="px-2 py-0.5 rounded-md bg-amber-100 text-amber-800 text-[10px] font-extrabold">
                    Semester depan
                  </span>
                </div>
                <p className="text-xs text-slate-500 mt-2 leading-relaxed">
                  Siswa mempertaruhkan koin sesuai keyakinan sebelum jawaban dibuka.
                </p>
              </div>
              <p className="text-[11px] font-bold text-slate-400 mt-4">
                C4–C5 • metakognisi
              </p>
            </button>
          </div>
        </div>

        {/* 3 · Mode permainan */}
        <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-3.5">
          <h2 className="text-sm font-black text-slate-900">3 · Mode permainan</h2>

          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={() => setForm({ ...form, mode: 'Latihan' })}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                form.mode === 'Latihan'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Latihan • semua siswa main sampai akhir
            </button>

            <button
              type="button"
              onClick={() => setForm({ ...form, mode: 'Arena' })}
              className={`px-4 py-2.5 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                form.mode === 'Arena'
                  ? 'bg-blue-600 text-white shadow-xs'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              Arena • eliminasi + revival
            </button>
          </div>
        </div>

        {/* Bottom Dark Navy Action Bar persis referensi */}
        <div className="bg-[#0F172A] text-white rounded-2xl px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-lg">
          <p className="text-xs sm:text-sm text-slate-300">
            Siap:{' '}
            <strong className="text-white font-extrabold">
              {form.template} • mode {form.mode} • {form.jumlahSoal} soal {babShortLabel}
            </strong>
          </p>

          <button
            type="button"
            onClick={handleSaveAndShowSmartboard}
            className="px-5 py-2.5 rounded-xl bg-orange-500 hover:bg-orange-600 text-white text-xs sm:text-sm font-extrabold transition cursor-pointer shrink-0"
          >
            Tampilkan di smartboard
          </button>
        </div>
      </div>
    );
  }

  // =========================================================================
  // TAMPILAN 4 : SESI GAME (DAFTAR) — PERSIS REFERENSI KIRI
  // =========================================================================
  return (
    <div className="space-y-6">
      {renderSmartboardModal()}

      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl">
          ✨ {toastMsg}
        </div>
      )}

      {/* Header Sesi Game */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Sesi game</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Sesi = kuis + template game + kelas + jadwal. Buka sesi di smartboard saat pelajaran dimulai.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm transition cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>Buat sesi</span>
        </button>
      </div>

      {/* 3 Kartu Status Ringkas: Berlangsung, Terjadwal, Draf */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <button
          type="button"
          onClick={() => setStatusFilter('Berlangsung')}
          className="text-left bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-teal-300 shadow-xs flex items-center gap-3.5 transition cursor-pointer"
        >
          <div className="w-11 h-11 rounded-xl bg-teal-100 text-teal-800 font-black text-base flex items-center justify-center shrink-0">
            {countBerlangsung}
          </div>
          <div>
            <p className="text-sm font-extrabold text-slate-900">Berlangsung</p>
            <p className="text-[11px] text-slate-400">Sedang dimainkan</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('Terjadwal')}
          className="text-left bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-indigo-300 shadow-xs flex items-center gap-3.5 transition cursor-pointer"
        >
          <div className="w-11 h-11 rounded-xl bg-indigo-100 text-indigo-800 font-black text-base flex items-center justify-center shrink-0">
            {countTerjadwal}
          </div>
          <div>
            <p className="text-sm font-extrabold text-slate-900">Terjadwal</p>
            <p className="text-[11px] text-slate-400">Minggu ini</p>
          </div>
        </button>

        <button
          type="button"
          onClick={() => setStatusFilter('Draf')}
          className="text-left bg-white rounded-2xl p-4 border border-slate-200/80 hover:border-amber-300 shadow-xs flex items-center gap-3.5 transition cursor-pointer"
        >
          <div className="w-11 h-11 rounded-xl bg-amber-100 text-amber-800 font-black text-base flex items-center justify-center shrink-0">
            {countDraf}
          </div>
          <div>
            <p className="text-sm font-extrabold text-slate-900">Draf</p>
            <p className="text-[11px] text-slate-400">Belum lengkap</p>
          </div>
        </button>
      </div>

      {/* Tab Filter Status */}
      <div className="flex flex-wrap items-center gap-2">
        {[
          { label: `Semua (${sessions.length})`, value: 'Semua' },
          { label: `Berlangsung (${countBerlangsung})`, value: 'Berlangsung' },
          { label: `Terjadwal (${countTerjadwal})`, value: 'Terjadwal' },
          { label: `Selesai (${countSelesai})`, value: 'Selesai' },
          { label: `Draf (${countDraf})`, value: 'Draf' },
        ].map((tab) => {
          const active = statusFilter === tab.value;
          return (
            <button
              key={tab.value}
              type="button"
              onClick={() => setStatusFilter(tab.value)}
              className={`px-4 py-1.5 rounded-full text-xs font-extrabold transition cursor-pointer ${
                active
                  ? 'bg-slate-900 text-white'
                  : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Tabel Daftar Sesi Game */}
      <div className="bg-white rounded-3xl border border-slate-200/80 shadow-xs overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-100 text-[11px] font-extrabold text-slate-400">
                <th className="py-3.5 px-5">Sesi</th>
                <th className="py-3.5 px-4">Template</th>
                <th className="py-3.5 px-4">Kelas</th>
                <th className="py-3.5 px-4">Jadwal</th>
                <th className="py-3.5 px-4">Status</th>
                <th className="py-3.5 px-5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs">
              {filteredSessions.map((sesi) => (
                <tr key={sesi.id} className="hover:bg-slate-50/70 transition">
                  <td className="py-4 px-5">
                    <p className="font-extrabold text-slate-900 text-sm">{sesi.judul}</p>
                    <p className="text-[11px] text-slate-400 mt-0.5">
                      {sesi.bab} • mode {sesi.mode}
                    </p>
                  </td>

                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold ${templateBadgeStyle(
                        sesi.template
                      )}`}
                    >
                      {sesi.template}
                    </span>
                  </td>

                  <td className="py-4 px-4 font-bold text-slate-700">{sesi.kelas}</td>

                  <td className="py-4 px-4 text-slate-600 font-medium">{sesi.jadwal}</td>

                  <td className="py-4 px-4">
                    <span
                      className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold ${statusBadgeStyle(
                        sesi.status
                      )}`}
                    >
                      {sesi.status}
                    </span>
                  </td>

                  <td className="py-4 px-5 text-right">
                    <div className="inline-flex flex-wrap items-center justify-end gap-1.5">
                      {sesi.status === 'Berlangsung' && (
                        <button
                          type="button"
                          onClick={() => setSmartboardSession(sesi)}
                          className="px-3 py-1.5 rounded-lg bg-teal-500 hover:bg-teal-600 text-white text-[11px] font-extrabold transition cursor-pointer"
                        >
                          Buka di smartboard
                        </button>
                      )}

                      {sesi.status === 'Terjadwal' && (
                        <button
                          type="button"
                          onClick={() => handleStartNow(sesi)}
                          className="px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50/50 hover:bg-blue-100 text-blue-700 text-[11px] font-extrabold transition cursor-pointer"
                        >
                          Mulai sekarang
                        </button>
                      )}

                      {sesi.status === 'Selesai' && (
                        <button
                          type="button"
                          onClick={onNavigateLaporan}
                          className="px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50/50 hover:bg-blue-100 text-blue-700 text-[11px] font-extrabold transition cursor-pointer"
                        >
                          Lihat laporan
                        </button>
                      )}

                      {sesi.status === 'Draf' && (
                        <button
                          type="button"
                          onClick={() => openEditForm(sesi)}
                          className="px-3 py-1.5 rounded-lg border border-blue-200 bg-blue-50/50 hover:bg-blue-100 text-blue-700 text-[11px] font-extrabold transition cursor-pointer"
                        >
                          Lanjutkan
                        </button>
                      )}

                      <button
                        type="button"
                        onClick={() => openEditForm(sesi)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 text-[11px] font-bold transition cursor-pointer"
                      >
                        Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDuplicate(sesi)}
                        className="px-2.5 py-1.5 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-600 text-[11px] font-bold transition cursor-pointer"
                      >
                        Duplikat
                      </button>

                      <button
                        type="button"
                        onClick={() => handleDelete(sesi.id, sesi.judul)}
                        className="px-2.5 py-1.5 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600 text-[11px] font-bold transition cursor-pointer"
                      >
                        Hapus
                      </button>
                    </div>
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