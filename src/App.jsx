import React, { useState, useEffect } from 'react';
import AuthPage from './pages/AuthPage';
import DashboardPage from './pages/DashboardPage';
import BankSoalPage from './pages/BankSoalPage';
import AddQuestionPage from './pages/AddQuestionPage';
import {
  CreateSessionPage,
  ClassStudentsPage,
  ReportsAndSettingsPage,
} from './pages/SecondaryPages';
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

  if (!user) {
    return <AuthPage onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="min-h-screen flex bg-[#F4F7FC]">
      <Sidebar
        activePage={activePage}
        setActivePage={(page) => {
          if (page !== 'tambah-soal') setEditingQuestion(null);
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
              onNavigateSession={() => setActivePage('buat-sesi')}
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
              onNavigateSession={() => setActivePage('buat-sesi')}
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

          {activePage === 'buat-sesi' && <CreateSessionPage questions={questions} />}

          {activePage === 'kelas' && <ClassStudentsPage />}

          {(activePage === 'laporan' || activePage === 'pengaturan') && (
            <ReportsAndSettingsPage mode={activePage} user={user} />
          )}
        </main>
      </div>
    </div>
  );
}