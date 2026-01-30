
import React from 'react';
import { useParams, Link, useNavigate } from 'react-router-dom';
import { 
  ChevronRight, 
  ChevronLeft, 
  CheckCircle, 
  Download, 
  ExternalLink,
  MessageSquare,
  FileText,
  Clock,
  PlayCircle,
  BookOpen,
  ClipboardCheck,
  Users,
  GraduationCap,
  Sparkles
} from 'lucide-react';
import { TRAINING_DATA, LESSON_ICONS } from '../constants';

interface LessonViewerProps {
  completedLessons: string[];
  onToggle: (id: string) => void;
}

const LessonViewer: React.FC<LessonViewerProps> = ({ completedLessons, onToggle }) => {
  const { moduleId, lessonId } = useParams<{ moduleId: string, lessonId: string }>();
  const navigate = useNavigate();
  
  const module = TRAINING_DATA.find(m => m.id === moduleId);
  const lesson = module?.lessons.find(l => l.id === lessonId);
  const lessonIndex = module?.lessons.findIndex(l => l.id === lessonId) ?? -1;
  const isCompleted = lesson ? completedLessons.includes(lesson.id) : false;

  if (!module || !lesson) return (
    <div className="text-center py-20">
      <h2 className="text-2xl font-bold">الدرس غير موجود</h2>
      <Link to="/" className="text-blue-600 mt-4 block">العودة للرئيسية</Link>
    </div>
  );

  const handleNext = () => {
    if (!isCompleted) onToggle(lesson.id);
    const nextLesson = module.lessons[lessonIndex + 1];
    if (nextLesson) {
      navigate(`/module/${module.id}/lesson/${nextLesson.id}`);
    } else {
      navigate(`/module/${module.id}`);
    }
  };

  const handleToggle = () => {
    onToggle(lesson.id);
  };

  return (
    <div className="space-y-6 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <Link to={`/module/${module.id}`} className="inline-flex items-center gap-2 text-slate-500 hover:text-blue-600 transition-colors">
          <ChevronRight className="w-5 h-5" />
          <span>العودة لقائمة الدروس</span>
        </Link>
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-400">الدرس {lessonIndex + 1} من {module.lessons.length}</span>
          <div className="w-32 h-2 bg-slate-200 rounded-full overflow-hidden">
            <div className={`h-full bg-blue-600 transition-all`} style={{ width: `${((lessonIndex + 1) / module.lessons.length) * 100}%` }}></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 overflow-hidden shadow-sm">
            <div className="aspect-video bg-slate-900 flex items-center justify-center relative group">
              {lesson.type === 'video' ? (
                <div className="flex flex-col items-center gap-4">
                  <PlayCircle className="w-20 h-20 text-white opacity-20 group-hover:opacity-100 transition-opacity cursor-pointer" />
                  <span className="text-slate-500 text-sm">محاكاة لمشغل فيديو حقيقي...</span>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 text-white">
                  {LESSON_ICONS[lesson.type]}
                  <span className="text-lg font-medium">محتوى {lesson.type === 'quiz' ? 'اختبار' : 'تفاعلي'}</span>
                  <button className="px-6 py-2 bg-blue-600 rounded-xl hover:bg-blue-700 transition-colors">ابدأ الآن</button>
                </div>
              )}
              
              <div className="absolute top-4 left-4 right-4 flex justify-between">
                <span className="bg-black/50 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full uppercase tracking-tighter">HD 1080p</span>
                <span className="bg-black/50 backdrop-blur-md text-white text-[10px] px-3 py-1 rounded-full">{lesson.duration}</span>
              </div>
            </div>

            <div className="p-8">
              <div className="flex justify-between items-start mb-6">
                <div>
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-2">{lesson.title}</h1>
                  <div className="flex items-center gap-4 text-sm text-slate-500">
                    <span className="flex items-center gap-1">
                      <Clock className="w-4 h-4" />
                      {lesson.duration}
                    </span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-4 h-4" />
                      مودول {module.title}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={handleToggle}
                  className={`flex items-center gap-2 px-6 py-3 rounded-2xl font-bold transition-all ${isCompleted ? 'bg-green-100 text-green-700' : 'bg-slate-100 text-slate-600 hover:bg-blue-50 hover:text-blue-600'}`}
                >
                  <CheckCircle className={`w-5 h-5 ${isCompleted ? 'fill-green-500 text-white' : ''}`} />
                  <span>{isCompleted ? 'تم الإكمال' : 'تحديد كمكتمل'}</span>
                </button>
              </div>

              <div className="prose prose-slate max-w-none">
                <p className="text-slate-600 text-lg leading-relaxed mb-6">
                  {lesson.description}
                </p>
                <div className="bg-blue-50 border-r-4 border-blue-500 p-6 rounded-xl mb-8">
                  <h4 className="text-blue-900 font-bold mb-2 flex items-center gap-2">
                    <Sparkles className="w-5 h-5" />
                    ماذا ستتعلم في هذا الدرس؟
                  </h4>
                  <ul className="space-y-2 text-blue-800 list-disc list-inside">
                    <li>فهم الأطر النظرية والمفاهيم الأساسية المتعلقة بموضوع الدرس.</li>
                    <li>القدرة على تطبيق الأدوات والمنهجيات المشروحة بشكل عملي.</li>
                    <li>التعرف على أفضل الممارسات والتحديات الشائعة وكيفية تجاوزها.</li>
                  </ul>
                </div>
              </div>

              <div className="flex items-center justify-between pt-8 border-t border-slate-100">
                <button 
                  onClick={() => navigate(`/module/${module.id}/lesson/${module.lessons[lessonIndex - 1]?.id}`)}
                  disabled={lessonIndex === 0}
                  className="flex items-center gap-2 px-4 py-2 text-slate-500 hover:text-slate-900 disabled:opacity-30"
                >
                  <ChevronRight className="w-5 h-5" />
                  <span>الدرس السابق</span>
                </button>
                <button 
                  onClick={handleNext}
                  className="flex items-center gap-2 px-8 py-3 bg-slate-900 text-white rounded-2xl font-bold hover:bg-slate-800 transition-all"
                >
                  <span>الدرس التالي</span>
                  <ChevronLeft className="w-5 h-5 rtl-flip" />
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="space-y-6">
          <div className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm">
            <h3 className="text-lg font-bold text-slate-900 mb-4 flex items-center gap-2">
              <Download className="w-5 h-5 text-blue-600" />
              الموارد والملفات الملحقة
            </h3>
            {lesson.resources.length > 0 ? (
              <div className="space-y-3">
                {lesson.resources.map(res => (
                  <a 
                    key={res.id} 
                    href={res.url}
                    className="flex items-center justify-between p-4 bg-slate-50 rounded-xl border border-slate-100 hover:border-blue-200 hover:bg-white transition-all group"
                  >
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 bg-white rounded-lg border border-slate-200 flex items-center justify-center text-slate-400 group-hover:text-blue-600 transition-colors">
                        <FileText className="w-5 h-5" />
                      </div>
                      <span className="text-sm font-bold text-slate-700">{res.title}</span>
                    </div>
                    <Download className="w-4 h-4 text-slate-400" />
                  </a>
                ))}
              </div>
            ) : (
              <p className="text-slate-400 text-sm italic text-center py-4">لا توجد موارد إضافية لهذا الدرس حالياً.</p>
            )}
          </div>

          <div className="bg-slate-900 rounded-3xl p-6 text-white shadow-xl">
            <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
              <MessageSquare className="w-5 h-5 text-blue-400" />
              هل لديك استفسار؟
            </h3>
            <p className="text-slate-400 text-sm mb-6 leading-relaxed">
              تواصل مع فريق الدعم التعليمي أو اطرح سؤالك ليجيب عليه المدرب المتخصص.
            </p>
            <button className="w-full py-3 bg-white/10 hover:bg-white/20 rounded-xl font-bold border border-white/10 transition-all flex items-center justify-center gap-2">
              <span>افتح منتدى النقاش</span>
              <ExternalLink className="w-4 h-4" />
            </button>
          </div>

          <div className="bg-gradient-to-br from-indigo-50 to-blue-50 rounded-3xl p-6 border border-blue-100">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center">
                <Sparkles className="w-5 h-5 text-white" />
              </div>
              <span className="font-bold text-slate-900">مساعد الذكاء الاصطناعي</span>
            </div>
            <p className="text-slate-600 text-xs mb-4">يمكنني تلخيص الدرس لك أو الإجابة على أي نقطة غير واضحة في المحتوى.</p>
            <textarea 
              className="w-full h-24 p-3 rounded-xl border border-slate-200 text-sm focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none bg-white"
              placeholder="اكتب سؤالك هنا..."
            ></textarea>
            <button className="w-full mt-3 py-2 bg-blue-600 text-white rounded-xl font-bold text-sm shadow-md hover:bg-blue-700 transition-all">إرسال للمساعد الذكي</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LessonViewer;
