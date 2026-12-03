import React, { useState, useEffect } from 'react';
import { Monitor, X, Save, KeyRound, Plus, AlertTriangle } from 'lucide-react';

const initialSettingsData = {
  profil: {
    nama: 'Rezal Permadi',
    email: 'guru@sekolah.sch.id',
    mapel: 'Matematika',
    sekolah: 'SMA Negeri 1 Belitang',
  },
  smartboards: [
    {
      id: 'sb-1',
      nama: 'Smartboard ruang XI IPA 2',
      status: 'Aktif sekarang · terhubung 07.31',
      aktif: true,
    },
    {
      id: 'sb-2',
      nama: 'Smartboard laboratorium',
      status: 'Terakhir dipakai Jumat 28 Nov',
      aktif: false,
    },
  ],
  preferensi: {
    durasiDefault: '30 detik',
    modeDefault: 'Latihan (semua main sampai akhir)',
    tampilkanPembahasan: true,
    efekSuara: true,
    acakOpsi: true,
  },
  keamanan: {
    keluarOtomatis: '30 menit tidak aktif',
    pengingatSesi: true,
    ringkasanMingguan: false,
  },
  privasi: {
    hapusAkhirTahun: true,
  },
};

export default function PengaturanPage({ user, onUpdateUser, onLogout }) {
  const [settings, setSettings] = useState(() => {
    try {
      const saved = localStorage.getItem('dolan_settings_v2');
      if (saved) return JSON.parse(saved);
    } catch {
      // ignore error
    }
    return {
      ...initialSettingsData,
      profil: {
        ...initialSettingsData.profil,
        nama: user?.nama || initialSettingsData.profil.nama,
        email: user?.email || initialSettingsData.profil.email,
      },
    };
  });

  useEffect(() => {
    localStorage.setItem('dolan_settings_v2', JSON.stringify(settings));
  }, [settings]);

  const [toastMsg, setToastMsg] = useState('');
  const [sbModalOpen, setSbModalOpen] = useState(false);
  const [newSbName, setNewSbName] = useState('');
  const [newSbCode, setNewSbCode] = useState('');

  const [pwdModalOpen, setPwdModalOpen] = useState(false);
  const [pwdForm, setPwdForm] = useState({ lama: '', baru: '', konfirmasi: '' });

  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleteConfirmText, setDeleteConfirmText] = useState('');

  const showToast = (msg) => {
    setToastMsg(msg);
    setTimeout(() => setToastMsg(''), 3000);
  };

  const initials = (settings.profil.nama || 'RZ')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  const handleSaveProfil = (e) => {
    e.preventDefault();
    localStorage.setItem('dolan_settings_v2', JSON.stringify(settings));
    if (onUpdateUser) {
      onUpdateUser({
        ...user,
        nama: settings.profil.nama,
        email: settings.profil.email,
      });
    }
    showToast('Profil guru berhasil disimpan!');
  };

  const handleDisconnectSb = (id, nama) => {
    setSettings((prev) => ({
      ...prev,
      smartboards: prev.smartboards.filter((item) => item.id !== id),
    }));
    showToast(`Koneksi ${nama} diputuskan.`);
  };

  const handleConnectSb = (e) => {
    e.preventDefault();
    if (!newSbName.trim()) return;
    const added = {
      id: `sb-${Date.now()}`,
      nama: newSbName.trim(),
      status: 'Aktif sekarang · baru saja terhubung',
      aktif: true,
    };
    setSettings((prev) => ({
      ...prev,
      smartboards: [added, ...prev.smartboards],
    }));
    setNewSbName('');
    setNewSbCode('');
    setSbModalOpen(false);
    showToast(`${added.nama} berhasil dihubungkan!`);
  };

  const handleSavePassword = (e) => {
    e.preventDefault();
    if (!pwdForm.baru || pwdForm.baru !== pwdForm.konfirmasi) {
      showToast('Konfirmasi kata sandi baru tidak cocok!');
      return;
    }
    setPwdForm({ lama: '', baru: '', konfirmasi: '' });
    setPwdModalOpen(false);
    showToast('Kata sandi akun berhasil diperbarui!');
  };

  const handleExportClassData = () => {
    const savedClasses = localStorage.getItem('dolan_classes_data');
    const classes = savedClasses ? JSON.parse(savedClasses) : [];
    const rows = [
      ['Kelas', 'Mata Pelajaran', 'Kode Bergabung', 'Nama Siswa', 'NIS', 'Tim Default', 'Status'],
    ];

    classes.forEach((kls) => {
      (kls.students || []).forEach((s) => {
        rows.push([kls.nama, kls.mapel, kls.kode, `"${s.nama}"`, s.nis, s.tim, s.status]);
      });
    });

    if (rows.length === 1) {
      rows.push(['XI IPA 2', 'Matematika', 'KLS-7Q2', 'Rara Anggraini', '20261040', 'Komering', 'Aktif']);
    }

    const csvContent = 'data:text/csv;charset=utf-8,' + rows.map((r) => r.join(',')).join('\n');
    const link = document.createElement('a');
    link.setAttribute('href', encodeURI(csvContent));
    link.setAttribute('download', 'Ekspor_Data_Kelas_DOLAN.csv');
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Data seluruh kelas & siswa berhasil diekspor (.csv)!');
  };

  const handleConfirmDeleteAccount = (e) => {
    e.preventDefault();
    if (deleteConfirmText !== 'HAPUS') {
      showToast('Ketik HAPUS dengan huruf kapital untuk konfirmasi.');
      return;
    }
    localStorage.removeItem('dolan_settings_v2');
    localStorage.removeItem('dolan_classes_data');
    localStorage.removeItem('gameedu_active_user');
    setDeleteModalOpen(false);
    if (onLogout) onLogout();
  };

  const ToggleSwitch = ({ checked, onChange }) => (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      onClick={() => onChange(!checked)}
      className={`relative inline-flex h-6 w-11 shrink-0 cursor-pointer rounded-full border-2 border-transparent transition-colors duration-200 focus:outline-none ${
        checked ? 'bg-blue-600' : 'bg-slate-200'
      }`}
    >
      <span
        className={`pointer-events-none inline-block h-5 w-5 transform rounded-full bg-white shadow-xs transition duration-200 ${
          checked ? 'translate-x-5' : 'translate-x-0'
        }`}
      />
    </button>
  );

  return (
    <div className="space-y-6 pb-10">
      {toastMsg && (
        <div className="fixed bottom-5 right-5 z-50 bg-slate-900 text-white text-xs font-bold px-4 py-3 rounded-2xl shadow-xl">
          ✨ {toastMsg}
        </div>
      )}

      {/* MODAL HUBUNGKAN SMARTBOARD */}
      {sbModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">Hubungkan Smartboard</h3>
              <button
                type="button"
                onClick={() => setSbModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleConnectSb} className="space-y-3.5">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Nama Ruangan / Smartboard *
                </label>
                <input
                  type="text"
                  required
                  value={newSbName}
                  onChange={(e) => setNewSbName(e.target.value)}
                  placeholder="Contoh: Smartboard ruang X IPA 1"
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Kode Pairing Layar (6 digit)
                </label>
                <input
                  type="text"
                  value={newSbCode}
                  onChange={(e) => setNewSbCode(e.target.value.toUpperCase())}
                  placeholder="Contoh: SB-849"
                  className="w-full px-3.5 py-2.5 text-sm font-mono font-bold border border-slate-200 rounded-xl uppercase"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setSbModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5" />
                  <span>Hubungkan</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL GANTI KATA SANDI */}
      {pwdModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h3 className="text-base font-black text-slate-900">Ganti Kata Sandi</h3>
              <button
                type="button"
                onClick={() => setPwdModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <form onSubmit={handleSavePassword} className="space-y-3.5">
              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Kata Sandi Saat Ini
                </label>
                <input
                  type="password"
                  required
                  value={pwdForm.lama}
                  onChange={(e) => setPwdForm({ ...pwdForm, lama: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Kata Sandi Baru
                </label>
                <input
                  type="password"
                  required
                  value={pwdForm.baru}
                  onChange={(e) => setPwdForm({ ...pwdForm, baru: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div>
                <label className="block text-xs font-extrabold text-slate-600 mb-1">
                  Konfirmasi Kata Sandi Baru
                </label>
                <input
                  type="password"
                  required
                  value={pwdForm.konfirmasi}
                  onChange={(e) => setPwdForm({ ...pwdForm, konfirmasi: e.target.value })}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-200 rounded-xl"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setPwdModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold cursor-pointer"
                >
                  <KeyRound className="w-3.5 h-3.5" />
                  <span>Simpan Kata Sandi</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* MODAL KONFIRMASI HAPUS AKUN */}
      {deleteModalOpen && (
        <div className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl space-y-4 border border-rose-200">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2 text-rose-600">
                <AlertTriangle className="w-5 h-5" />
                <h3 className="text-base font-black">Hapus Akun Permanen</h3>
              </div>
              <button
                type="button"
                onClick={() => setDeleteModalOpen(false)}
                className="p-1.5 rounded-xl text-slate-400 hover:bg-slate-100 cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-xs text-slate-600 leading-relaxed">
              Tindakan ini akan menghapus seluruh profil guru, data kelas, serta riwayat sesi lokal dari browser ini. Ketik <strong>HAPUS</strong> di bawah untuk melanjutkan.
            </p>

            <form onSubmit={handleConfirmDeleteAccount} className="space-y-3.5">
              <input
                type="text"
                required
                value={deleteConfirmText}
                onChange={(e) => setDeleteConfirmText(e.target.value)}
                placeholder="Ketik HAPUS"
                className="w-full px-3.5 py-2.5 text-sm font-mono font-bold border border-rose-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-rose-500"
              />

              <div className="pt-1 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDeleteModalOpen(false)}
                  className="px-4 py-2 rounded-xl border border-slate-200 text-xs font-extrabold text-slate-600 cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold cursor-pointer"
                >
                  Ya, Hapus Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* JUDUL HALAMAN */}
      <div>
        <h1 className="text-2xl font-black text-slate-900">Pengaturan</h1>
      </div>

      {/* KARTU 1: PROFIL GURU */}
      <form
        onSubmit={handleSaveProfil}
        className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5"
      >
        <h2 className="text-base font-black text-slate-900">Profil guru</h2>

        <div className="flex items-center gap-4">
          <div className="w-14 h-14 rounded-2xl bg-teal-400 text-slate-950 font-black text-lg flex items-center justify-center shrink-0">
            {initials}
          </div>
          <button
            type="button"
            onClick={() => showToast('Avatar diperbarui dari inisial nama guru.')}
            className="px-3.5 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold transition cursor-pointer"
          >
            Ganti foto
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
              Nama lengkap
            </label>
            <input
              type="text"
              value={settings.profil.nama}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  profil: { ...settings.profil, nama: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
              Email
            </label>
            <input
              type="email"
              value={settings.profil.email}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  profil: { ...settings.profil, email: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
              Mapel utama
            </label>
            <select
              value={settings.profil.mapel}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  profil: { ...settings.profil, mapel: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Matematika">Matematika</option>
              <option value="Biologi">Biologi</option>
              <option value="Sejarah">Sejarah</option>
              <option value="Informatika">Informatika</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
              Sekolah
            </label>
            <input
              type="text"
              value={settings.profil.sekolah}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  profil: { ...settings.profil, sekolah: e.target.value },
                })
              }
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
        </div>

        <div className="flex justify-end pt-1">
          <button
            type="submit"
            className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-700 text-white text-xs font-extrabold shadow-xs transition cursor-pointer"
          >
            <Save className="w-3.5 h-3.5" />
            <span>Simpan profil</span>
          </button>
        </div>
      </form>

      {/* KARTU 2: SMARTBOARD TERHUBUNG */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h2 className="text-base font-black text-slate-900">Smartboard terhubung</h2>
          <button
            type="button"
            onClick={() => setSbModalOpen(true)}
            className="px-4 py-2 rounded-xl bg-teal-600 hover:bg-teal-700 text-white text-xs font-extrabold shadow-xs transition cursor-pointer"
          >
            Hubungkan smartboard
          </button>
        </div>

        <div className="divide-y divide-slate-100">
          {settings.smartboards.length > 0 ? (
            settings.smartboards.map((sb) => (
              <div
                key={sb.id}
                className="py-3.5 first:pt-1 last:pb-1 flex items-center justify-between gap-4"
              >
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center shrink-0">
                    <Monitor className="w-4 h-4" />
                  </div>
                  <div>
                    <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                      {sb.nama}
                    </p>
                    <p
                      className={`text-[11px] font-medium mt-0.5 ${
                        sb.aktif ? 'text-teal-600' : 'text-slate-400'
                      }`}
                    >
                      {sb.status}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => handleDisconnectSb(sb.id, sb.nama)}
                  className="px-3 py-1.5 rounded-xl border border-rose-200 hover:bg-rose-50 text-rose-600 text-xs font-bold transition cursor-pointer"
                >
                  Putuskan
                </button>
              </div>
            ))
          ) : (
            <p className="text-xs text-slate-400 py-3">
              Belum ada perangkat smartboard yang terhubung.
            </p>
          )}
        </div>
      </div>

      {/* KARTU 3: PREFERENSI GAME */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
        <h2 className="text-base font-black text-slate-900">Preferensi game</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
              Durasi default per soal
            </label>
            <select
              value={settings.preferensi.durasiDefault}
              onChange={(e) => {
                setSettings({
                  ...settings,
                  preferensi: { ...settings.preferensi, durasiDefault: e.target.value },
                });
                showToast(`Durasi default diubah ke ${e.target.value}`);
              }}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="15 detik">15 detik</option>
              <option value="20 detik">20 detik</option>
              <option value="30 detik">30 detik</option>
              <option value="45 detik">45 detik</option>
              <option value="60 detik">60 detik</option>
            </select>
          </div>

          <div>
            <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
              Mode default
            </label>
            <select
              value={settings.preferensi.modeDefault}
              onChange={(e) => {
                setSettings({
                  ...settings,
                  preferensi: { ...settings.preferensi, modeDefault: e.target.value },
                });
                showToast(`Mode default diubah ke ${e.target.value}`);
              }}
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="Latihan (semua main sampai akhir)">
                Latihan (semua main sampai akhir)
              </option>
              <option value="Arena (eliminasi tiap babak)">
                Arena (eliminasi tiap babak)
              </option>
            </select>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                Tampilkan pembahasan
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Pembahasan muncul di HP siswa setelah jawaban dibuka
              </p>
            </div>
            <ToggleSwitch
              checked={settings.preferensi.tampilkanPembahasan}
              onChange={(val) =>
                setSettings({
                  ...settings,
                  preferensi: { ...settings.preferensi, tampilkanPembahasan: val },
                })
              }
            />
          </div>

          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                Efek suara di smartboard
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Bunyi saat timer habis dan saat petak direbut
              </p>
            </div>
            <ToggleSwitch
              checked={settings.preferensi.efekSuara}
              onChange={(val) =>
                setSettings({
                  ...settings,
                  preferensi: { ...settings.preferensi, efekSuara: val },
                })
              }
            />
          </div>

          <div className="py-3.5 pb-1 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                Acak urutan opsi jawaban
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Mengurangi siswa saling menyontek pilihan huruf
              </p>
            </div>
            <ToggleSwitch
              checked={settings.preferensi.acakOpsi}
              onChange={(val) =>
                setSettings({
                  ...settings,
                  preferensi: { ...settings.preferensi, acakOpsi: val },
                })
              }
            />
          </div>
        </div>
      </div>

      {/* KARTU 4: KEAMANAN DAN NOTIFIKASI */}
      <div className="bg-white rounded-3xl p-6 border border-slate-200/80 shadow-xs space-y-5">
        <h2 className="text-base font-black text-slate-900">Keamanan dan notifikasi</h2>

        <div>
          <label className="block text-[11px] font-bold text-slate-500 mb-1.5">
            Keluar otomatis di smartboard
          </label>
          <div className="flex flex-wrap items-center gap-3">
            <select
              value={settings.keamanan.keluarOtomatis}
              onChange={(e) =>
                setSettings({
                  ...settings,
                  keamanan: { ...settings.keamanan, keluarOtomatis: e.target.value },
                })
              }
              className="w-full sm:w-80 px-3.5 py-2.5 text-xs sm:text-sm font-medium text-slate-800 border border-slate-200 rounded-xl bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
              <option value="15 menit tidak aktif">15 menit tidak aktif</option>
              <option value="30 menit tidak aktif">30 menit tidak aktif</option>
              <option value="1 jam tidak aktif">1 jam tidak aktif</option>
              <option value="Jangan keluar otomatis">Jangan keluar otomatis</option>
            </select>

            <button
              type="button"
              onClick={() => setPwdModalOpen(true)}
              className="px-4 py-2.5 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold transition cursor-pointer"
            >
              Ganti kata sandi
            </button>
          </div>
        </div>

        <div className="divide-y divide-slate-100">
          <div className="py-3.5 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                Pengingat sebelum sesi terjadwal
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Notifikasi 10 menit sebelum sesi dimulai
              </p>
            </div>
            <ToggleSwitch
              checked={settings.keamanan.pengingatSesi}
              onChange={(val) =>
                setSettings({
                  ...settings,
                  keamanan: { ...settings.keamanan, pengingatSesi: val },
                })
              }
            />
          </div>

          <div className="py-3.5 pb-1 flex items-center justify-between gap-4">
            <div>
              <p className="text-xs sm:text-sm font-extrabold text-slate-900">
                Ringkasan mingguan lewat email
              </p>
              <p className="text-[11px] text-slate-400 mt-0.5">
                Rekap capaian kelas setiap Senin pagi
              </p>
            </div>
            <ToggleSwitch
              checked={settings.keamanan.ringkasanMingguan}
              onChange={(val) =>
                setSettings({
                  ...settings,
                  keamanan: { ...settings.keamanan, ringkasanMingguan: val },
                })
              }
            />
          </div>
        </div>
      </div>

      {/* KARTU 5: DATA DAN PRIVASI */}
      <div className="bg-white rounded-3xl p-6 border border-rose-200/90 shadow-xs space-y-5">
        <div>
          <h2 className="text-base font-black text-slate-900">Data dan privasi</h2>
          <p className="text-xs text-slate-500 mt-1">
            Data siswa adalah data anak di bawah umur. Simpan seperlunya, sesuai UU Pelindungan Data Pribadi.
          </p>
        </div>

        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-xs sm:text-sm font-extrabold text-slate-900">
              Hapus data siswa di akhir tahun ajaran
            </p>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Nama dan jawaban siswa dihapus; rekap kelas anonim tetap disimpan
            </p>
          </div>
          <ToggleSwitch
            checked={settings.privasi.hapusAkhirTahun}
            onChange={(val) =>
              setSettings({
                ...settings,
                privasi: { ...settings.privasi, hapusAkhirTahun: val },
              })
            }
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5 pt-1">
          <button
            type="button"
            onClick={handleExportClassData}
            className="px-4 py-2 rounded-xl border border-slate-200 hover:bg-slate-50 text-slate-700 text-xs font-extrabold transition cursor-pointer"
          >
            Ekspor data kelas
          </button>

          <button
            type="button"
            onClick={() => {
              setDeleteConfirmText('');
              setDeleteModalOpen(true);
            }}
            className="px-4 py-2 rounded-xl bg-rose-600 hover:bg-rose-700 text-white text-xs font-extrabold shadow-xs transition cursor-pointer"
          >
            Hapus akun
          </button>
        </div>
      </div>
    </div>
  );
}