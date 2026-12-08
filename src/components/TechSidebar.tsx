import React from 'react';
import { ALL_SUBPAGES, SUBPAGE_CATEGORIES, SubpageArticle } from '../data/subpagesData';
import {
  Ship,
  Wrench,
  Zap,
  ShieldAlert,
  Calculator,
  ChevronRight,
  Globe,
  ExternalLink,
  Flame,
  FileText,
  Anchor,
  Compass,
  GraduationCap
} from 'lucide-react';

interface TechSidebarProps {
  onNavigateToSubpage: (category: string, slug: string) => void;
  onNavigateToCategory: (category: string) => void;
  onOpenSitemapModal?: () => void;
}

export const TechSidebar: React.FC<TechSidebarProps> = ({
  onNavigateToSubpage,
  onNavigateToCategory,
  onOpenSitemapModal,
}) => {
  const [selectedTab, setSelectedTab] = React.useState<string>('injini-kuu');

  const currentCategoryArticles = ALL_SUBPAGES.filter((a) => a.category === selectedTab).slice(0, 6);
  const trendingArticles = [...ALL_SUBPAGES].sort((a, b) => b.views - a.views).slice(0, 5);

  const getCategoryIcon = (id: string) => {
    switch (id) {
      case 'injini-kuu':
      case 'simu':
        return <Ship className="w-3.5 h-3.5" />;
      case 'mitambo-msaidizi':
      case 'apps':
        return <Wrench className="w-3.5 h-3.5" />;
      case 'umeme-na-otomesheni':
      case 'internet':
        return <Zap className="w-3.5 h-3.5" />;
      case 'sheria-na-usalama':
      case 'jinsi-ya':
        return <ShieldAlert className="w-3.5 h-3.5" />;
      case 'vipimo-na-miongozo':
      case 'bei':
        return <Calculator className="w-3.5 h-3.5" />;
      default:
        return <Anchor className="w-3.5 h-3.5" />;
    }
  };

  return (
    <aside className="w-full space-y-6">
      {/* Founder Card: Saad Ally Nassor */}
      <div className="bg-amber-50/70 dark:bg-gradient-to-br dark:from-amber-950/30 dark:via-zinc-900 dark:to-black rounded-2xl p-4 border border-amber-300 dark:border-[#FFC107]/40 shadow-sm dark:shadow-lg space-y-2">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-[#FFC107] text-black font-black flex items-center justify-center text-xs shadow shrink-0">
            SAN
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-800 dark:text-[#FFC107] block">
              Muanzilishi / Founder
            </span>
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Saad Ally Nassor</h4>
          </div>
        </div>
        <p className="text-[11px] text-slate-700 dark:text-zinc-300 leading-relaxed">
          Founder & Chief Marine Engineering Technologist of SAN25 Marine Hub. Dedicated to delivering university-grade naval architecture calculations and NIT academic courseware.
        </p>
        <div className="text-[10px] text-slate-500 dark:text-zinc-400 font-mono">
          Email: <a href="mailto:saadally02@gmail.com" className="text-amber-700 dark:text-[#FFC107] font-semibold hover:underline">saadally02@gmail.com</a>
        </div>
      </div>

      {/* Category Subpages Explorer Widget */}
      <div className="bg-white dark:bg-zinc-900/80 rounded-2xl p-5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-lg">
        <div className="flex items-center justify-between mb-4 pb-3 border-b border-slate-200 dark:border-white/10">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-amber-500 dark:bg-[#FFC107] animate-pulse" />
            <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">
              Marine Engineering Subpages
            </h3>
          </div>
          <span className="text-[10px] font-bold text-black bg-[#FFC107] px-2 py-0.5 rounded-full">
            50+ Articles
          </span>
        </div>

        {/* Category Pills Tab */}
        <div className="flex flex-wrap gap-1.5 mb-4">
          {SUBPAGE_CATEGORIES.map((cat) => {
            const isActive = selectedTab === cat.id;
            return (
              <button
                key={cat.id}
                onClick={() => setSelectedTab(cat.id)}
                className={`px-2.5 py-1.5 rounded-xl text-xs font-bold flex items-center gap-1.5 transition-all cursor-pointer ${
                  isActive
                    ? 'bg-[#FFC107] text-black shadow-sm font-black scale-102'
                    : 'bg-slate-100 dark:bg-white/5 hover:bg-slate-200 dark:hover:bg-white/10 text-slate-700 dark:text-zinc-300 border border-slate-200 dark:border-white/5'
                }`}
              >
                {getCategoryIcon(cat.id)}
                <span className="truncate max-w-[120px]">{cat.label.split('&')[0].trim()}</span>
              </button>
            );
          })}
        </div>

        {/* List of Latest Subpages in Active Category */}
        <div className="space-y-2.5">
          {currentCategoryArticles.map((article, idx) => (
            <button
              key={article.id}
              onClick={() => onNavigateToSubpage(article.category, article.slug)}
              className="w-full text-left p-2.5 rounded-xl bg-slate-50 dark:bg-black/40 hover:bg-slate-100 dark:hover:bg-black/80 border border-slate-200 dark:border-white/5 hover:border-amber-500 dark:hover:border-[#FFC107]/40 transition-all group flex items-start gap-2.5 cursor-pointer"
            >
              <span className="w-5 h-5 rounded-md bg-slate-200 dark:bg-white/5 group-hover:bg-[#FFC107] text-slate-600 dark:text-zinc-400 group-hover:text-black font-black text-[10px] flex items-center justify-center shrink-0 transition-colors mt-0.5">
                {idx + 1}
              </span>
              <div className="flex-1 min-w-0">
                <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200 group-hover:text-amber-700 dark:group-hover:text-[#FFC107] transition-colors line-clamp-2 leading-snug">
                  {article.title}
                </h4>
                <div className="flex items-center gap-2 text-[10px] text-slate-500 dark:text-zinc-500 mt-1">
                  <span>{article.readTime}</span>
                  <span>•</span>
                  <span>C/Eng SAN25</span>
                </div>
              </div>
              <ChevronRight className="w-3.5 h-3.5 text-slate-400 dark:text-zinc-600 group-hover:text-amber-600 dark:group-hover:text-[#FFC107] group-hover:translate-x-0.5 transition-all shrink-0 mt-1" />
            </button>
          ))}
        </div>

        <button
          onClick={() => onNavigateToCategory(selectedTab)}
          className="w-full mt-4 py-2 text-center text-xs font-bold text-amber-700 dark:text-[#FFC107] hover:underline cursor-pointer border-t border-slate-200 dark:border-white/5 pt-3 block"
        >
          View all technical guides in /{selectedTab}/ &rarr;
        </button>
      </div>

      {/* NIT Academic Courseware & PDF Library Widget */}
      <div className="bg-white dark:bg-gradient-to-br dark:from-amber-950/40 dark:via-zinc-900 dark:to-black rounded-2xl p-5 border border-amber-300 dark:border-[#FFC107]/30 shadow-sm dark:shadow-lg space-y-3">
        <div className="flex items-center gap-2.5">
          <div className="w-9 h-9 rounded-xl bg-white p-1 border border-amber-300 shadow shrink-0 flex items-center justify-center">
            <img
              src="/assets/aistudio/IMG-20261104-WA0113_1__cc428c64.jpg"
              alt="NIT Emblem"
              className="w-full h-full object-contain"
            />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-[#FFC107] block">
              NIT Dar es Salaam Repository
            </span>
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Course Notes & Textbooks</h4>
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
          Access all 17 lecture notes & textbooks: Drydocking (SRT 04105), Maneuvering (Ch. 6), Ship Design (SRT 06107), Lines Plan (SRT 04104), and Dr. C.B. Barrass Stability.
        </p>
        <button
          onClick={() => {
            onNavigateToCategory('library');
            setTimeout(() => {
              const el = document.getElementById('academic-library');
              if (el) el.scrollIntoView({ behavior: 'smooth' });
            }, 100);
          }}
          className="w-full py-2 px-3 rounded-xl bg-[#FFC107] hover:bg-amber-400 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer shadow-sm"
        >
          <GraduationCap className="w-3.5 h-3.5" />
          <span>Open Academic Library</span>
        </button>
      </div>

      {/* Naval Architecture & Hydrodynamics Lab Widget */}
      <div className="bg-white dark:bg-gradient-to-br dark:from-blue-950/40 dark:via-zinc-900 dark:to-black rounded-2xl p-5 border border-blue-200 dark:border-blue-500/30 shadow-sm dark:shadow-lg space-y-3">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-xl bg-blue-50 dark:bg-blue-500/20 text-blue-600 dark:text-blue-400 border border-blue-200 dark:border-blue-500/30 flex items-center justify-center">
            <Compass className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-blue-700 dark:text-blue-400 block">
              Naval Architecture Suite
            </span>
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Hydrodynamics & Stability</h4>
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed">
          Compute total ship resistance ($R_T$), IMO 2008 intact GZ curves, drydocking upthrust ($P$), and 6-stage Design Spiral sizing.
        </p>
        <button
          onClick={() => onNavigateToCategory('naval-architecture')}
          className="w-full py-2 px-3 rounded-xl bg-blue-50 dark:bg-blue-600/30 hover:bg-blue-100 dark:hover:bg-blue-600/50 border border-blue-200 dark:border-blue-500/40 text-blue-800 dark:text-blue-200 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 transition-colors cursor-pointer"
        >
          <span>Open Naval Architecture Lab</span>
          <ChevronRight className="w-3.5 h-3.5" />
        </button>
      </div>

      {/* Seafarers Worldwide eSIM Roaming Widget */}
      <div className="bg-white dark:bg-gradient-to-br dark:from-zinc-950 dark:via-zinc-900 dark:to-black rounded-2xl p-5 border-2 border-amber-300 dark:border-[#FFC107]/30 shadow-sm dark:shadow-xl relative overflow-hidden group">
        <div className="absolute top-0 right-0 w-24 h-24 bg-[#FFC107]/15 dark:bg-[#FFC107]/10 rounded-bl-full pointer-events-none group-hover:bg-[#FFC107]/25 transition-colors" />
        <div className="flex items-center gap-2 mb-3">
          <div className="w-7 h-7 rounded-lg bg-[#FFC107] text-black flex items-center justify-center">
            <Globe className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] font-black uppercase tracking-wider text-amber-700 dark:text-[#FFC107] block">
              Seafarers & Port Roaming
            </span>
            <h4 className="text-sm font-black text-slate-900 dark:text-white">Airalo Global Seafarer eSIM</h4>
          </div>
        </div>
        <p className="text-xs text-slate-600 dark:text-zinc-300 leading-relaxed mb-4">
          Stay connected instantly the moment your vessel arrives in port (Singapore, Rotterdam, Dubai, Mombasa, Dar es Salaam) without swapping local plastic SIMs.
        </p>
        <a
          href="https://airalo.tpk.ro/MR9pD32b"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full py-2.5 px-4 rounded-xl bg-[#FFC107] hover:bg-amber-400 text-black font-black text-xs uppercase tracking-wider flex items-center justify-center gap-2 shadow-sm hover:scale-102 transition-all block text-center"
        >
          <span>Connect Airalo eSIM in Port</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>
      </div>

      {/* Trending Popular Articles in Marine Engineering */}
      <div className="bg-white dark:bg-zinc-900/80 rounded-2xl p-5 border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-lg">
        <div className="flex items-center gap-2 mb-4 pb-3 border-b border-slate-200 dark:border-white/10">
          <Flame className="w-4 h-4 text-amber-600 dark:text-amber-400" />
          <h3 className="text-sm font-black uppercase tracking-wider text-slate-900 dark:text-white">
            Most Read Maritime Topics
          </h3>
        </div>
        <div className="space-y-3">
          {trendingArticles.map((art, idx) => (
            <button
              key={art.id}
              onClick={() => onNavigateToSubpage(art.category, art.slug)}
              className="w-full text-left flex items-start gap-3 group cursor-pointer"
            >
              <span className="text-xl font-black text-slate-300 dark:text-zinc-600 group-hover:text-amber-600 dark:group-hover:text-[#FFC107] transition-colors leading-none w-5 text-right shrink-0">
                0{idx + 1}
              </span>
              <div className="flex-1 min-w-0">
                <span className="text-[10px] font-bold text-amber-700 dark:text-[#FFC107] uppercase tracking-wider block">
                  {art.categoryLabel}
                </span>
                <h4 className="text-xs font-bold text-slate-800 dark:text-zinc-200 group-hover:text-slate-950 dark:group-hover:text-white transition-colors line-clamp-2 leading-snug">
                  {art.title}
                </h4>
                <span className="text-[10px] text-slate-500 dark:text-zinc-500 mt-0.5 block">
                  {art.views.toLocaleString()} readers
                </span>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Google Search Console Sitemap Quick Link */}
      <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-slate-200 dark:border-white/5 flex items-center justify-between shadow-xs dark:shadow-none">
        <div className="flex items-center gap-2.5">
          <FileText className="w-4 h-4 text-amber-600 dark:text-[#FFC107]" />
          <div>
            <h5 className="text-xs font-bold text-slate-900 dark:text-white">Google Sitemap</h5>
            <span className="text-[10px] text-slate-500 dark:text-zinc-400">sitemap.json (55+ URLs)</span>
          </div>
        </div>
        <a
          href="/sitemap.json"
          target="_blank"
          rel="noopener noreferrer"
          className="text-xs font-black text-amber-700 dark:text-[#FFC107] hover:underline flex items-center gap-1"
        >
          <span>Open</span>
          <ExternalLink className="w-3 h-3" />
        </a>
      </div>
    </aside>
  );
};
