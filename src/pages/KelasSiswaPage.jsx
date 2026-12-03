import React, { useState, useEffect } from 'react';
import { Plus, X, Save } from 'lucide-react';

const initialClassesData = [
  {
    id: 'kls-1',
    nama: 'XI IPA 2',
    mapel: 'Matematika',
    kode: 'KLS-7Q2',
    jumlahTotal: 32,
    students: [
      { id: 's-1', nama: 'Rara Anggraini', nis: '20261040', tim: 'Komering', status: 'Aktif' },
      { id: 's-2', nama: 'Dimas Saputra', nis: '20261041', tim: 'Ogan', status: 'Aktif' },
      { id: 's-3', nama: 'Salsabila Putri', nis: '20261042', tim: 'Lematang', status: 'Aktif' },
      { id: 's-4', nama: 'Fajar Ramadhan', nis: '20261043', tim: 'Musi', status: 'Belum login' },
      { id: 's-5', nama: 'Nadia Kusuma', nis: '20261044', tim: 'Komering', status: 'Aktif' },
      { id: 's-6', nama: 'Bagas Pratama', nis: '20261045', tim: 'Ogan', status: 'Aktif' },
      { id: 's-7', nama: 'Intan Permata', nis: '20261046', tim: 'Lematang', status: 'Aktif' },
      { id: 's-8', nama: 'Rizky Maulana', nis: '20261047', tim: 'Musi', status: 'Aktif' },
    ],
  },
  {
    id: 'kls-2',
    nama: 'X IPA 1',
    mapel: 'Matematika',
    kode: 'KLS-4M8',
    jumlahTotal: 30,
    students: [
      { id: 's-21', nama: 'Aulia Rahma', nis: '20262001', tim: 'Komering', status: 'Aktif' },
      { id: 's-22', nama: 'Bima Sakti', nis: '20262002', tim: 'Ogan', status: 'Aktif' },
      { id: 's-23', nama: 'Citra Lestari', nis: '20262003', tim: 'Lematang', status: 'Belum login' },
      { id: 's-24', nama: 'Daffa Pratama', nis: '20262004', tim: 'Musi', status: 'Aktif' },
    ],
  },
  {
    id: 'kls-3',
    nama: 'XI IPA 1',
    mapel: 'Matematika',
    kode: 'KLS-9T5',
    jumlahTotal: 31,
    students: [
      { id: 's-31', nama: 'Eka Saputra', nis: '20263001', tim: 'Komering', status: 'Aktif' },
      { id: 's-32', nama: 'Fitri Handayani', nis: '20263002', tim: 'Ogan', status: 'Aktif' },
      { id: 's-33', nama: 'Gilang Ramadhan', nis: '20263003', tim: 'Lematang', status: 'Aktif' },
    ],
  },
];

const teamList = ['Komering', 'Ogan', 'Lematang', 'Musi'];

