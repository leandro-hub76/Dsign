import { calculateStreak, formatDate, LessonResult, today } from './data';


export const XP_PER_CORRECT = 10; 
export const XP_PER_LEVEL = 100;
export const LEVEL_STEPS = 5; 

export const courseNames: Record<string, string> = {
  color: 'Color',
};

export type CourseProgress = {
  id: string;
  name: string;
  progress: number; 
};

export type Summary = {
  streak: number;
  xpToday: number;
  xpTotal: number;
  level: number;
  filled: number;
  monthLessons: number;
  week: boolean[]; 
  courses: CourseProgress[];
};

function xpOf(result: LessonResult) {
  return result.correct * XP_PER_CORRECT;
}

function sumXp(results: LessonResult[]) {
  return results.reduce((sum, result) => sum + xpOf(result), 0);
}


function currentWeek(): string[] {
  const now = new Date();
  const sinceMonday = (now.getDay() + 6) % 7;

  return Array.from({ length: 7 }, (_, index) =>
    formatDate(
      new Date(now.getFullYear(), now.getMonth(), now.getDate() - sinceMonday + index)
    )
  );
}

function getCourses(results: LessonResult[]): CourseProgress[] {
  const ids = Array.from(new Set(results.map((result) => result.lessonId)));

  return ids.map((id) => {
    const own = results.filter((result) => result.lessonId === id);
    const correct = own.reduce((sum, result) => sum + result.correct, 0);
    const total = own.reduce((sum, result) => sum + result.total, 0);

    return {
      id,
      name: courseNames[id] ?? id,
      progress: total > 0 ? Math.round((correct / total) * 100) : 0,
    };
  });
}

export function getSummary(results: LessonResult[]): Summary {
  const todayDate = today();
  const xpTotal = sumXp(results);
  const week = currentWeek();

  return {
    streak: calculateStreak(results),
    xpToday: sumXp(results.filter((result) => result.date === todayDate)),
    xpTotal,
    level: Math.floor(xpTotal / XP_PER_LEVEL) + 1,
    filled: Math.floor((xpTotal % XP_PER_LEVEL) / (XP_PER_LEVEL / LEVEL_STEPS)),
    monthLessons: results.filter(
      (result) => result.date.slice(0, 7) === todayDate.slice(0, 7)
    ).length,
    week: week.map((day) => results.some((result) => result.date === day)),
    courses: getCourses(results),
  };
}
