import React, { useState, useEffect } from 'react';
import {
  Search,
  Plus,
  Play,
  Edit3,
  Trash2,
  FolderPlus,
  CheckCircle2,
  X,
  Save,
} from 'lucide-react';

const defaultQuizzes = [
  {
    id: 'bab-3',
    kode: 'B3',
    badgeBg: 'bg-sky-100 text-sky-700',
    judul: 'Bab 3 - Barisan dan deret',
    mapel: 'Matematika',
    kelas: 'Kelas XI',
    distribusi: { rendah: 45, sedang: 35, hots: 20 },
  },
  {
    id: 'bab-2',
    kode: 'B2',
    badgeBg: 'bg-violet-100 text-violet-700',
    judul: 'Bab 2 - Fungsi',
    mapel: 'Matematika',
    kelas: 'Kelas XI',
    distribusi: { rendah: 50, sedang: 30, hots: 20 },
  },
  {
    id: 'bab-1',
    kode: 'B1',
    badgeBg: 'bg-emerald-100 text-emerald-700',
    judul: 'Bab 1 - Eksponen dan logaritma',
    mapel: 'Matematika',
    kelas: 'Kelas X',
    distribusi: { rendah: 35, sedang: 45, hots: 20 },
  },
  {
    id: 'bio-1',
    kode: 'SG',
    badgeBg: 'bg-rose-100 text-rose-700',
    judul: 'Sistem gerak manusia',
    mapel: 'Biologi',
    kelas: 'Kelas XI',
    distribusi: { rendah: 55, sedang: 30, hots: 15 },
  },
  {
    id: 'sej-1',
    kode: 'PN',
    badgeBg: 'bg-amber-100 text-amber-800',
    judul: 'Pergerakan nasional',
    mapel: 'Sejarah',
    kelas: 'Kelas XI',
    distribusi: { rendah: 60, sedang: 25, hots: 15 },
  },
];

