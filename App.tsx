
import React, { useState, useEffect } from 'react';
import { HashRouter, Routes, Route, Link, useLocation } from 'react-router-dom';
import { 
  Home, 
  BookOpen, 
  Award, 
  Settings, 
  ChevronLeft, 
  Menu, 
  X,
  User,
  LogOut,
  Bell
} from 'lucide-react';
import TrainingDashboard from './pages/TrainingDashboard';
import ModuleView from './pages/ModuleView';
import LessonViewer from './pages/LessonViewer';
import { TRAINING_DATA } from './constants';
import { Module } from './types';

const Sidebar = ({ isOpen, toggle }: { isOpen: boolean, toggle: () => void }) => {
  const location = useLocation();
  
  const navItems = [
    { name: 'الرئيسية', icon: Home, path: '/' },
    { name: 'مودولات التدريب', icon: BookOpen, path: '/training' },
    { name: 'شهاداتي', icon: Award, path: '/certificates' },
    { name: 'الإعدادات', icon: Settings, path: '/settings' },
  ];

  return (
    <aside className={`fixed inset-y-0 right-0 z-50 w-64 bg-slate-900 text-white transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0`}>
      <div className="flex items-center justify-between p-6 border-b border-slate-800">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center font-bold text-lg">M</div>
          <span className="font-bold text-lg">Maghroum'IN</span>
        </div>
        <button onClick={toggle} className="md:hidden">
          <X className="w-6 h-6" />
        </button>
      </div>
      
      <nav className="p-4 space-y-2">
        {navItems.map((item) => {
          const isActive = location.pathname === item.path || (item.path === '/training' && location.pathname.startsWith('/module'));
          return (
            <Link
              key={item.name}
              to={item.path}
              className={`flex items-center gap-4 px-4 py-3 rounded-xl transition-colors ${isActive ? 'bg-blue-600 text-white' : 'text-slate-400 hover:bg-slate-800 hover:text-white'}`}
            >
              <item.icon className="w-5 h-5" />
              <span className="font-medium">{item.name}</span>
            </Link>
          );
        })}
      </nav>

      <div className="absolute bottom-0 w-full p-4 border-t border-slate-800">
        <div className="flex items-center gap-3 px-4 py-3">
          <div className="w-10 h-10 rounded-full bg-slate-700 flex items-center justify-center">
            <User className="w-6 h-6 text-slate-400" />
          </div>
          <div className="flex-1 overflow-hidden">
            <p className="text-sm font-medium truncate">أحمد المحمدي</p>
            <p className="text-xs text-slate-500 truncate">مدير مختبر الإبداع</p>
          </div>
          <LogOut className="w-5 h-5 text-slate-500 cursor-pointer hover:text-red-400" />
        </div>
      </div>
    </aside>
  );
};

const Header = ({ toggleSidebar }: { toggleSidebar: () => void }) => (
  <header className="h-16 bg-white border-b border-slate-200 sticky top-0 z-30 flex items-center justify-between px-6">
    <button onClick={toggleSidebar} className="md:hidden text-slate-600">
      <Menu className="w-6 h-6" />
    </button>
    
    <div className="hidden md:flex items-center gap-2 text-sm text-slate-500">
      <span>بوابة تدريب مديري المختبرات</span>
      <ChevronLeft className="w-4 h-4" />
      <span className="text-slate-900 font-medium">لوحة التحكم</span>
    </div>

    <div className="flex items-center gap-4">
      <div className="relative">
        <Bell className="w-5 h-5 text-slate-400 cursor-pointer" />
        <span className="absolute -top-1 -right-1 w-4 h-4 bg-red-500 text-white text-[10px] flex items-center justify-center rounded-full">3</span>
      </div>
      <div className="w-px h-6 bg-slate-200"></div>
      <div className="flex items-center gap-3">
        <span className="text-sm font-medium hidden sm:block">أحمد المحمدي</span>
        <img src="https://picsum.photos/id/64/100/100" className="w-8 h-8 rounded-full border border-slate-200" alt="Avatar" />
      </div>
    </div>
  </header>
);

const App: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [completedLessons, setCompletedLessons] = useState<string[]>(() => {
    const saved = localStorage.getItem('completed_lessons');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('completed_lessons', JSON.stringify(completedLessons));
  }, [completedLessons]);

  const toggleLesson = (id: string) => {
    setCompletedLessons(prev => 
      prev.includes(id) ? prev.filter(l => l !== id) : [...prev, id]
    );
  };

  return (
    <HashRouter>
      <div className="min-h-screen bg-slate-50 flex font-tajawal" dir="rtl">
        <Sidebar isOpen={sidebarOpen} toggle={() => setSidebarOpen(!sidebarOpen)} />
        
        <main className="flex-1 md:mr-64 transition-all duration-300">
          <Header toggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
          
          <div className="p-4 md:p-8 max-w-7xl mx-auto">
            <Routes>
              <Route path="/" element={<TrainingDashboard completedLessons={completedLessons} />} />
              <Route path="/training" element={<TrainingDashboard completedLessons={completedLessons} />} />
              <Route path="/module/:moduleId" element={<ModuleView completedLessons={completedLessons} />} />
              <Route path="/module/:moduleId/lesson/:lessonId" element={<LessonViewer completedLessons={completedLessons} onToggle={toggleLesson} />} />
              <Route path="*" element={
                <div className="flex flex-col items-center justify-center min-h-[60vh] text-center">
                  <h1 className="text-4xl font-bold text-slate-900 mb-4">الصفحة غير متوفرة</h1>
                  <p className="text-slate-600 mb-8">عذراً، هذه الصفحة تحت الإنشاء أو غير موجودة.</p>
                  <Link to="/" className="px-6 py-3 bg-blue-600 text-white rounded-xl shadow-lg hover:bg-blue-700 transition-all">العودة للرئيسية</Link>
                </div>
              } />
            </Routes>
          </div>
        </main>
      </div>
    </HashRouter>
  );
};

export default App;
