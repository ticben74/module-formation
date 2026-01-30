
import React from 'react';
import { Link } from 'react-router-dom';
import { 
  Briefcase, 
  Database, 
  TrendingUp, 
  Clock, 
  Layers, 
  ChevronLeft,
  CheckCircle2,
  // Fix: Added missing Award import
  Award
} from 'lucide-react';
import { TRAINING_DATA } from '../constants';

interface TrainingDashboardProps {
  completedLessons: string[];
}

const TrainingDashboard: React.FC<TrainingDashboardProps> = ({ completedLessons }) => {
  const getModuleProgress = (moduleId: string) => {
    const module = TRAINING_DATA.find(m => m.id === moduleId);
    if (!module) return 0;
    const moduleLessonIds = module.lessons.map(l => l.id);
    const completedInModule = completedLessons.filter(id => moduleLessonIds.includes(id));
    return Math.round((completedInModule.length / moduleLessonIds.length) * 100);
  };

  const getModuleStats = (moduleId: string) => {
    const module = TRAINING_DATA.find(m => m.id === moduleId);
    if (!module) return { completed: 0, total: 0 };
    const moduleLessonIds = module.lessons.map(l => l.id);
    const completedInModule = completedLessons.filter(id => moduleLessonIds.includes(id));
    return { completed: completedInModule.length, total: moduleLessonIds.length };
  };

  const iconMap: Record<string, any> = {
    Briefcase: Briefcase,
    Database: Database,
    TrendingUp: TrendingUp,
  };

  const colorClasses: Record<string, string> = {
    blue: 'bg-blue-50 text-blue-600 border-blue-100',
    green: 'bg-green-50 text-green-600 border-green-100',
    purple: 'bg-purple-50 text-purple-600 border-purple-100',
  };

  const progressColors: Record<string, string> = {
    blue: 'bg-blue-600',
    green: 'bg-green-600',
    purple: 'bg-purple-600',
  };

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-2">مودولات التكوين التطبيقي</h1>
          <p className="text-slate-600 text-lg">برنامج تدريبي شامل مخصص لمديري المختبرات الإبداعية لتطوير مهاراتهم الإدارية والتقنية.</p>
        </div>
        <div className="flex items-center gap-2 text-sm text-slate-500 bg-white px-4 py-2 rounded-lg border border-slate-200">
          <Layers className="w-4 h-4" />
          <span>إجمالي الدروس: <span className="font-bold text-slate-900">37 درس</span></span>
          <span className="mx-2">|</span>
          <Clock className="w-4 h-4" />
          <span>المدة: <span className="font-bold text-slate-900">24 ساعة</span></span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {TRAINING_DATA.map((module) => {
          const Icon = iconMap[module.iconName];
          const progress = getModuleProgress(module.id);
          const stats = getModuleStats(module.id);
          const isFinished = progress === 100;

          return (
            <div key={module.id} className="group bg-white rounded-3xl border border-slate-200 shadow-sm hover:shadow-xl transition-all duration-300 flex flex-col overflow-hidden">
              <div className={`h-2 ${progressColors[module.color]}`} style={{ width: `${progress}%` }}></div>
              <div className="p-8 flex-1">
                <div className="flex justify-between items-start mb-6">
                  <div className={`p-4 rounded-2xl border-2 ${colorClasses[module.color]}`}>
                    <Icon className="w-8 h-8" />
                  </div>
                  {isFinished && (
                    <div className="flex items-center gap-1 text-green-600 bg-green-50 px-3 py-1 rounded-full text-xs font-bold border border-green-200">
                      <CheckCircle2 className="w-4 h-4" />
                      مكتمل
                    </div>
                  )}
                </div>

                <h2 className="text-2xl font-bold text-slate-900 mb-3 group-hover:text-blue-600 transition-colors">
                  {module.title}
                </h2>
                <p className="text-slate-600 mb-6 line-clamp-2 leading-relaxed">
                  {module.description}
                </p>

                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">الدروس</span>
                    <span className="text-lg font-bold text-slate-900">{module.lessonsCount} درس</span>
                  </div>
                  <div className="bg-slate-50 p-3 rounded-xl border border-slate-100">
                    <span className="block text-[10px] text-slate-400 uppercase font-bold tracking-wider mb-1">المدة</span>
                    <span className="text-lg font-bold text-slate-900">{module.duration}</span>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-slate-500 font-medium">التقدم في المسار</span>
                    <span className="text-slate-900 font-bold">{progress}%</span>
                  </div>
                  <div className="h-3 bg-slate-100 rounded-full overflow-hidden">
                    <div 
                      className={`h-full transition-all duration-1000 ${progressColors[module.color]}`}
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                  <p className="text-xs text-slate-400 text-center mt-1">
                    تم إكمال {stats.completed} من أصل {stats.total} درس
                  </p>
                </div>
              </div>

              <Link 
                to={`/module/${module.id}`}
                className="mx-8 mb-8 flex items-center justify-center gap-2 py-4 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 active:scale-[0.98] transition-all"
              >
                <span>ابدأ التعلم الآن</span>
                <ChevronLeft className="w-5 h-5 rtl-flip" />
              </Link>
            </div>
          );
        })}
      </div>

      <div className="bg-gradient-to-l from-blue-600 to-indigo-700 rounded-3xl p-8 md:p-12 text-white shadow-2xl relative overflow-hidden">
        <div className="relative z-10 max-w-2xl">
          <h3 className="text-2xl md:text-4xl font-extrabold mb-4">احصل على شهادتك المعتمدة</h3>
          <p className="text-blue-100 text-lg mb-8 leading-relaxed">
            عند إكمال كل مودول بنسبة 100%، ستحصل تلقائياً على شهادة معتمدة من مشروع "مغرومين" تثبت كفاءتك في هذا المجال.
          </p>
          <div className="flex flex-wrap gap-4">
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
              <Award className="w-6 h-6 text-yellow-400" />
              <span className="font-bold">شهادة صياغة المشاريع</span>
            </div>
            <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md px-6 py-3 rounded-2xl border border-white/20">
              <Award className="w-6 h-6 text-green-400" />
              <span className="font-bold">شهادة إدارة الأصول</span>
            </div>
          </div>
        </div>
        <div className="absolute top-0 left-0 w-64 h-64 bg-white/5 rounded-full -translate-x-1/2 -translate-y-1/2 blur-3xl"></div>
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-indigo-500/10 rounded-full translate-x-1/4 translate-y-1/4 blur-3xl"></div>
      </div>
    </div>
  );
};

export default TrainingDashboard;