export default function BankSoalPage({
  questions,
  onNavigateAdd,
  onNavigateSession,
  onEditQuestion,
  onDeleteQuestion,
}) {
  const [quizzes, setQuizzes] = useState(() => {
    const saved = localStorage.getItem('gameedu_quizzes');
    return saved ? JSON.parse(saved) : defaultQuizzes;
  });

  useEffect(() => {
    localStorage.setItem('gameedu_quizzes', JSON.stringify(quizzes));
  }, [quizzes]);

  const [searchQuery, setSearchQuery] = useState('');
  const [selectedMapel, setSelectedMapel] = useState('Semua');
  const [selectedQuizBab, setSelectedQuizBab] = useState('Bab 3 - Barisan dan deret');
  const [toastMsg, setToastMsg] = useState('');

  // State Modal Tambah / Edit Kuis Bab
  const [quizModalOpen, setQuizModalOpen] = useState(false);
  const [editingQuizId, setEditingQuizId] = useState(null);
  const [quizForm, setQuizForm] = useState({
    kode: '',
    judul: '',
    mapel: 'Matematika',
    kelas: 'Kelas XI',
  });

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const openNewQuizModal = () => {
    setEditingQuizId(null);
    setQuizForm({
      kode: 'B4',
      judul: '',
      mapel: 'Matematika',
      kelas: 'Kelas XI',
    });
    setQuizModalOpen(true);
  };

  const openEditQuizModal = (quiz) => {
    setEditingQuizId(quiz.id);
    setQuizForm({
      kode: quiz.kode,
      judul: quiz.judul,
      mapel: quiz.mapel,
      kelas: quiz.kelas,
    });
    setQuizModalOpen(true);
  };

  const handleSaveQuiz = (e) => {
    e.preventDefault();
    if (!quizForm.judul.trim()) return;

    if (editingQuizId) {
      setQuizzes((prev) =>
        prev.map((q) =>
          q.id === editingQuizId
            ? {
                ...q,
                kode: quizForm.kode.toUpperCase() || 'QZ',
                judul: quizForm.judul.trim(),
                mapel: quizForm.mapel,
                kelas: quizForm.kelas,
              }
            : q
        )
      );
      setSelectedQuizBab(quizForm.judul.trim());
      showToast('Data bab kuis berhasil diperbarui!');
    } else {
      const newQuiz = {
        id: `quiz-${Date.now()}`,
        kode: quizForm.kode.toUpperCase() || 'QZ',
        badgeBg: 'bg-indigo-100 text-indigo-700',
        judul: quizForm.judul.trim(),
        mapel: quizForm.mapel,
        kelas: quizForm.kelas,
        distribusi: { rendah: 40, sedang: 40, hots: 20 },
      };
      setQuizzes((prev) => [...prev, newQuiz]);
      setSelectedQuizBab(newQuiz.judul);
      showToast(`Kuis "${newQuiz.judul}" berhasil ditambahkan!`);
    }
    setQuizModalOpen(false);
  };

  const handleDeleteQuiz = (quiz) => {
    if (quizzes.length <= 1) {
      showToast('Minimal harus tersisa 1 kuis bab di bank soal.');
      return;
    }
    const updated = quizzes.filter((q) => q.id !== quiz.id);
    setQuizzes(updated);
    if (selectedQuizBab === quiz.judul && updated.length > 0) {
      setSelectedQuizBab(updated[0].judul);
    }
    showToast(`Kuis "${quiz.judul}" dihapus.`);
  };

  const filteredQuizzes = quizzes.filter((quiz) => {
    const matchMapel = selectedMapel === 'Semua' || quiz.mapel === selectedMapel;
    const matchSearch =
      quiz.judul.toLowerCase().includes(searchQuery.toLowerCase()) ||
      quiz.mapel.toLowerCase().includes(searchQuery.toLowerCase());
    return matchMapel && matchSearch;
  });

  const questionsInSelectedQuiz = questions.filter((q) => {
    const matchBab = q.bab === selectedQuizBab;
    const matchSearch = searchQuery
      ? q.pertanyaan.toLowerCase().includes(searchQuery.toLowerCase()) || matchBab
      : matchBab;
    return matchSearch;
  });

  const bloomBadgeStyle = {
    C1: 'bg-sky-100 text-sky-700',
    C2: 'bg-sky-100 text-sky-700',
    C3: 'bg-amber-100 text-amber-800',
    C4: 'bg-rose-100 text-rose-700',
    C5: 'bg-rose-100 text-rose-700',
    C6: 'bg-purple-100 text-purple-700',
  };

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl">
          ✨ {toastMsg}
        </div>
      )}

      {/* Modal Tambah / Edit Kuis Bab */}
      {quizModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">
                {editingQuizId ? 'Edit Kuis Bab' : 'Tambah Kuis Bab Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setQuizModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveQuiz} className="space-y-3.5">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">Kode</label>
                  <input
                    type="text"
                    maxLength={3}
                    value={quizForm.kode}
                    onChange={(e) => setQuizForm({ ...quizForm, kode: e.target.value })}
                    placeholder="B4"
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl"
                  />
                </div>
                <div className="col-span-2">
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">Mata Pelajaran</label>
                  <select
                    value={quizForm.mapel}
                    onChange={(e) => setQuizForm({ ...quizForm, mapel: e.target.value })}
                    className="w-full px-3 py-2 text-sm border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="Matematika">Matematika</option>
                    <option value="Biologi">Biologi</option>
                    <option value="Sejarah">Sejarah</option>
                    <option value="Informatika">Informatika</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Nama Bab / Kuis *</label>
                <input
                  type="text"
                  required
                  value={quizForm.judul}
                  onChange={(e) => setQuizForm({ ...quizForm, judul: e.target.value })}
                  placeholder="Contoh: Bab 4 - Matriks"
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">Tingkat Kelas</label>
                <input
                  type="text"
                  value={quizForm.kelas}
                  onChange={(e) => setQuizForm({ ...quizForm, kelas: e.target.value })}
                  placeholder="Kelas XI"
                  className="w-full px-3.5 py-2 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setQuizModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-extrabold hover:bg-blue-700 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan Kuis</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Header Bank Soal */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black text-slate-900">Bank soal</h1>
          <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
            Kuis adalah kumpulan soal per bab. Satu kuis bisa dipakai di banyak sesi game.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={openNewQuizModal}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-slate-700 text-xs font-extrabold transition cursor-pointer"
          >
            <FolderPlus className="w-4 h-4 text-blue-600" />
            <span>+ Tambah kuis baru</span>
          </button>

          <button
            type="button"
            onClick={() => onNavigateSession(selectedQuizBab, 'Speed Clash')}
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-sm transition cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Buat sesi</span>
          </button>
        </div>
      </div>

      {/* Pencarian & Pill Filter Mapel */}
      <div className="flex flex-col md:flex-row md:items-center gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-3" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Cari kuis atau bab..."
            className="w-full pl-10 pr-4 py-2.5 text-xs sm:text-sm bg-white border border-slate-200 rounded-2xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {['Semua', 'Matematika', 'Biologi', 'Sejarah', 'Informatika'].map((mapel) => {
            const active = selectedMapel === mapel;
            return (
              <button
                key={mapel}
                type="button"
                onClick={() => setSelectedMapel(mapel)}
                className={`px-4 py-2 rounded-full text-xs font-extrabold transition cursor-pointer ${
                  active
                    ? 'bg-slate-900 text-white shadow-xs'
                    : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-50'
                }`}
              >
                {mapel}
              </button>
            );
          })}
        </div>
      </div>

      {/* Grid Kartu Kuis per Bab */}
      <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
        {filteredQuizzes.map((quiz) => {
          const isSelected = selectedQuizBab === quiz.judul;
          const actualCount = questions.filter((q) => q.bab === quiz.judul).length;

          return (
            <div
              key={quiz.id}
              onClick={() => setSelectedQuizBab(quiz.judul)}
              className={`bg-white rounded-3xl p-5 transition cursor-pointer flex flex-col justify-between ${
                isSelected
                  ? 'border-2 border-blue-600 shadow-md shadow-blue-600/10'
                  : 'border border-slate-200/90 hover:border-blue-300'
              }`}
            >
              <div>
                <div className="flex items-start gap-3">
                  <div
                    className={`w-11 h-11 rounded-2xl font-black text-sm flex items-center justify-center shrink-0 ${quiz.badgeBg}`}
                  >
                    {quiz.kode}
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-black text-slate-900 text-sm truncate">
                      {quiz.judul}
                    </h3>
                    <p className="text-xs text-slate-500 mt-0.5">
                      {quiz.mapel} • {quiz.kelas}
                    </p>
                  </div>
                </div>

                <div className="mt-4 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="font-extrabold text-slate-700">{actualCount} soal tersimpan</span>
                    <span className="text-[11px] text-slate-400">Sebaran level</span>
                  </div>
                  <div className="h-2 w-full rounded-full bg-slate-100 overflow-hidden flex gap-0.5">
                    <div
                      style={{ width: `${quiz.distribusi.rendah}%` }}
                      className="bg-sky-400 h-full"
                    />
                    <div
                      style={{ width: `${quiz.distribusi.sedang}%` }}
                      className="bg-emerald-400 h-full"
                    />
                    <div
                      style={{ width: `${quiz.distribusi.hots}%` }}
                      className="bg-rose-400 h-full"
                    />
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-100 flex items-center gap-2">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    setSelectedQuizBab(quiz.judul);
                  }}
                  className={`flex-1 py-2 rounded-xl text-xs font-extrabold transition cursor-pointer ${
                    isSelected
                      ? 'bg-blue-50 text-blue-700'
                      : 'bg-slate-50 hover:bg-slate-100 text-slate-700'
                  }`}
                >
                  Lihat soal
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    openEditQuizModal(quiz);
                  }}
                  className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-blue-600 hover:bg-blue-50 transition cursor-pointer"
                  title="Edit bab"
                >
                  <Edit3 className="w-3.5 h-3.5" />
                </button>
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDeleteQuiz(quiz);
                  }}
                  className="p-2 rounded-xl border border-slate-200 text-slate-500 hover:text-rose-600 hover:bg-rose-50 transition cursor-pointer"
                  title="Hapus bab"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          );
        })}
      </div>

      {/* Legenda Level Kognitif */}
      <div className="flex flex-wrap items-center gap-4 text-[11px] font-bold text-slate-500 px-1">
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-sky-400" /> C1–C2 (Dasar)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" /> C3 (Aplikasi)
        </span>
        <span className="inline-flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" /> C4+ (HOTS)
        </span>
      </div>

      {/* Tabel Rincian Soal dalam Kuis Terpilih */}
      <div className="bg-white rounded-3xl p-5 sm:p-6 border border-slate-200/90 shadow-sm space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h2 className="text-base font-black text-slate-900">
              Soal dalam kuis: {selectedQuizBab}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              Klik tambah soal untuk menambah butir pertanyaan ke dalam bab ini
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => onNavigateSession(selectedQuizBab, 'Speed Clash')}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-700 text-white text-xs font-extrabold transition cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" />
              <span>Mainkan</span>
            </button>
            <button
              type="button"
              onClick={() => onNavigateAdd(selectedQuizBab)}
              className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>+ Tambah soal ke kuis</span>
            </button>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-slate-200 text-[11px] font-extrabold text-slate-400 uppercase tracking-wider">
                <th className="py-3 px-3 w-12">No</th>
                <th className="py-3 px-3">Isi soal</th>
                <th className="py-3 px-3 w-24">Bloom</th>
                <th className="py-3 px-3 w-32">Tipe</th>
                <th className="py-3 px-3 w-24">Waktu</th>
                <th className="py-3 px-3 w-28 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {questionsInSelectedQuiz.length > 0 ? (
                questionsInSelectedQuiz.map((q, index) => (
                  <tr key={q.id} className="hover:bg-slate-50/80 transition">
                    <td className="py-3.5 px-3 font-bold text-slate-400">{index + 1}</td>
                    <td className="py-3.5 px-3">
                      <p className="font-bold text-slate-900">{q.pertanyaan}</p>
                      <p className="text-[11px] text-emerald-700 font-semibold mt-0.5 flex items-center gap-1">
                        <CheckCircle2 className="w-3 h-3" />
                        <span>
                          {q.tipe === 'Esai'
                            ? `Kunci Esai: ${q.kunciEsai}`
                            : `Kunci: ${q.kunci} (${q.opsi?.[q.kunci] || ''})`}
                        </span>
                      </p>
                    </td>
                    <td className="py-3.5 px-3">
                      <span
                        className={`inline-block px-2.5 py-1 rounded-lg text-xs font-black ${
                          bloomBadgeStyle[q.bloom] || 'bg-slate-100 text-slate-700'
                        }`}
                      >
                        {q.bloom}
                      </span>
                    </td>
                    <td className="py-3.5 px-3 text-xs font-semibold text-slate-600">
                      {q.tipe}
                    </td>
                    <td className="py-3.5 px-3 text-xs font-semibold text-slate-600">
                      {q.durasi} dtk
                    </td>
                    <td className="py-3.5 px-3 text-right">
                      <div className="inline-flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => onEditQuestion(q)}
                          className="text-xs font-extrabold text-blue-600 hover:underline cursor-pointer"
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteQuestion(q.id)}
                          className="text-xs font-extrabold text-rose-600 hover:underline cursor-pointer"
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-xs text-slate-400">
                    Belum ada butir soal tersimpan di bab ini. Klik tombol{' '}
                    <strong className="text-blue-600">+ Tambah soal ke kuis</strong> di atas.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}