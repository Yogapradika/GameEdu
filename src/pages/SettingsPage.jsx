import React, { useState } from 'react';
import { Monitor } from 'lucide-react';

const inputStyle =
  'w-full border border-slate-200 rounded-lg px-3 py-2.5 text-sm bg-white outline-none focus:border-blue-500';

const buttonStyle =
  'px-4 py-2 rounded-lg border border-slate-200 text-xs font-semibold hover:bg-slate-50 cursor-pointer';

const primaryStyle =
  'px-4 py-2 rounded-lg bg-blue-600 text-white text-xs font-semibold hover:bg-blue-700 cursor-pointer';

function Section({ title, action, children }) {
  return (
    <section className="bg-white rounded-2xl p-5 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="font-bold text-slate-900 text-base">
          {title}
        </h2>
        {action}
      </div>
      {children}
    </section>
  );
}

function Field({ label, children }) {
  return (
    <label className="block space-y-1.5">
      <span className="text-xs font-medium text-slate-600">
        {label}
      </span>
      {children}
    </label>
  );
}

function Toggle({ title, description, initial = true }) {
  const [enabled, setEnabled] = useState(initial);

  return (
    <div className="flex items-center justify-between gap-4 py-2">
      <div>
        <p className="text-sm font-semibold text-slate-800">
          {title}
        </p>
        <p className="text-xs text-slate-500 mt-1">
          {description}
        </p>
      </div>

      <button
        type="button"
        role="switch"
        aria-label={title}
        aria-checked={enabled}
        onClick={() => setEnabled(!enabled)}
        className={`relative w-11 h-6 rounded-full shrink-0 transition-colors cursor-pointer ${
          enabled ? 'bg-blue-600' : 'bg-slate-300'
        }`}
      >
        <span
          className={`absolute top-0.5 left-0.5 w-5 h-5 bg-white rounded-full shadow transition-transform ${
            enabled ? 'translate-x-5' : ''
          }`}
        />
      </button>
    </div>
  );
}

