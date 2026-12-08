import React from 'react';
import { Bookmark, X, Trash2, ArrowRight } from 'lucide-react';
import { Article } from '../types';

interface BookmarksDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  bookmarkedArticles: Article[];
  onSelectArticle: (article: Article) => void;
  onRemoveBookmark: (articleId: string) => void;
}

export const BookmarksDrawer: React.FC<BookmarksDrawerProps> = ({
  isOpen,
  onClose,
  bookmarkedArticles,
  onSelectArticle,
  onRemoveBookmark,
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-900/50 dark:bg-black/80 backdrop-blur-sm animate-fadeIn">
      <div className="w-full max-w-md bg-white dark:bg-zinc-900 border-l border-slate-200 dark:border-white/10 h-full flex flex-col shadow-2xl max-w-full overflow-hidden">
        {/* Header */}
        <div className="p-4 bg-slate-50 dark:bg-zinc-950 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
          <div className="flex items-center gap-2 text-slate-900 dark:text-white font-bold text-xs uppercase tracking-wider">
            <Bookmark className="w-4 h-4 text-emerald-700 dark:text-[#10b981] fill-current" />
            <span>Vipengele Vilivyohifadhiwa ({bookmarkedArticles.length})</span>
          </div>
          <button
            onClick={onClose}
            className="p-1.5 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white bg-white dark:bg-zinc-800 rounded border border-slate-200 dark:border-white/10 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content List */}
        <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-slate-50/70 dark:bg-zinc-950/60">
          {bookmarkedArticles.length === 0 ? (
            <div className="text-center py-12 text-slate-500 dark:text-zinc-400 space-y-3">
              <Bookmark className="w-12 h-12 mx-auto text-slate-300 dark:text-zinc-700 stroke-1" />
              <p className="text-sm font-medium text-slate-700 dark:text-zinc-300">Haujahifadhi makala yoyote bado.</p>
              <p className="text-xs text-slate-500 dark:text-zinc-500 max-w-xs mx-auto">
                Bofya icon ya bookmark kwenye makala yoyote ili kuweka hapa na kusoma baadaye!
              </p>
            </div>
          ) : (
            bookmarkedArticles.map((article) => (
              <div
                key={article.id}
                className="p-3 bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 rounded-xl flex items-center gap-3 hover:border-emerald-500 dark:hover:border-[#10b981]/40 transition-colors group shadow-xs"
              >
                <img
                  src={article.image}
                  alt={article.title}
                  className="w-16 h-16 rounded object-cover shrink-0 opacity-95 dark:opacity-90"
                />
                <div className="flex-1 min-w-0">
                  <span className="text-[10px] font-extrabold text-emerald-700 dark:text-[#10b981] uppercase tracking-wider">
                    {article.categoryName}
                  </span>
                  <h4
                    onClick={() => {
                      onSelectArticle(article);
                      onClose();
                    }}
                    className="text-xs font-bold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-[#10b981] transition-colors line-clamp-2 cursor-pointer leading-snug"
                  >
                    {article.title}
                  </h4>
                </div>

                <button
                  onClick={() => onRemoveBookmark(article.id)}
                  className="p-2 text-slate-400 dark:text-zinc-500 hover:text-rose-600 dark:hover:text-red-400 hover:bg-slate-100 dark:hover:bg-zinc-800 rounded transition-colors cursor-pointer shrink-0"
                  title="Ondoa"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