export default function KelasSiswaPage() {
  const [classes, setClasses] = useState(() => {
    try {
      const saved = localStorage.getItem('dolan_classes_data');
      const parsed = saved ? JSON.parse(saved) : null;
      return Array.isArray(parsed) && parsed.length > 0 ? parsed : initialClassesData;
    } catch {
      return initialClassesData;
    }
  });

  useEffect(() => {
    localStorage.setItem('dolan_classes_data', JSON.stringify(classes));
  }, [classes]);

  const [selectedClassId, setSelectedClassId] = useState('kls-1');
  const [toastMsg, setToastMsg] = useState('');

  const [classModalOpen, setClassModalOpen] = useState(false);
  const [editingClassMode, setEditingClassMode] = useState(false);
  const [classForm, setClassForm] = useState({ nama: '', mapel: 'Matematika', kode: '' });

  const [studentModalOpen, setStudentModalOpen] = useState(false);
  const [editingStudentId, setEditingStudentId] = useState(null);
  const [studentForm, setStudentForm] = useState({
    nama: '',
    nis: '',
    tim: 'Komering',
    status: 'Aktif',
  });

  const activeClass = classes.find((c) => c.id === selectedClassId) || classes[0];

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const generateRandomCode = () => {
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let suffix = '';
    for (let i = 0; i < 3; i++) {
      suffix += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return `KLS-${suffix}`;
  };

  const openNewClassModal = () => {
    setEditingClassMode(false);
    setClassForm({ nama: '', mapel: 'Matematika', kode: generateRandomCode() });
    setClassModalOpen(true);
  };

  const openEditClassModal = () => {
    if (!activeClass) return;
    setEditingClassMode(true);
    setClassForm({
      nama: activeClass.nama,
      mapel: activeClass.mapel,
      kode: activeClass.kode,
    });
    setClassModalOpen(true);
  };

  const handleSaveClass = (e) => {
    e.preventDefault();
    if (!classForm.nama.trim()) return;

    if (editingClassMode && activeClass) {
      setClasses((prev) =>
        prev.map((c) =>
          c.id === activeClass.id
            ? {
                ...c,
                nama: classForm.nama.trim(),
                mapel: classForm.mapel,
                kode: classForm.kode.trim().toUpperCase(),
              }
            : c
        )
      );
      showToast(`Kelas ${classForm.nama.trim()} diperbarui!`);
    } else {
      const newClass = {
        id: `kls-${Date.now()}`,
        nama: classForm.nama.trim(),
        mapel: classForm.mapel,
        kode: classForm.kode.trim().toUpperCase() || generateRandomCode(),
        jumlahTotal: 0,
        students: [],
      };
      setClasses((prev) => [...prev, newClass]);
      setSelectedClassId(newClass.id);
      showToast(`Kelas ${newClass.nama} berhasil dibuat!`);
    }
    setClassModalOpen(false);
  };

  const openAddStudentModal = () => {
    setEditingStudentId(null);
    setStudentForm({
      nama: '',
      nis: `2026${Math.floor(1000 + Math.random() * 9000)}`,
      tim: 'Komering',
      status: 'Aktif',
    });
    setStudentModalOpen(true);
  };

  const openEditStudentModal = (student) => {
    setEditingStudentId(student.id);
    setStudentForm({
      nama: student.nama,
      nis: student.nis,
      tim: student.tim,
      status: student.status,
    });
    setStudentModalOpen(true);
  };

  const handleSaveStudent = (e) => {
    e.preventDefault();
    if (!studentForm.nama.trim() || !activeClass) return;

    setClasses((prev) =>
      prev.map((c) => {
        if (c.id !== activeClass.id) return c;
        if (editingStudentId) {
          return {
            ...c,
            students: c.students.map((s) =>
              s.id === editingStudentId ? { ...s, ...studentForm } : s
            ),
          };
        }
        return {
          ...c,
          jumlahTotal: Math.max(c.jumlahTotal, c.students.length) + 1,
          students: [...c.students, { id: `s-${Date.now()}`, ...studentForm }],
        };
      })
    );

    showToast(
      editingStudentId
        ? `Data ${studentForm.nama} diperbarui.`
        : `${studentForm.nama} ditambahkan ke ${activeClass.nama}.`
    );
    setStudentModalOpen(false);
  };

  const handleDeleteStudent = (student) => {
    if (!activeClass) return;
    setClasses((prev) =>
      prev.map((c) => {
        if (c.id !== activeClass.id) return c;
        return {
          ...c,
          jumlahTotal: Math.max(0, c.jumlahTotal - 1),
          students: c.students.filter((s) => s.id !== student.id),
        };
      })
    );
    showToast(`${student.nama} dihapus.`);
  };

  const handleRandomizeTeams = () => {
    if (!activeClass || activeClass.students.length === 0) return;
    const shuffled = [...activeClass.students].map((_, idx) => teamList[idx % teamList.length]);
    for (let i = shuffled.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }

    setClasses((prev) =>
      prev.map((c) =>
        c.id === activeClass.id
          ? {
              ...c,
              students: c.students.map((s, idx) => ({ ...s, tim: shuffled[idx] })),
            }
          : c
      )
    );
    showToast('Pembagian tim default berhasil diacak!');
  };

  const handleImportCsv = () => {
    if (!activeClass) return;
    const extra = [
      { id: `s-${Date.now()}-1`, nama: 'Putri Berliana', nis: '20261048', tim: 'Komering', status: 'Aktif' },
      { id: `s-${Date.now()}-2`, nama: 'Rezal Permadi', nis: '20261049', tim: 'Ogan', status: 'Aktif' },
    ];
    setClasses((prev) =>
      prev.map((c) =>
        c.id === activeClass.id
          ? {
              ...c,
              jumlahTotal: c.jumlahTotal + extra.length,
              students: [...c.students, ...extra],
            }
          : c
      )
    );
    showToast('2 siswa berhasil diimpor dari CSV!');
  };

  const teamBadgeStyle = (tim) => {
    switch (tim) {
      case 'Komering':
        return 'bg-[#C7D2FE] text-[#1E1B4B]';
      case 'Ogan':
        return 'bg-[#FCD34D] text-[#451A03]';
      case 'Lematang':
        return 'bg-[#5EEAD4] text-[#042F2E]';
      case 'Musi':
        return 'bg-[#FBCFE8] text-[#500724]';
      default:
        return 'bg-slate-200 text-slate-800';
    }
  };

  return (
    <div className="space-y-6">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl">
          ✨ {toastMsg}
        </div>
      )}

      {classModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">
                {editingClassMode ? 'Edit Kelas' : 'Tambah Kelas Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setClassModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveClass} className="space-y-3.5">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Nama Kelas *
                </label>
                <input
                  type="text"
                  required
                  value={classForm.nama}
                  onChange={(e) => setClassForm({ ...classForm, nama: e.target.value })}
                  placeholder="Contoh: XII IPA 1"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Mata Pelajaran
                  </label>
                  <select
                    value={classForm.mapel}
                    onChange={(e) => setClassForm({ ...classForm, mapel: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white"
                  >
                    <option value="Matematika">Matematika</option>
                    <option value="Biologi">Biologi</option>
                    <option value="Sejarah">Sejarah</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Kode Bergabung
                  </label>
                  <input
                    type="text"
                    value={classForm.kode}
                    onChange={(e) => setClassForm({ ...classForm, kode: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm font-mono font-bold border border-slate-200 rounded-xl uppercase"
                  />
                </div>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setClassModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-extrabold hover:bg-blue-700 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {studentModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">
                {editingStudentId ? 'Edit Siswa' : 'Tambah Siswa Baru'}
              </h3>
              <button
                type="button"
                onClick={() => setStudentModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSaveStudent} className="space-y-3.5">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Nama Siswa *
                </label>
                <input
                  type="text"
                  required
                  value={studentForm.nama}
                  onChange={(e) => setStudentForm({ ...studentForm, nama: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    NIS
                  </label>
                  <input
                    type="text"
                    required
                    value={studentForm.nis}
                    onChange={(e) => setStudentForm({ ...studentForm, nis: e.target.value })}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                  />
                </div>

                <div>
                  <label className="block text-xs font-extrabold text-slate-600 mb-1">
                    Tim Default
                  </label>
                  <select
                    value={studentForm.tim}
                    onChange={(e) => setStudentForm({ ...studentForm, tim: e.target.value })}
                    className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white"
                  >
                    {teamList.map((t) => (
                      <option key={t} value={t}>
                        {t}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Status Akun
                </label>
                <select
                  value={studentForm.status}
                  onChange={(e) => setStudentForm({ ...studentForm, status: e.target.value })}
                  className="w-full px-3 py-2.5 text-sm border border-slate-200 rounded-xl bg-white"
                >
                  <option value="Aktif">Aktif</option>
                  <option value="Belum login">Belum login</option>
                </select>
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setStudentModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 text-white text-xs font-extrabold hover:bg-blue-700 cursor-pointer"
                >
                  <Save className="w-3.5 h-3.5" />
                  <span>Simpan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      <div>
        <h1 className="text-2xl font-black text-slate-900">Kelas & siswa</h1>
        <p className="text-xs sm:text-sm text-slate-500 mt-0.5">
          Siswa bergabung ke kelas dengan kode kelas. Tim default dipakai otomatis di Rebut Sawah.
        </p>
      </div>

      <div className="flex flex-col lg:flex-row gap-6 items-start">
        <div className="w-full lg:w-72 shrink-0 space-y-3">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-black text-slate-900">Kelas saya</h2>
            <button
              type="button"
              onClick={openNewClassModal}
              className="inline-flex items-center gap-1 px-3.5 py-1.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-xs transition cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Kelas</span>
            </button>
          </div>

          <div className="space-y-3">
            {classes.map((kls) => {
              const isSelected = kls.id === activeClass?.id;
              return (
                <div
                  key={kls.id}
                  onClick={() => setSelectedClassId(kls.id)}
                  className={`bg-white rounded-2xl p-4 transition cursor-pointer ${
                    isSelected
                      ? 'border-2 border-blue-600 shadow-xs'
                      : 'border border-slate-200/80 hover:border-blue-300'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-black text-slate-900 text-sm">{kls.nama}</span>
                    <span className="text-[11px] font-medium text-slate-400">
                      {Math.max(kls.jumlahTotal, kls.students.length)} siswa
                    </span>
                  </div>
                  <p className="text-xs text-slate-500 mt-1.5">
                    Kode bergabung:{' '}
                    <strong className="font-extrabold text-slate-900">{kls.kode}</strong>
                  </p>
                </div>
              );
            })}
          </div>
        </div>

        {activeClass && (
          <div className="flex-1 w-full min-w-0 bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
            <div>
              <h2 className="text-lg font-black text-slate-900">{activeClass.nama}</h2>
              <p className="text-xs text-slate-500 mt-0.5">
                {activeClass.mapel} • {Math.max(activeClass.jumlahTotal, activeClass.students.length)} siswa • kode bergabung{' '}
                {activeClass.kode} (ditampilkan {activeClass.students.length} siswa)
              </p>

              <div className="flex flex-wrap items-center gap-2 mt-4">
                <button
                  type="button"
                  onClick={openEditClassModal}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold transition cursor-pointer"
                >
                  Edit kelas
                </button>
                <button
                  type="button"
                  onClick={handleImportCsv}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold transition cursor-pointer"
                >
                  Impor CSV
                </button>
                <button
                  type="button"
                  onClick={handleRandomizeTeams}
                  className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold transition cursor-pointer"
                >
                  Bagi tim acak
                </button>
                <button
                  type="button"
                  onClick={openAddStudentModal}
                  className="inline-flex items-center gap-1 px-3.5 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold transition cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Tambah siswa</span>
                </button>
              </div>
            </div>

            <div className="overflow-x-auto pb-2">
              <table className="w-full text-left border-collapse min-w-[560px]">
                <thead>
                  <tr className="border-b border-slate-100 text-[11px] font-extrabold text-slate-400">
                    <th className="py-3 px-2.5 w-10">No</th>
                    <th className="py-3 px-2.5">Nama</th>
                    <th className="py-3 px-2.5">NIS</th>
                    <th className="py-3 px-2.5">Tim default</th>
                    <th className="py-3 px-2.5">Akun</th>
                    <th className="py-3 px-2.5 text-right"></th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100 text-xs">
                  {activeClass.students.map((siswa, idx) => (
                    <tr key={siswa.id} className="hover:bg-slate-50/70 transition">
                      <td className="py-3.5 px-2.5 font-bold text-slate-400">{idx + 1}</td>
                      <td className="py-3.5 px-2.5 font-extrabold text-slate-900">
                        {siswa.nama}
                      </td>
                      <td className="py-3.5 px-2.5 text-slate-600 font-medium">
                        {siswa.nis}
                      </td>
                      <td className="py-3.5 px-2.5">
                        <span
                          className={`inline-block px-3 py-1 rounded-full text-[11px] font-extrabold ${teamBadgeStyle(
                            siswa.tim
                          )}`}
                        >
                          {siswa.tim}
                        </span>
                      </td>
                      <td className="py-3.5 px-2.5 font-bold">
                        <span
                          className={
                            siswa.status === 'Aktif' ? 'text-teal-600' : 'text-orange-500'
                          }
                        >
                          {siswa.status}
                        </span>
                      </td>
                      <td className="py-3.5 px-2.5 text-right">
                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditStudentModal(siswa)}
                            className="px-2.5 py-1 rounded-lg border border-slate-200 hover:bg-slate-100 text-slate-700 text-[11px] font-bold cursor-pointer"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDeleteStudent(siswa)}
                            className="px-2.5 py-1 rounded-lg border border-rose-200 hover:bg-rose-50 text-rose-600 text-[11px] font-bold cursor-pointer"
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
        )}
      </div>
    </div>
  );
}