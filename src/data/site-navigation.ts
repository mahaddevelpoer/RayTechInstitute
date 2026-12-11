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
