
import React from 'react';
import { 
  PlayCircle, 
  BookOpen, 
  ClipboardCheck, 
  Users, 
  GraduationCap, 
  Briefcase, 
  Database, 
  TrendingUp 
} from 'lucide-react';
import { Module, Lesson, LessonType } from './types';

export const LESSON_ICONS: Record<LessonType, React.ReactNode> = {
  video: <PlayCircle className="w-5 h-5 text-blue-500" />,
  reading: <BookOpen className="w-5 h-5 text-green-500" />,
  exercise: <ClipboardCheck className="w-5 h-5 text-orange-500" />,
  workshop: <Users className="w-5 h-5 text-purple-500" />,
  quiz: <GraduationCap className="w-5 h-5 text-red-500" />,
};

export const TRAINING_DATA: Module[] = [
  {
    id: 'project-management',
    title: 'صياغة وإدارة المشاريع الثقافية',
    description: 'تعلم كيفية تحويل فكرتك الثقافية إلى مشروع ناجح ومستدام عبر أدوات الإدارة الحديثة.',
    duration: '8 ساعات',
    lessonsCount: 12,
    color: 'blue',
    progress: 0,
    iconName: 'Briefcase',
    lessons: [
      {
        id: 'pm-1',
        moduleId: 'project-management',
        title: 'مقدمة: ما هو المشروع الثقافي؟',
        type: 'video',
        duration: '15 دقيقة',
        completed: false,
        description: 'فهم الأساسيات والفرق بين المشروع التجاري والمشروع الثقافي.',
        resources: [{ id: 'r1', title: 'دليل مفاهيم المشروع الثقافي', type: 'pdf', url: '#' }]
      },
      {
        id: 'pm-2',
        moduleId: 'project-management',
        title: 'منهجية CAB-CPM® للمشاريع الثقافية',
        type: 'reading',
        duration: '30 دقيقة',
        completed: false,
        description: 'شرح معمق لمنهجية إدارة المشاريع الثقافية المعتمدة.',
        resources: [{ id: 'r2', title: 'مخطط المنهجية الملون', type: 'pdf', url: '#' }]
      },
      {
        id: 'pm-3',
        moduleId: 'project-management',
        title: 'تحديد الفكرة وصياغة المفهوم',
        type: 'workshop',
        duration: '45 دقيقة',
        completed: false,
        description: 'ورشة عمل تفاعلية لاستخراج الأفكار الإبداعية وتطويرها.',
        resources: [{ id: 'r3', title: 'استمارة العصف الذهني', type: 'pdf', url: '#' }]
      },
      {
        id: 'pm-4',
        moduleId: 'project-management',
        title: 'Business Model Canvas للمشاريع الثقافية',
        type: 'exercise',
        duration: '60 دقيقة',
        completed: false,
        description: 'تطبيق نموذج العمل التجاري المصمم خصيصاً للقطاع الثقافي.',
        resources: [{ id: 'r4', title: 'قالب BMC الثقافي', type: 'pdf', url: '#' }]
      },
      {
        id: 'pm-5',
        moduleId: 'project-management',
        title: 'تحليل السياق: SWOT وPESTEL',
        type: 'workshop',
        duration: '40 دقيقة',
        completed: false,
        description: 'دراسة العوامل الخارجية والداخلية المؤثرة على مشروعك.',
        resources: [{ id: 'r5', title: 'دليل تحليل SWOT/PESTEL', type: 'pdf', url: '#' }]
      },
      {
        id: 'pm-6',
        moduleId: 'project-management',
        title: 'تخطيط الموارد والميزانية',
        type: 'exercise',
        duration: '50 دقيقة',
        completed: false,
        description: 'كيفية تقدير التكاليف وإدارة الموارد المادية والبشرية.',
        resources: [{ id: 'r6', title: 'قالب ميزانية Excel', type: 'excel', url: '#' }]
      },
      {
        id: 'pm-7',
        moduleId: 'project-management',
        title: 'التخطيط الزمني وSprintات العمل',
        type: 'video',
        duration: '25 دقيقة',
        completed: false,
        description: 'استخدام منهجية أجايل في تنفيذ المشاريع الثقافية.',
        resources: [{ id: 'r7', title: 'دليل Sprint Planning', type: 'pdf', url: '#' }]
      },
      {
        id: 'pm-8',
        moduleId: 'project-management',
        title: 'بناء الفريق وإدارة الشراكات',
        type: 'reading',
        duration: '20 دقيقة',
        completed: false,
        description: 'استراتيجيات اختيار الشركاء وتكوين فرق عمل متجانسة.',
        resources: []
      },
      {
        id: 'pm-9',
        moduleId: 'project-management',
        title: 'مؤشرات الأداء (KPIs) للمشاريع الثقافية',
        type: 'exercise',
        duration: '35 دقيقة',
        completed: false,
        description: 'كيف تقيس نجاح مشروعك بعيداً عن الأرقام المالية فقط.',
        resources: [{ id: 'r8', title: 'قائمة مؤشرات الأداء الثقافية', type: 'pdf', url: '#' }]
      },
      {
        id: 'pm-10',
        moduleId: 'project-management',
        title: 'إدارة المخاطر والطوارئ',
        type: 'workshop',
        duration: '30 دقيقة',
        completed: false,
        description: 'التنبؤ بالمشكلات ووضع خطط بديلة.',
        resources: []
      },
      {
        id: 'pm-11',
        moduleId: 'project-management',
        title: 'التواصل والتسوق الثقافي',
        type: 'video',
        duration: '40 دقيقة',
        completed: false,
        description: 'بناء العلامة التجارية والوصول للجمهور المستهدف.',
        resources: []
      },
      {
        id: 'pm-12',
        moduleId: 'project-management',
        title: 'تقييم المشروع النهائي',
        type: 'quiz',
        duration: '45 دقيقة',
        completed: false,
        description: 'اختبار شامل لكل ما تم دراسته في المودول الأول.',
        resources: []
      }
    ]
  },
  {
    id: 'cultural-assets',
    title: 'إدارة وتنمية الأصول الثقافية',
    description: 'منهجية علمية لرصد وجرد وتوثيق الأصول الثقافية وتطوير مسارات تثمينها.',
    duration: '10 ساعات',
    lessonsCount: 15,
    color: 'green',
    progress: 0,
    iconName: 'Database',
    lessons: [
      { id: 'ca-1', moduleId: 'cultural-assets', title: 'ما هو الأصل الثقافي؟', type: 'video', duration: '20 دقيقة', completed: false, description: 'تعريفات وأنواع الأصول الثقافية المادية وغير المادية.', resources: [] },
      { id: 'ca-2', moduleId: 'cultural-assets', title: 'منهجية الرصد والجرد', type: 'workshop', duration: '60 دقيقة', completed: false, description: 'خطوات العمل الميداني لجمع المعلومات.', resources: [{ id: 'cr1', title: 'استمارة جرد الأصول', type: 'pdf', url: '#' }] },
      { id: 'ca-3', moduleId: 'cultural-assets', title: 'التوثيق الرقمي: النصوص والصور', type: 'exercise', duration: '45 دقيقة', completed: false, description: 'معايير التوثيق الفوتوغرافي والكتابي.', resources: [] },
      { id: 'ca-4', moduleId: 'cultural-assets', title: 'التوثيق المتقدم: 3D والواقع المعزز', type: 'video', duration: '30 دقيقة', completed: false, description: 'تقنيات المسح الضوئي والنمذجة ثلاثية الأبعاد.', resources: [] },
      { id: 'ca-5', moduleId: 'cultural-assets', title: 'السرد القصصي للأصول (Storytelling)', type: 'workshop', duration: '50 دقيقة', completed: false, description: 'كيف تحول معلومة تاريخية إلى قصة جذابة.', resources: [] },
      { id: 'ca-6', moduleId: 'cultural-assets', title: 'تقييم القيمة الثقافية', type: 'exercise', duration: '40 دقيقة', completed: false, description: 'مصفوفة التقييم لتحديد أهمية الأصل.', resources: [] },
      { id: 'ca-7', moduleId: 'cultural-assets', title: 'تحليل حالة الحفظ والمخاطر', type: 'reading', duration: '25 دقيقة', completed: false, description: 'رصد تدهور الأصول واحتياجات الصيانة.', resources: [] },
      { id: 'ca-8', moduleId: 'cultural-assets', title: 'مسارات التثمين الممكنة', type: 'workshop', duration: '55 دقيقة', completed: false, description: 'توليد أفكار لاستغلال الأصل ثقافياً وسياحياً.', resources: [] },
      { id: 'ca-9', moduleId: 'cultural-assets', title: 'الحقوق الفكرية والحماية القانونية', type: 'reading', duration: '30 دقيقة', completed: false, description: 'تشريعات حماية التراث والأصول.', resources: [] },
      { id: 'ca-10', moduleId: 'cultural-assets', title: 'إشراك المجتمع المحلي', type: 'video', duration: '35 دقيقة', completed: false, description: 'بناء علاقة مستدامة مع سكان المناطق المحيطة.', resources: [] },
      { id: 'ca-11', moduleId: 'cultural-assets', title: 'بناء قاعدة البيانات الثقافية', type: 'exercise', duration: '45 دقيقة', completed: false, description: 'تنظيم البيانات في أنظمة رقمية قابلة للاسترجاع.', resources: [] },
      { id: 'ca-12', moduleId: 'cultural-assets', title: 'التطوير المستدام للأصول', type: 'workshop', duration: '50 دقيقة', completed: false, description: 'الموازنة بين الاستخدام والحماية.', resources: [] },
      { id: 'ca-13', moduleId: 'cultural-assets', title: 'الشراكات الاستراتيجية', type: 'reading', duration: '20 دقيقة', completed: false, description: 'التعاون مع المؤسسات الدولية والمحلية.', resources: [] },
      { id: 'ca-14', moduleId: 'cultural-assets', title: 'المراقبة والتقييم', type: 'exercise', duration: '30 دقيقة', completed: false, description: 'تتبع تقدم عمليات التثمين.', resources: [] },
      { id: 'ca-15', moduleId: 'cultural-assets', title: 'مشروع تطبيقي: توثيق أصل ثقافي', type: 'quiz', duration: '90 دقيقة', completed: false, description: 'تطبيق عملي نهائي للمودول الثاني.', resources: [] }
    ]
  },
  {
    id: 'digital-valuation',
    title: 'آليات التثمين الرقمي',
    description: 'استراتيجيات تحويل المحتوى الثقافي إلى منتجات وخدمات رقمية ذات قيمة اقتصادية.',
    duration: '6 ساعات',
    lessonsCount: 10,
    color: 'purple',
    progress: 0,
    iconName: 'TrendingUp',
    lessons: [
      { id: 'dv-1', moduleId: 'digital-valuation', title: 'مفهوم التثمين الرقمي', type: 'video', duration: '15 دقيقة', completed: false, description: 'الاقتصاد الرقمي والقطاع الثقافي.', resources: [] },
      { id: 'dv-2', moduleId: 'digital-valuation', title: 'نماذج الأعمال الرقمية', type: 'reading', duration: '25 دقيقة', completed: false, description: 'كيف تربح المنصات الثقافية؟', resources: [] },
      { id: 'dv-3', moduleId: 'digital-valuation', title: 'المنتجات الرقمية الثقافية', type: 'workshop', duration: '45 دقيقة', completed: false, description: 'من الكتب الإلكترونية إلى NFTs.', resources: [] },
      { id: 'dv-4', moduleId: 'digital-valuation', title: 'الخدمات الرقمية', type: 'exercise', duration: '30 دقيقة', completed: false, description: 'الجولات الافتراضية والاشتراكات التعليمية.', resources: [] },
      { id: 'dv-5', moduleId: 'digital-valuation', title: 'المنصات الرقمية', type: 'video', duration: '35 دقيقة', completed: false, description: 'اختيار المنصة المناسبة لمحتواك.', resources: [] },
      { id: 'dv-6', moduleId: 'digital-valuation', title: 'التسويق الرقمي للمحتوى الثقافي', type: 'workshop', duration: '50 دقيقة', completed: false, description: 'استراتيجيات المحتوى على السوشيال ميديا.', resources: [] },
      { id: 'dv-7', moduleId: 'digital-valuation', title: 'نظام الدفع والاشتراكات', type: 'reading', duration: '20 دقيقة', completed: false, description: 'حلول التجارة الإلكترونية للمشاريع الثقافية.', resources: [] },
      { id: 'dv-8', moduleId: 'digital-valuation', title: 'Analytics وقياس الأداء', type: 'exercise', duration: '30 دقيقة', completed: false, description: 'فهم بيانات الجمهور وسلوك المستخدمين.', resources: [] },
      { id: 'dv-9', moduleId: 'digital-valuation', title: 'الملكية الفكرية الرقمية', type: 'reading', duration: '25 دقيقة', completed: false, description: 'حماية محتواك في الفضاء الرقمي.', resources: [] },
      { id: 'dv-10', moduleId: 'digital-valuation', title: 'مشروع تطبيقي: خطة تثمين رقمي', type: 'quiz', duration: '60 دقيقة', completed: false, description: 'إعداد خطة عمل رقمية متكاملة.', resources: [] }
    ]
  }
];