export default function SettingsPage({ user }) {
  const [photo, setPhoto] = useState('');

  const [profile, setProfile] = useState({
    nama: user?.nama || '[Nama Guru]',
    email: user?.email || 'guru@sekolah.sch.id',
    mapel: user?.mapel || 'Matematika',
    sekolah: user?.sekolah || 'SMA [Nama Sekolah]',
  });

  const [boards, setBoards] = useState([
    {
      id: 1,
      name: 'Smartboard ruang XI IPA 2',
      info: 'Aktif sekarang · terhubung 07.31',
    },
    {
      id: 2,
      name: 'Smartboard laboratorium',
      info: 'Terakhir dipakai Jumat 28 Nov',
    },
  ]);

  function updateProfile(key, value) {
    setProfile((prev) => ({
      ...prev,
      [key]: value,
    }));
  }

  function demo(message) {
    alert(message + ' — simulasi template.');
  }

  return (
    <div className="space-y-4 text-slate-900 pb-6">

      <h1 className="text-2xl font-bold mb-5">
        Pengaturan
      </h1>

      {/* 1. PROFIL GURU */}

      <Section title="Profil guru">

        <div className="flex items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-teal-400 flex items-center justify-center text-teal-950 font-bold text-xl overflow-hidden">
            {photo ? (
              <img
                src={photo}
                alt="Foto guru"
                className="w-full h-full object-cover"
              />
            ) : (
              'RZ'
            )}
          </div>

          <label className={buttonStyle}>
            Ganti foto
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0];
                if (file) {
                  const reader = new FileReader();
                  reader.onload = () =>
                    setPhoto(String(reader.result));
                  reader.readAsDataURL(file);
                }
              }}
            />
          </label>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <Field label="Nama lengkap">
            <input
              className={inputStyle}
              value={profile.nama}
              onChange={(e) =>
                updateProfile('nama', e.target.value)
              }
            />
          </Field>

          <Field label="Email">
            <input
              type="email"
              className={inputStyle}
              value={profile.email}
              onChange={(e) =>
                updateProfile('email', e.target.value)
              }
            />
          </Field>

          <Field label="Mapel utama">
            <select
              className={inputStyle}
              value={profile.mapel}
              onChange={(e) =>
                updateProfile('mapel', e.target.value)
              }
            >
              {[...new Set([
                profile.mapel,
                'Matematika',
                'Biologi',
                'Fisika',
                'Sejarah',
                'Informatika',
                'Bahasa Indonesia',
              ])].map((mapel) => (
                <option key={mapel}>{mapel}</option>
              ))}
            </select>
          </Field>

          <Field label="Sekolah">
            <input
              className={inputStyle}
              value={profile.sekolah}
              onChange={(e) =>
                updateProfile('sekolah', e.target.value)
              }
            />
          </Field>

        </div>

        <div className="flex justify-end">
          <button
            className={primaryStyle}
            onClick={() =>
              demo('Perubahan profil diterima')
            }
          >
            Simpan profil
          </button>
        </div>

      </Section>

      {/* 2. SMARTBOARD TERHUBUNG */}

      <Section
        title="Smartboard terhubung"
        action={
          <button
            className="bg-teal-400 hover:bg-teal-500 text-teal-950 px-4 py-2 rounded-lg text-xs font-semibold"
            onClick={() =>
              demo('Hubungkan smartboard')
            }
          >
            Hubungkan smartboard
          </button>
        }
      >

        {boards.map((board) => (
          <div
            key={board.id}
            className="flex items-center justify-between gap-3 py-2"
          >
            <div className="flex items-center gap-3">

              <div className="bg-blue-50 text-blue-600 rounded-xl p-3">
                <Monitor size={20} />
              </div>

              <div>
                <p className="text-sm font-semibold">
                  {board.name}
                </p>
                <p className="text-xs text-slate-500 mt-1">
                  {board.info}
                </p>
              </div>

            </div>

            <button
              className={`${buttonStyle} text-red-500`}
              onClick={() => {
                if (confirm('Putuskan smartboard ini?')) {
                  setBoards((prev) =>
                    prev.filter((b) => b.id !== board.id)
                  );
                }
              }}
            >
              Putuskan
            </button>

          </div>
        ))}

        {boards.length === 0 && (
          <p className="text-sm text-slate-500">
            Belum ada smartboard terhubung.
          </p>
        )}

      </Section>

      {/* 3. PREFERENSI GAME */}

      <Section title="Preferensi game">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

          <Field label="Durasi default per soal">
            <select
              className={inputStyle}
              defaultValue="30 detik"
            >
              <option>15 detik</option>
              <option>20 detik</option>
              <option>30 detik</option>
              <option>45 detik</option>
              <option>60 detik</option>
            </select>
          </Field>

          <Field label="Mode default">
            <select className={inputStyle}>
              <option>
                Latihan (semua siswa main sampai akhir)
              </option>
              <option>
                Arena (eliminasi + revival)
              </option>
            </select>
          </Field>

        </div>

        <Toggle
          title="Tampilkan pembahasan"
          description="Pembahasan muncul di HP siswa setelah jawaban dibuka"
        />

        <Toggle
          title="Efek suara di smartboard"
          description="Bunyi saat timer habis dan saat petak direbut"
        />

        <Toggle
          title="Acak urutan opsi jawaban"
          description="Mengurangi siswa saling menyontek pilihan huruf"
        />

      </Section>

      {/* 4. KEAMANAN DAN NOTIFIKASI */}

      <Section title="Keamanan dan notifikasi">

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-end">

          <Field label="Keluar otomatis di smartboard">
            <select
              className={inputStyle}
              defaultValue="30 menit tidak aktif"
            >
              <option>15 menit tidak aktif</option>
              <option>30 menit tidak aktif</option>
              <option>60 menit tidak aktif</option>
            </select>
          </Field>

          <div>
            <button
              className={buttonStyle}
              onClick={() =>
                demo('Ganti kata sandi')
              }
            >
              Ganti kata sandi
            </button>
          </div>

        </div>

        <Toggle
          title="Pengingat sebelum sesi terjadwal"
          description="Notifikasi 10 menit sebelum sesi dimulai"
        />

        <Toggle
          title="Ringkasan mingguan lewat email"
          description="Rekap capaian kelas setiap Senin pagi"
          initial={false}
        />

      </Section>

      {/* 5. DATA DAN PRIVASI */}

      <Section title="Data dan privasi">

        <p className="text-xs text-slate-500 leading-relaxed">
          Data siswa adalah data anak di bawah umur.
          Simpan seperlunya, sesuai UU Pelindungan
          Data Pribadi.
        </p>

        <Toggle
          title="Hapus data siswa di akhir tahun ajaran"
          description="Nama dan jawaban siswa dihapus; rekap kelas anonim tetap disimpan"
        />

        <div className="flex flex-wrap gap-3">

          <button
            className={buttonStyle}
            onClick={() =>
              demo('Ekspor data kelas')
            }
          >
            Ekspor data kelas
          </button>

          <button
            className="px-4 py-2 rounded-lg bg-red-600 text-white text-xs font-semibold hover:bg-red-700"
            onClick={() =>
              demo('Hapus akun')
            }
          >
            Hapus akun
          </button>

        </div>

      </Section>

    </div>
  );
              }
