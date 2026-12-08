import React from 'react';
import { SubpageArticle, SUBPAGE_CATEGORIES, getSubpagesByCategory, normalizeCategory } from '../data/subpagesData';
import {
  Ship,
  Wrench,
  Zap,
  ShieldAlert,
  Calculator,
  ChevronRight,
  ArrowLeft,
  Sparkles,
  Compass,
  Anchor,
  BookOpen
} from 'lucide-react';

interface CategorySubpagesViewProps {
  category: string;
  onNavigateToSubpage: (category: string, slug: string) => void;
  onBackToHome: () => void;
}

export const CategorySubpagesView: React.FC<CategorySubpagesViewProps> = ({
  category,
  onNavigateToSubpage,
  onBackToHome,
}) => {
  const [filterQuery, setFilterQuery] = React.useState('');
  const normalizedCat = normalizeCategory(category);
  const currentCategoryInfo = SUBPAGE_CATEGORIES.find((c) => c.id === normalizedCat) || {
    id: normalizedCat,
    label: normalizedCat,
    description: 'Comprehensive marine engineering operational guidelines and standards.',
    iconName: 'Ship',
  };

  const articles = getSubpagesByCategory(normalizedCat);

  const filtered = articles.filter((a) => {
    if (!filterQuery) return true;
    const q = filterQuery.toLowerCase();
    return (
      a.title.toLowerCase().includes(q) ||
      a.excerpt.toLowerCase().includes(q) ||
      a.tags.some((t) => t.toLowerCase().includes(q))
    );
  });

  const getCategoryIcon = (cat: string) => {
    const clean = normalizeCategory(cat);
    switch (clean) {
      case 'injini-kuu':
        return <Ship className="w-6 h-6 text-black" />;
      case 'mitambo-msaidizi':
        return <Wrench className="w-6 h-6 text-black" />;
      case 'umeme-na-otomesheni':
        return <Zap className="w-6 h-6 text-black" />;
      case 'sheria-na-usalama':
        return <ShieldAlert className="w-6 h-6 text-black" />;
      case 'vipimo-na-miongozo':
        return <Calculator className="w-6 h-6 text-black" />;
      default:
        return <Anchor className="w-6 h-6 text-black" />;
    }
  };

  return (
    <section className="space-y-8 animate-fadeIn max-w-7xl mx-auto">
      {/* Category Banner Header */}
      <div className="p-6 sm:p-10 rounded-3xl bg-gradient-to-r from-amber-50/60 via-white to-slate-50 dark:from-zinc-950 dark:via-zinc-900 dark:to-black border-2 border-amber-300 dark:border-[#FFC107]/40 shadow-xl dark:shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-80 h-80 bg-[#FFC107]/15 dark:bg-[#FFC107]/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -left-10 w-60 h-60 bg-blue-600/10 rounded-full blur-2xl pointer-events-none" />

        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="space-y-3">
            <button
              onClick={onBackToHome}
              className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-600 dark:text-zinc-400 hover:text-amber-700 dark:hover:text-[#FFC107] transition-colors mb-1 cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Back to Main Portal</span>
            </button>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-2xl bg-[#FFC107] flex items-center justify-center font-black shadow-lg">
                {getCategoryIcon(normalizedCat)}
              </div>
              <div>
                <span className="text-[11px] font-black uppercase tracking-widest text-amber-700 dark:text-[#FFC107] flex items-center gap-1">
                  <Compass className="w-3.5 h-3.5" /> Marine Engineering Discipline
                </span>
                <h1 className="text-2xl sm:text-4xl font-black text-slate-900 dark:text-white tracking-tight editorial-font">
                  {currentCategoryInfo.label}
                </h1>
              </div>
            </div>
            <p className="text-sm text-slate-600 dark:text-zinc-300 max-w-2xl leading-relaxed">
              {currentCategoryInfo.description}
            </p>
          </div>

          <div className="w-full md:w-80">
            <input
              type="text"
              value={filterQuery}
              onChange={(e) => setFilterQuery(e.target.value)}
              placeholder={`Search within ${currentCategoryInfo.label}...`}
              className="w-full bg-white dark:bg-black/70 border border-slate-300 dark:border-white/20 rounded-xl px-4 py-3 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#FFC107] transition-all shadow-xs"
            />
            <div className="mt-2 flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-400 px-1">
              <span>{filtered.length} technical articles</span>
              <span className="text-amber-700 dark:text-[#FFC107] font-bold">STCW Compliant</span>
            </div>
          </div>
        </div>
      </div>

      {/* Grid of Subpages */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {filtered.map((article) => (
          <div
            key={article.id}
            onClick={() => onNavigateToSubpage(article.category, article.slug)}
            className="group bg-white dark:bg-zinc-900/90 hover:bg-slate-50 dark:hover:bg-zinc-900 border border-slate-200 dark:border-white/10 hover:border-[#FFC107]/80 dark:hover:border-[#FFC107]/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all cursor-pointer flex flex-col justify-between"
          >
            <div>
              <div className="relative h-48 w-full overflow-hidden bg-slate-100 dark:bg-black">
                <img
                  src={article.imageUrl}
                  alt={article.title}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-lg text-[10px] font-black uppercase tracking-wider bg-white/95 dark:bg-black/85 text-amber-800 dark:text-[#FFC107] border border-amber-300 dark:border-[#FFC107]/40 shadow">
                  {article.categoryLabel}
                </span>
                <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded text-[10px] font-bold bg-white/90 dark:bg-black/75 text-slate-800 dark:text-zinc-300 backdrop-blur-sm">
                  {article.readTime}
                </span>
              </div>

              <div className="p-5 space-y-2">
                <h2 className="text-base font-black text-slate-900 dark:text-white group-hover:text-amber-700 dark:group-hover:text-[#FFC107] transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h2>
                <p className="text-xs text-slate-600 dark:text-zinc-400 line-clamp-3 leading-relaxed">
                  {article.excerpt}
                </p>

                {article.keySpecs && article.keySpecs.length > 0 && (
                  <div className="pt-2 grid grid-cols-2 gap-1.5 text-[10px]">
                    {article.keySpecs.slice(0, 2).map((spec, i) => (
                      <div key={i} className="bg-slate-50 dark:bg-black/50 px-2 py-1 rounded border border-slate-200 dark:border-white/5 truncate">
                        <span className="text-slate-500 dark:text-zinc-500">{spec.label}: </span>
                        <span className="text-amber-700 dark:text-[#FFC107] font-semibold">{spec.value}</span>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>

            <div className="p-5 pt-3 border-t border-slate-100 dark:border-white/5 flex items-center justify-between text-[11px] text-slate-500 dark:text-zinc-500 bg-slate-50/70 dark:bg-zinc-950/40">
              <span className="font-bold text-slate-600 dark:text-zinc-400 flex items-center gap-1.5">
                <BookOpen className="w-3.5 h-3.5 text-amber-700 dark:text-[#FFC107]" />
                {article.author}
              </span>
              <span className="flex items-center gap-1 text-amber-700 dark:text-[#FFC107] font-bold group-hover:translate-x-1 transition-transform">
                Read Guide <ChevronRight className="w-3.5 h-3.5" />
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
