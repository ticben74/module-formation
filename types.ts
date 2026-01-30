
export type LessonType = 'video' | 'reading' | 'exercise' | 'workshop' | 'quiz';

export interface Resource {
  id: string;
  title: string;
  type: 'pdf' | 'excel' | 'link' | 'tool';
  url: string;
}

export interface Lesson {
  id: string;
  moduleId: string;
  title: string;
  type: LessonType;
  duration: string;
  description: string;
  completed: boolean;
  resources: Resource[];
  content?: string;
}

export interface Module {
  id: string;
  title: string;
  description: string;
  duration: string;
  lessonsCount: number;
  color: string;
  progress: number;
  lessons: Lesson[];
  iconName: string;
}

export interface UserProgress {
  completedLessonIds: string[];
}
