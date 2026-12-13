export const MAIN_NAVIGATION = [
  { key: 'home', label: 'Home', href: '/' },
  { key: 'study', label: 'Study', href: '/classes/' },
  { key: 'practice', label: 'Practice', href: '/classes/?resource=mcqs#find-resources' },
  { key: 'boards', label: 'Boards', href: '/results-gazettes/' },
  { key: 'coding', label: 'Coding', href: '/courses/' },
] as const;

export const MORE_NAVIGATION = [
  { label: 'Notes & PDFs', href: '/classes/?resource=notes#find-resources' },
  { label: 'Past papers', href: '/classes/?resource=papers#find-resources' },
  { label: 'Smart syllabus', href: '/smart-syllabus/' },
  { label: 'Education updates', href: '/blogs/' },
  { label: 'Programming quizzes', href: '/quizzes/' },
  { label: 'Weekly competition', href: '/competition/' },
  { label: 'About RayTech', href: '/about/' },
] as const;

// Featured levels stay deliberately bounded. Other/new levels are in All classes.
export const QUICK_STUDY_LEVELS = [
  {slug:'11th-class',label:'11th Class'},
  {slug:'12th-class',label:'12th Class'},
  {slug:'dit-intermediate',label:'DIT Semester 1'},
  {slug:'dit-semester-2',label:'DIT Semester 2'},
] as const;

export function studyShortcutHref(level:string,resource:'notes'|'mcqs'|'papers'|'class'):string {
  const selected=QUICK_STUDY_LEVELS.some(item=>item.slug===level)?level:'';
  if(resource==='class')return selected?`/classes/${selected}/`:'/classes/';
  const params=new URLSearchParams();if(selected)params.set('class',selected);
  params.set('resource',resource);
  return '/classes/?'+params.toString()+'#find-resources';
}

export type MainNavigationKey = typeof MAIN_NAVIGATION[number]['key'];
export function activeNavigationKey(pathname: string, search = ''): MainNavigationKey | undefined {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\/+$/, '') || '/';
  if (path === '/') return 'home';
  if (/^\/(?:quizzes|competition)(?:\/|$)/.test(path)) return 'practice';
  if (/^\/(?:courses|learn)(?:\/|$)/.test(path)) return 'coding';
  if (/^\/results-gazettes(?:\/|$)/.test(path)) return 'boards';
  if (/^\/classes(?:\/|$)/.test(path)) {
    if (/\/mcqs(?:\/|$)/.test(path) || new URLSearchParams(search).get('resource') === 'mcqs') return 'practice';
    return 'study';
  }
  if (/^\/smart-syllabus(?:\/|$)/.test(path)) return 'study';
  return undefined;
}
