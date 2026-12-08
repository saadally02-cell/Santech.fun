import React from 'react';
import { TECH_SHOWCASE_DATA } from '../data/newsData';
import { TechShowcaseItem } from '../types';
import { Ship, Eye, Sparkles, Zap, Shield, ChevronRight, X, Layers } from 'lucide-react';

export const TechShowcaseSection: React.FC = () => {
  const [selectedItem, setSelectedItem] = React.useState<TechShowcaseItem | null>(null);
  const [activeTab, setActiveTab] = React.useState<string>('all');

  const filteredItems = activeTab === 'all'
    ? TECH_SHOWCASE_DATA
    : TECH_SHOWCASE_DATA.filter((item) => (item.category || item.tag || '').toLowerCase().includes(activeTab.toLowerCase()));

  return (
    <section id="tech-showcase" className="my-12 space-y-6">
      {/* Header Banner */}
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-4 border-b border-slate-200 dark:border-white/10">
        <div>
          <div className="flex items-center gap-2 mb-1">
            <span className="px-2.5 py-0.5 rounded text-[10px] font-black uppercase tracking-widest bg-amber-100 dark:bg-[#FFC107]/15 text-amber-800 dark:text-[#FFC107] border border-amber-300 dark:border-[#FFC107]/30">
              SAN25 MARINE MACHINERY SPOTLIGHT 2026
            </span>
          </div>
          <h2 className="display-serif text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight flex items-center gap-2">
            <Ship className="w-6 h-6 text-amber-600 dark:text-[#FFC107]" />
            Advanced Marine Propulsion & Auxiliary Machinery Systems
          </h2>
          <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1">
            Explore cutting-edge marine propulsion, shipboard autonomous control, subsea robotics, and naval architecture innovations.
          </p>
        </div>

        {/* Marine Engineering Machinery Categories / Filter Pills */}
        <div className="flex items-center gap-2 overflow-x-auto scrollbar-none pb-1">
          {[
            { id: 'all', label: 'All Marine Systems' },
            { id: 'injini-kuu', label: 'Main Propulsion' },
            { id: 'mitambo-msaidizi', label: 'Auxiliary Machinery' },
            { id: 'umeme-na-otomesheni', label: 'Automation & HV' }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold uppercase tracking-wider transition-all cursor-pointer whitespace-nowrap ${
                activeTab === tab.id
                  ? 'bg-[#FFC107] text-black shadow-lg shadow-amber-500/20 font-black'
                  : 'bg-white dark:bg-zinc-900 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Photo Showcase Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredItems.map((item) => (
          <div
            key={item.id}
            onClick={() => setSelectedItem(item)}
            className="group bg-white dark:bg-zinc-900/75 border border-slate-200 dark:border-white/10 rounded-2xl overflow-hidden hover:border-emerald-500 dark:hover:border-[#10b981]/50 transition-all duration-300 flex flex-col cursor-pointer shadow-md hover:shadow-xl hover:-translate-y-1"
          >
            {/* Image Box */}
            <div className="relative aspect-[16/10] overflow-hidden bg-slate-100 dark:bg-zinc-950">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-95 group-hover:opacity-100"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-900/70 via-transparent to-transparent dark:from-zinc-950 dark:via-zinc-950/20 opacity-80" />

              <div className="absolute top-3 left-3">
                <span className="px-2.5 py-1 rounded text-[10px] font-extrabold uppercase tracking-wider bg-white/95 dark:bg-black/80 backdrop-blur text-emerald-700 dark:text-[#10b981] border border-emerald-200 dark:border-[#10b981]/30 shadow-xs">
                  {item.category}
                </span>
              </div>

              <div className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity">
                <span className="p-2 rounded bg-[#10b981] text-black font-bold text-xs flex items-center gap-1 shadow-lg">
                  <Eye className="w-3.5 h-3.5" /> Inspect
                </span>
              </div>
            </div>

            {/* Info Box */}
            <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
              <div>
                <span className="text-[10px] text-slate-500 dark:text-zinc-500 font-bold uppercase tracking-widest block mb-1">
                  YEAR {item.year || '2026'} • HARDWARE SPEC
                </span>
                <h3 className="text-base font-extrabold text-slate-900 dark:text-white group-hover:text-emerald-700 dark:group-hover:text-[#10b981] transition-colors line-clamp-1">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-600 dark:text-zinc-400 mt-1 line-clamp-2 leading-relaxed">
                  {item.description}
                </p>
              </div>

              {/* Specs Pills */}
              <div className="space-y-2 pt-2 border-t border-slate-100 dark:border-white/10">
                <div className="flex flex-wrap gap-1.5">
                  {item.specs.slice(0, 2).map((spec, i) => (
                    <span
                      key={i}
                      className="text-[10px] font-mono bg-slate-100 dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 px-2 py-0.5 rounded border border-slate-200 dark:border-white/10"
                    >
                      ⚡ {spec.label}: {spec.value}
                    </span>
                  ))}
                </div>

                <div className="flex items-center justify-between text-xs text-emerald-700 dark:text-[#10b981] font-semibold pt-1">
                  <span className="flex items-center gap-1 text-[11px]">
                    <Sparkles className="w-3.5 h-3.5" /> {item.impact || item.tag}
                  </span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Detail Modal for Selected Tech Item */}
      {selectedItem && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 dark:bg-black/85 backdrop-blur-md animate-fadeIn">
          <div className="bg-white dark:bg-zinc-900 border border-slate-200 dark:border-white/10 w-full max-w-3xl rounded-2xl shadow-2xl overflow-hidden relative max-h-[90vh] flex flex-col">
            {/* Header */}
            <div className="p-4 bg-slate-50 dark:bg-zinc-950 border-b border-slate-200 dark:border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="px-2.5 py-0.5 rounded text-[10px] font-extrabold uppercase tracking-widest bg-emerald-50 dark:bg-[#10b981]/20 text-emerald-800 dark:text-[#10b981] border border-emerald-200 dark:border-[#10b981]/30">
                  {selectedItem.category || selectedItem.tag}
                </span>
                <span className="text-xs text-slate-500 dark:text-zinc-400 font-bold uppercase tracking-wider">SAN25 MARINE HARDWARE SPOTLIGHT</span>
              </div>
              <button
                onClick={() => setSelectedItem(null)}
                className="p-1.5 text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white bg-slate-100 dark:bg-zinc-800 rounded border border-slate-200 dark:border-white/10 transition-colors cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Scrollable Modal Content */}
            <div className="p-6 overflow-y-auto space-y-6">
              <div className="rounded-xl overflow-hidden border border-slate-200 dark:border-white/10 max-h-80 bg-slate-100 dark:bg-zinc-950 relative">
                <img
                  src={selectedItem.image}
                  alt={selectedItem.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div>
                <h2 className="display-serif text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white mb-2">
                  {selectedItem.title}
                </h2>
                <p className="text-xs text-emerald-700 dark:text-[#10b981] font-bold uppercase tracking-wider mb-4">
                  {selectedItem.subtitle || selectedItem.tag}
                </p>
                <p className="text-sm text-slate-700 dark:text-zinc-300 leading-relaxed">
                  {selectedItem.description}
                </p>
              </div>

              {/* Specs Box */}
              <div className="bg-slate-50 dark:bg-zinc-950/80 p-4 rounded-xl border border-slate-200 dark:border-white/10 space-y-3">
                <h4 className="text-xs font-black uppercase tracking-[0.2em] text-slate-800 dark:text-zinc-300 flex items-center gap-2">
                  <Zap className="w-4 h-4 text-emerald-700 dark:text-[#10b981]" /> Technical Specifications & Engineering Data
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {selectedItem.specs.map((spec, idx) => (
                    <div key={idx} className="p-2.5 bg-white dark:bg-zinc-900 rounded border border-slate-200 dark:border-white/10 text-xs font-mono text-slate-800 dark:text-zinc-200 flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-emerald-600 dark:bg-[#10b981]" />
                      <span><span className="text-slate-500 dark:text-zinc-400">{spec.label}:</span> {spec.value}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Impact Card */}
              <div className="p-4 bg-emerald-50 dark:bg-[#10b981]/10 rounded-xl border border-emerald-200 dark:border-[#10b981]/30 flex items-center gap-3">
                <Shield className="w-6 h-6 text-emerald-700 dark:text-[#10b981] shrink-0" />
                <div>
                  <h5 className="text-xs font-bold text-slate-900 dark:text-white uppercase tracking-wider">Maritime Sector Impact:</h5>
                  <p className="text-xs text-emerald-800 dark:text-[#10b981] font-semibold">{selectedItem.impact || selectedItem.tag}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
};
