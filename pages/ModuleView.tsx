
import React from 'react';
import { useParams, Link } from 'react-router-dom';
import { 
  ChevronRight, 
  Clock, 
  CheckCircle2, 
  Circle,
  PlayCircle,
  BookOpen,
  ClipboardCheck,
  Users,
  GraduationCap,
  // Fix: Added missing ChevronLeft import
  ChevronLeft
} from 'lucide-react';
import { TRAINING_DATA, LESSON_ICONS } from '../constants';

interface ModuleViewProps {
  completedLessons: string[];
}

const ModuleView: React.FC<ModuleViewProps> = ({ completedLessons }) => {
  const { moduleId } = useParams<{ moduleId: string }>();
  const module = TRAINING_DATA.find(m => m.id === moduleId);

  if (!module) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold">المودول غير موجود</h2>
      <Link to="/" className="text-blue-600 mt-4 block">العودة للرئيسية</Link>
    </div>
  );

  const completedCount = module.lessons.filter(l => completedLessons.includes(l.id)).length;
  const progress = Math.round((completedCount / module.lessons.length) * 100);

  const getTypeLabel = (type: string) => {
    const labels: Record<string, string> = {
      video: 'فيديو',
      reading: 'قراءة',
      exercise: 'تمرين',
      workshop: 'ورشة',
      quiz: 'اختبار'
    };
    return labels[type] || type;
  };

  const getTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      video: 'text-blue-600 bg-blue-50 border-blue-100',
      reading: 'text-green-600 bg-green-50 border-green-100',
      exercise: 'text-orange-600 bg-orange-50 border-orange-100',
      workshop: 'text-purple-600 bg-purple-50 border-purple-100',
      quiz: 'text-red-600 bg-red-50 border-red-100'
    };
    return colors[type] || 'text-slate-600 bg-slate-50 border-slate-100';
  };

  return (
    <div className="space-y-6 animate-in slide-in-from-left duration-500">
      <Link to="/" className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors mb-2">
        <ChevronRight className="w-5 h-5" />
        <span>العودة للمودولات</span>
      </Link>

      <div className="bg-white rounded-3xl border border-slate-200 p-8 flex flex-col md:flex-row md:items-center justify-between gap-8">
        <div className="max-w-xl">
          <div className="flex items-center gap-2 mb-4">
            <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider ${module.color === 'blue' ? 'bg-blue-100 text-blue-700' : module.color === 'green' ? 'bg-green-100 text-green-700' : 'bg-purple-100 text-purple-700'}`}>
              مودول {module.id === 'project-management' ? '01' : module.id === 'cultural-assets' ? '02' : '03'}
            </span>
            <span className="text-slate-300">|</span>
            <div className="flex items-center gap-1 text-slate-500 text-sm">
              <Clock className="w-4 h-4" />
              <span>{module.duration}</span>
            </div>
          </div>
          <h1 className="text-3xl font-extrabold text-slate-900 mb-4">{module.title}</h1>
          <p className="text-slate-600 text-lg leading-relaxed">{module.description}</p>
        </div>

        <div className="bg-slate-50 rounded-2xl p-6 border border-slate-100 min-w-[240px]">
          <div className="flex justify-between items-center mb-3">
            <span className="font-bold text-slate-900">تقدمك في المودول</span>
            <span className="text-blue-600 font-bold">{progress}%</span>
          </div>
          <div className="h-4 bg-slate-200 rounded-full overflow-hidden mb-4">
            <div className={`h-full transition-all duration-1000 ${module.color === 'blue' ? 'bg-blue-600' : module.color === 'green' ? 'bg-green-600' : 'bg-purple-600'}`} style={{ width: `${progress}%` }}></div>
          </div>
          <p className="text-sm text-slate-500 text-center">
            أكملت <span className="font-bold text-slate-900">{completedCount}</span> من <span className="font-bold text-slate-900">{module.lessons.length}</span> درس
          </p>
        </div>
      </div>

      <div className="space-y-3">
        <h2 className="text-xl font-bold text-slate-900 flex items-center gap-2">
          محتوى الدورة التدريبية
          <span className="text-sm font-normal text-slate-400">({module.lessons.length} درس)</span>
        </h2>
        
        <div className="grid grid-cols-1 gap-3">
          {module.lessons.map((lesson, index) => {
            const isCompleted = completedLessons.includes(lesson.id);
            const Icon = LESSON_ICONS[lesson.type];

            return (
              <Link
                key={lesson.id}
                to={`/module/${module.id}/lesson/${lesson.id}`}
                className={`group flex items-center gap-4 p-5 bg-white border rounded-2xl transition-all duration-200 ${isCompleted ? 'border-green-100 hover:border-green-200' : 'border-slate-200 hover:border-blue-300 hover:shadow-md'}`}
              >
                <div className="flex-shrink-0 w-12 h-12 flex items-center justify-center font-bold text-lg text-slate-400 border-2 border-slate-100 rounded-xl group-hover:bg-blue-50 group-hover:text-blue-600 group-hover:border-blue-100 transition-all">
                  {(index + 1).toString().padStart(2, '0')}
                </div>

                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className={`font-bold text-lg truncate ${isCompleted ? 'text-slate-400 line-through' : 'text-slate-900'}`}>
                      {lesson.title}
                    </h3>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-lg text-xs font-bold border ${getTypeColor(lesson.type)}`}>
                      {getTypeLabel(lesson.type)}
                    </div>
                    <div className="flex items-center gap-1.5 text-slate-400 text-xs font-medium">
                      <Clock className="w-3.5 h-3.5" />
                      {lesson.duration}
                    </div>
                  </div>
                </div>

                <div className="flex-shrink-0 flex items-center gap-4">
                  {isCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-green-500" />
                  ) : (
                    <Circle className="w-6 h-6 text-slate-200" />
                  )}
                  <ChevronLeft className="w-5 h-5 text-slate-300 group-hover:translate-x-1 transition-transform rtl-flip" />
                </div>
              </Link>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default ModuleView;
