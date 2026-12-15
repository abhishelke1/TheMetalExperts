import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export function Breadcrumbs({ items, theme = 'dark' }) {
  if (!items || items.length === 0) return null;

  const isDark = theme === 'dark';

  return (
    <nav aria-label="Breadcrumb" className="mb-5">
      <ol
        className={`flex flex-wrap items-center gap-1.5 text-xs font-mono uppercase tracking-wider ${
          isDark ? 'text-steel-300' : 'text-steel-500'
        }`}
      >
        {items.map((item, idx) => {
          const isLast = idx === items.length - 1;
          return (
            <li key={item.url || item.name} className="inline-flex items-center gap-1.5">
              {idx > 0 && <ChevronRight className="w-3.5 h-3.5 opacity-60" aria-hidden="true" />}
              {isLast || !item.url ? (
                <span className={isDark ? 'text-spark-400 font-semibold' : 'text-spark-text font-semibold'}>
                  {item.name}
                </span>
              ) : (
                <Link
                  to={item.url}
                  className={`hover:underline ${
                    isDark ? 'hover:text-warm-100' : 'hover:text-graphite-900'
                  }`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
