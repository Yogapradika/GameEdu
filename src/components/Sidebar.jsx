import React from 'react';
import {
  Home,
  AlignLeft,
  Gamepad2,
  Users,
  BarChart2,
  Settings,
  LogOut,
  X,
} from 'lucide-react';

export default function Sidebar({ activePage, setActivePage, user, onLogout, isOpen, onClose }) {
  const menuItems = [
    { id: 'dashboard', label: 'Beranda', icon: Home },
    { id: 'bank-soal', label: 'Bank soal', icon: AlignLeft },
    { id: 'buat-sesi', label: 'Sesi game', icon: Gamepad2 },
    { id: 'kelas', label: 'Kelas & siswa', icon: Users },
    { id: 'laporan', label: 'Laporan', icon: BarChart2 },
    { id: 'pengaturan', label: 'Pengaturan', icon: Settings },
  ];

  const handleSelect = (id) => {
    setActivePage(id);
    onClose();
  };

  const initials = (user?.nama || 'RZ')
    .split(' ')
    .map((n) => n[0])
    .join('')
    .toUpperCase()
    .slice(0, 2);

  return (
    <>
      {isOpen && (
        <div
          onClick={onClose}
          className="fixed inset-0 bg-slate-900/40 backdrop-blur-xs z-40 lg:hidden"
        />
      )}

      <aside
        className={`fixed lg:static inset-y-0 left-0 z-50 w-60 bg-white border-r border-slate-100 flex flex-col justify-between transition-transform duration-200 ${
          isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
        }`}
      >
        <div>
          <div className="h-20 px-6 flex items-center justify-between">
            <div
              onClick={() => handleSelect('dashboard')}
              className="flex items-center gap-3 cursor-pointer"
            >
              <div className="w-9 h-9 rounded-xl bg-blue-600 p-1.5 grid grid-cols-2 gap-1 shadow-sm">
                <span className="bg-white/95 rounded-[3px]" />
                <span className="bg-white/95 rounded-[3px]" />
                <span className="bg-white/95 rounded-[3px]" />
                <span className="bg-amber-300 rounded-[3px]" />
              </div>
              <span className="font-black tracking-wider text-slate-900 text-base">
                DOLAN
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="lg:hidden p-1.5 text-slate-500 hover:bg-slate-100 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="px-4 space-y-1.5 mt-1">
            {menuItems.map((item) => {
              const Icon = item.icon;
              const isActive =
                activePage === item.id ||
                (item.id === 'bank-soal' && activePage === 'tambah-soal');

              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleSelect(item.id)}
                  className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-2xl text-sm transition cursor-pointer ${
                    isActive
                      ? 'bg-white text-blue-600 font-extrabold border border-blue-200/80 shadow-xs'
                      : 'text-slate-500 hover:text-slate-900 hover:bg-slate-50 font-semibold'
                  }`}
                >
                  <Icon
                    className={`w-4 h-4 ${
                      isActive ? 'text-blue-600' : 'text-slate-400'
                    }`}
                  />
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 space-y-2">
          <div className="p-3 rounded-2xl bg-slate-50 border border-slate-100 flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-teal-400 text-slate-950 font-black text-xs flex items-center justify-center shrink-0">
              {initials}
            </div>
            <div className="min-w-0">
              <p className="text-xs font-extrabold text-slate-900 truncate">
                {user?.nama || 'Guru Pengampu'}
              </p>
              <p className="text-[11px] text-slate-400 truncate">Matematika</p>
            </div>
          </div>

          <button
            type="button"
            onClick={onLogout}
            className="w-full flex items-center justify-center gap-1.5 py-1.5 rounded-xl text-[11px] font-bold text-rose-600 hover:bg-rose-50 transition cursor-pointer"
          >
            <LogOut className="w-3 h-3" />
            <span>Keluar akun</span>
          </button>
        </div>
      </aside>
    </>
  );
}