import React, { useState, useEffect } from 'react';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import BankSoalPage from './pages/BankSoalPage';
import AddQuestionPage from './pages/AddQuestionPage';
import SesiGamePage from './pages/SesiGamePage';
import KelasSiswaPage from './pages/KelasSiswaPage';
import LaporanPage from './pages/LaporanPage';
import PengaturanPage from './pages/PengaturanPage';
import Sidebar from './components/Sidebar';
import Topbar from './components/Topbar';
import { initialQuestions } from './data/initialData';

export default function App() {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('gameedu_active_user');
    return saved ? JSON.parse(saved) : null;
  });

  const [activePage, setActivePage] = useState('dashboard');
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [editingQuestion, setEditingQuestion] = useState(null);
  const [selectedBabForAdd, setSelectedBabForAdd] = useState('Bab 3 - Barisan dan deret');

  const [sesiInitialMode, setSesiInitialMode] = useState('list');
  const [sesiPresetBab, setSesiPresetBab] = useState('Bab 3 - Barisan dan deret');
  const [sesiPresetTemplate, setSesiPresetTemplate] = useState('Speed Clash');

  const [questions, setQuestions] = useState(() => {
    const saved = localStorage.getItem('gameedu_questions');
    return saved ? JSON.parse(saved) : initialQuestions;
  });

  useEffect(() => {
    localStorage.setItem('gameedu_questions', JSON.stringify(questions));
  }, [questions]);

  const handleLoginSuccess = (userData) => {
    setUser(userData);
    localStorage.setItem('gameedu_active_user', JSON.stringify(userData));
    setActivePage('dashboard');
  };

  const handleUpdateUser = (updatedUser) => {
    setUser(updatedUser);
    localStorage.setItem('gameedu_active_user', JSON.stringify(updatedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('gameedu_active_user');
  };

  const handleSaveQuestion = (savedQuestion) => {
    setQuestions((prev) => {
      const exists = prev.some((q) => q.id === savedQuestion.id);
      if (exists) {
        return prev.map((q) => (q.id === savedQuestion.id ? savedQuestion : q));
      }
      return [savedQuestion, ...prev];
    });
    setEditingQuestion(null);
    setActivePage('bank-soal');
  };

  const handleEditQuestion = (question) => {
    setEditingQuestion(question);
    setActivePage('tambah-soal');
  };

  const handleDeleteQuestion = (id) => {
    setQuestions((prev) => prev.filter((q) => q.id !== id));
  };

  const handleImportSharedQuestions = (newQuestions) => {
    setQuestions((prev) => [...newQuestions, ...prev]);
  };

  const openCreateSesiForm = (bab = 'Bab 3 - Barisan dan deret', template = 'Speed Clash') => {
    setSesiPresetBab(bab);
    setSesiPresetTemplate(template);
    setSesiInitialMode('form');
    setActivePage('buat-sesi');
  };

  if (!user) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen flex bg-[#F4F7FC]">
      <Sidebar
        activePage={activePage}
        setActivePage={(page) => {
          if (page !== 'tambah-soal') setEditingQuestion(null);
          if (page === 'buat-sesi') setSesiInitialMode('list');
          setActivePage(page);
        }}
        user={user}
        onLogout={handleLogout}
        isOpen={sidebarOpen}
        onClose={() => setSidebarOpen(false)}
      />

      <div className="flex-1 flex flex-col min-w-0">
        <Topbar
          activePage={activePage}
          user={user}
          onOpenSidebar={() => setSidebarOpen(true)}
          onQuickAdd={() => {
            setEditingQuestion(null);
            setSelectedBabForAdd('Bab 3 - Barisan dan deret');
            setActivePage('tambah-soal');
          }}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto">
          {activePage === 'dashboard' && (
            <DashboardPage
              questions={questions}
              onNavigateSession={(bab, template) => openCreateSesiForm(bab, template)}
              onNavigateBankSoal={() => setActivePage('bank-soal')}
              onNavigateLaporan={() => setActivePage('laporan')}
              onNavigatePengaturan={() => setActivePage('pengaturan')}
              onImportSharedQuestions={handleImportSharedQuestions}
            />
          )}

          {activePage === 'bank-soal' && (
            <BankSoalPage
              questions={questions}
              onNavigateAdd={(bab) => {
                setEditingQuestion(null);
                setSelectedBabForAdd(bab || 'Bab 3 - Barisan dan deret');
                setActivePage('tambah-soal');
              }}
              onNavigateSession={(bab, template) => openCreateSesiForm(bab, template)}
              onEditQuestion={handleEditQuestion}
              onDeleteQuestion={handleDeleteQuestion}
            />
          )}

          {activePage === 'tambah-soal' && (
            <AddQuestionPage
              editingQuestion={editingQuestion}
              defaultBab={selectedBabForAdd}
              onBack={() => {
                setEditingQuestion(null);
                setActivePage('bank-soal');
              }}
              onSaveQuestion={handleSaveQuestion}
            />
          )}

          {activePage === 'buat-sesi' && (
            <SesiGamePage
              questions={questions}
              initialMode={sesiInitialMode}
              presetBab={sesiPresetBab}
              presetTemplate={sesiPresetTemplate}
              onBackToBankSoal={() => setActivePage('bank-soal')}
              onNavigateLaporan={() => setActivePage('laporan')}
            />
          )}

          {activePage === 'kelas' && <KelasSiswaPage />}

          {activePage === 'laporan' && (
            <LaporanPage onNavigateBankSoal={() => setActivePage('bank-soal')} />
          )}

          {activePage === 'pengaturan' && (
            <PengaturanPage
              user={user}
              onUpdateUser={handleUpdateUser}
              onLogout={handleLogout}
            />
          )}
        </main>
      </div>
    </div>
  );
}