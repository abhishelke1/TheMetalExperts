export function buildPath(lang, subPath = '') {
  const cleanSub = subPath.replace(/^\/+|\/+$/g, '');
  return cleanSub ? `/${lang}/${cleanSub}` : `/${lang}`;
}

export function switchLanguagePath(currentPathname, targetLang) {
  const parts = currentPathname.split('/').filter(Boolean);
  if (parts.length === 0) return `/${targetLang}`;
  if (['en', 'mr', 'hi'].includes(parts[0])) {
    parts[0] = targetLang;
    return `/${parts.join('/')}`;
  }
  return `/${targetLang}`;
}
