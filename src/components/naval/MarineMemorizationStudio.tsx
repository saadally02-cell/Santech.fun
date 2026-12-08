import React, { useState, useMemo } from 'react';
import {
  BookOpen,
  RotateCw,
  CheckCircle2,
  Search,
  Download,
  Copy,
  Check,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  FileText,
  Lightbulb,
  ShieldAlert,
  ExternalLink,
  Award,
  Sparkles,
  Calculator
} from 'lucide-react';
import {
  MEMORIZATION_CARDS,
  MEMORIZATION_MODULES,
  MemorizationCard
} from '../../data/marineMemorizationCards';
import { MathExpression } from './MathExpression';

export const MarineMemorizationStudio: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'flashcards' | 'cheatsheet'>('flashcards');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [studyFilter, setStudyFilter] = useState<'all' | 'unmastered'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');

  // Flashcard states
  const [currentCardIndex, setCurrentCardIndex] = useState<number>(0);
  const [isFlipped, setIsFlipped] = useState<boolean>(false);
  const [masteredIds, setMasteredIds] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('san25_mastered_formulas');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  // Filtered cards based on Category, Study Progress, and Search Query
  const filteredCards = useMemo(() => {
    return MEMORIZATION_CARDS.filter((card) => {
      const matchesCategory = selectedCategory === 'all' || card.category === selectedCategory;
      const matchesStudy = studyFilter === 'all' || !masteredIds.includes(card.id);
      const q = searchQuery.toLowerCase().trim();
      if (!q) return matchesCategory && matchesStudy;

      const matchesSearch =
        card.topic.toLowerCase().includes(q) ||
        card.formulaTitle.toLowerCase().includes(q) ||
        card.plainFormula.toLowerCase().includes(q) ||
        card.moduleCode.toLowerCase().includes(q) ||
        card.keyMustRemember.some((k) => k.toLowerCase().includes(q)) ||
        card.mnemonicOrTrick.toLowerCase().includes(q);

      return matchesCategory && matchesStudy && matchesSearch;
    });
  }, [selectedCategory, studyFilter, searchQuery, masteredIds]);

  const safeIndex = Math.min(currentCardIndex, Math.max(0, filteredCards.length - 1));
  const currentCard = filteredCards[safeIndex];

  const handleNextCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev + 1) % Math.max(1, filteredCards.length));
  };

  const handlePrevCard = () => {
    setIsFlipped(false);
    setCurrentCardIndex((prev) => (prev - 1 + filteredCards.length) % Math.max(1, filteredCards.length));
  };

  const handleShuffle = () => {
    setIsFlipped(false);
    if (filteredCards.length > 1) {
      let nextIdx = Math.floor(Math.random() * filteredCards.length);
      if (nextIdx === safeIndex) {
        nextIdx = (safeIndex + 1) % filteredCards.length;
      }
      setCurrentCardIndex(nextIdx);
    }
  };

  const toggleMastered = (cardId: string) => {
    setMasteredIds((prev) => {
      const next = prev.includes(cardId) ? prev.filter((id) => id !== cardId) : [...prev, cardId];
      try {
        localStorage.setItem('san25_mastered_formulas', JSON.stringify(next));
      } catch (e) {
        console.error(e);
      }
      return next;
    });
  };

  const handleCopyFormula = (card: MemorizationCard, e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    navigator.clipboard.writeText(
      `${card.formulaTitle}:\n${card.plainFormula}\nUnits: ${card.units}\nRule: ${card.quickRuleOfThumb}`
    );
    setCopiedId(card.id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleOpenRawSheet = () => {
    window.open('/downloads/SAN25_Marine_Formulas_CheatSheet.md', '_blank');
  };

  const masteryPct = Math.round((masteredIds.length / Math.max(1, MEMORIZATION_CARDS.length)) * 100);

  return (
    <section id="memorization-studio" className="space-y-6 animate-fadeIn max-w-7xl mx-auto px-4 sm:px-6">
      {/* Studio Header Card */}
      <div className="rounded-2xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/10 p-6 sm:p-8 shadow-sm dark:shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div className="space-y-2.5 max-w-3xl">
            <div className="flex items-center gap-2 text-amber-700 dark:text-[#FFC107] text-[11px] font-bold uppercase tracking-widest">
              <Sparkles className="w-3.5 h-3.5" />
              <span>SAN25 Formula Mastery Deck · MEO Class 1, 2, 4 & NIT</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white editorial-font tracking-tight">
              Kukariri Kanuni & Vitu Muhimu vya Kukumbuka
            </h1>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              Mkusanyiko uliopangiliwa kutoka mafaili 17 rasmi ya masomo. Kila fomula imeandikwa kwa mpangilio halisi wa kihisabati (kwa alama ya mstari mlalo wa kugawanya juu na chini) ili ikusaidie kukariri kwa haraka na usahihi mtihanini.
            </p>
          </div>

          {/* Export Actions */}
          <div className="flex items-center gap-2.5 shrink-0 flex-wrap">
            <a
              href="/downloads/SAN25_Marine_Formulas_CheatSheet.md"
              download="SAN25_Marine_Formulas_CheatSheet.md"
              className="py-2.5 px-4 rounded-xl bg-[#FFC107] hover:bg-amber-400 text-black font-black text-xs uppercase tracking-wider flex items-center gap-2 transition-colors shadow"
            >
              <Download className="w-4 h-4" />
              <span>Pakua Cheat Sheet (.MD)</span>
            </a>

            <button
              onClick={handleOpenRawSheet}
              className="py-2.5 px-4 rounded-xl bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 font-bold text-xs uppercase tracking-wider flex items-center gap-2 border border-slate-200 dark:border-white/10 transition-colors cursor-pointer"
            >
              <FileText className="w-4 h-4 text-amber-600 dark:text-[#FFC107]" />
              <span>Fungua Nakala</span>
            </button>
          </div>
        </div>

        {/* Clean Progress Bar & Stats Row */}
        <div className="mt-6 pt-5 border-t border-slate-200 dark:border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div className="flex items-center gap-4 text-xs">
            <span className="flex items-center gap-1.5 text-slate-700 dark:text-zinc-300 font-semibold">
              <Award className="w-4 h-4 text-amber-600 dark:text-[#FFC107]" />
              Maendeleo ya Kukariri
            </span>
            <span className="text-slate-400 dark:text-zinc-500">·</span>
            <span className="font-mono font-bold text-emerald-700 dark:text-emerald-400 tabular-nums">
              {masteredIds.length} / {MEMORIZATION_CARDS.length} Kanuni ({masteryPct}%)
            </span>
          </div>

          <div className="flex items-center gap-3 w-full sm:w-auto">
            <div className="flex-1 sm:w-64 bg-slate-100 dark:bg-zinc-900 rounded-full h-2 border border-slate-200 dark:border-white/10 overflow-hidden">
              <div
                className="bg-gradient-to-r from-[#FFC107] to-emerald-500 h-full transition-all duration-500"
                style={{ width: `${masteryPct}%` }}
              />
            </div>
          </div>
        </div>
      </div>

      {/* Control Toolbar: Mode Switch + Unmastered Toggle + Search */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-3 bg-white dark:bg-zinc-900/90 p-2.5 rounded-2xl border border-slate-200 dark:border-white/10 shadow-sm dark:shadow-none">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setActiveTab('flashcards')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'flashcards'
                ? 'bg-[#FFC107] text-black font-black'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            <RotateCw className="w-3.5 h-3.5" />
            <span>Flashcards</span>
          </button>

          <button
            onClick={() => setActiveTab('cheatsheet')}
            className={`px-4 py-2 rounded-xl text-xs font-bold uppercase tracking-wider transition-colors cursor-pointer flex items-center gap-2 ${
              activeTab === 'cheatsheet'
                ? 'bg-[#FFC107] text-black font-black'
                : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            <BookOpen className="w-3.5 h-3.5" />
            <span>Jedwali Kamili ({filteredCards.length})</span>
          </button>

          <span className="hidden sm:inline text-slate-300 dark:text-zinc-700 px-1">|</span>

          <button
            onClick={() => {
              setStudyFilter((prev) => (prev === 'all' ? 'unmastered' : 'all'));
              setCurrentCardIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-2 rounded-xl text-xs font-semibold transition-colors cursor-pointer border ${
              studyFilter === 'unmastered'
                ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
                : 'bg-slate-50 dark:bg-zinc-950 text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-white/10 hover:text-slate-900 dark:hover:text-white'
            }`}
          >
            {studyFilter === 'unmastered' ? 'Zilizobaki Tu (Unmastered)' : 'Kanuni Zote'}
          </button>
        </div>

        {/* Search Field */}
        <div className="relative min-w-[260px] w-full lg:w-80">
          <Search className="w-4 h-4 text-slate-400 dark:text-zinc-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => {
              setSearchQuery(e.target.value);
              setCurrentCardIndex(0);
            }}
            placeholder="Tafuta kanuni, Schneekluth, GM, FSE..."
            className="w-full bg-slate-50 dark:bg-zinc-950 border border-slate-300 dark:border-white/10 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:border-[#FFC107]"
          />
        </div>
      </div>

      {/* Module Selector Strip */}
      <div className="flex items-center gap-1.5 overflow-x-auto pb-1.5 scrollbar-thin">
        {MEMORIZATION_MODULES.map((mod) => (
          <button
            key={mod.id}
            onClick={() => {
              setSelectedCategory(mod.id);
              setCurrentCardIndex(0);
              setIsFlipped(false);
            }}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer border ${
              selectedCategory === mod.id
                ? 'bg-[#FFC107] text-black border-[#FFC107] font-bold'
                : 'bg-white dark:bg-zinc-900/70 text-slate-600 dark:text-zinc-400 border-slate-200 dark:border-white/10 hover:text-slate-900 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800'
            }`}
          >
            {mod.label}
          </button>
        ))}
      </div>

      {/* ========================================================= */}
      {/* TAB 1: FLASHCARD STUDY MODE                               */}
      {/* ========================================================= */}
      {activeTab === 'flashcards' && (
        <div className="space-y-5">
          {filteredCards.length === 0 || !currentCard ? (
            <div className="p-12 text-center bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/10 rounded-2xl space-y-3 shadow-sm dark:shadow-none">
              <Lightbulb className="w-10 h-10 text-slate-400 dark:text-zinc-600 mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">
                {studyFilter === 'unmastered' && masteredIds.length === MEMORIZATION_CARDS.length
                  ? 'Hongera! Umekariri kanuni zote kikamilifu.'
                  : 'Hakuna kadi iliyopatikana kwa kichujio hiki'}
              </h3>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setSelectedCategory('all');
                  setStudyFilter('all');
                }}
                className="px-4 py-2 rounded-xl bg-[#FFC107] text-black font-bold text-xs cursor-pointer"
              >
                Onyesha Kanuni Zote
              </button>
            </div>
          ) : (
            <div className="max-w-5xl mx-auto space-y-4">
              {/* Top Study Control Bar */}
              <div className="flex items-center justify-between gap-3 px-1">
                <span className="text-xs font-mono text-slate-500 dark:text-zinc-400 tabular-nums">
                  Kadi <strong className="text-slate-900 dark:text-white">{safeIndex + 1}</strong> / {filteredCards.length}
                </span>

                <div className="flex items-center gap-2">
                  <button
                    onClick={handleShuffle}
                    className="px-3 py-1.5 rounded-lg bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white border border-slate-200 dark:border-white/10 transition-colors cursor-pointer flex items-center gap-1.5 text-xs font-medium shadow-xs dark:shadow-none"
                  >
                    <Shuffle className="w-3.5 h-3.5 text-amber-600 dark:text-[#FFC107]" />
                    <span>Changanya</span>
                  </button>

                  <button
                    onClick={() => toggleMastered(currentCard.id)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer flex items-center gap-1.5 border ${
                      masteredIds.includes(currentCard.id)
                        ? 'bg-emerald-50 dark:bg-emerald-500/15 text-emerald-800 dark:text-emerald-300 border-emerald-300 dark:border-emerald-500/40'
                        : 'bg-white dark:bg-zinc-900 text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25'
                    }`}
                  >
                    <CheckCircle2
                      className={`w-3.5 h-3.5 ${
                        masteredIds.includes(currentCard.id) ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-zinc-500'
                      }`}
                    />
                    <span>{masteredIds.includes(currentCard.id) ? 'Imekaririwa' : 'Weka Alama ya Kukariri'}</span>
                  </button>
                </div>
              </div>

              {/* Flashcard Surface */}
              <div
                onClick={() => setIsFlipped(!isFlipped)}
                className="cursor-pointer min-h-[440px] rounded-2xl bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/15 hover:border-amber-400 dark:hover:border-[#FFC107]/50 p-6 sm:p-8 transition-colors shadow-lg dark:shadow-2xl flex flex-col justify-between select-none"
              >
                {/* Uncluttered Header Metadata Line */}
                <div className="flex flex-wrap items-center justify-between gap-2 pb-4 border-b border-slate-200 dark:border-white/10">
                  <div className="text-xs text-slate-500 dark:text-zinc-400 font-medium">
                    <span className="font-mono font-bold text-amber-700 dark:text-[#FFC107]">{currentCard.moduleCode}</span>
                    <span className="mx-2 text-slate-300 dark:text-zinc-600">·</span>
                    <span>{currentCard.categoryLabel}</span>
                  </div>

                  <div className="flex items-center gap-3 text-xs text-slate-500 dark:text-zinc-400">
                    {isFlipped && (
                      <button
                        onClick={(e) => handleCopyFormula(currentCard, e)}
                        className="px-2.5 py-1 rounded-md bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-300 flex items-center gap-1.5 text-[11px] cursor-pointer"
                      >
                        {copiedId === currentCard.id ? (
                          <>
                            <Check className="w-3 h-3 text-emerald-600 dark:text-emerald-400" />
                            <span className="text-emerald-700 dark:text-emerald-300">Imenakiliwa</span>
                          </>
                        ) : (
                          <>
                            <Copy className="w-3 h-3 text-amber-600 dark:text-[#FFC107]" />
                            <span>Nakili</span>
                          </>
                        )}
                      </button>
                    )}
                    <span className="flex items-center gap-1.5 text-slate-600 dark:text-zinc-400 font-medium">
                      <RotateCw className="w-3.5 h-3.5 text-amber-600 dark:text-[#FFC107]" />
                      <span>{isFlipped ? 'Rudi Swali' : 'Onyesha Fomula'}</span>
                    </span>
                  </div>
                </div>

                {/* Front Side: Prompt / Recall Challenge */}
                {!isFlipped ? (
                  <div className="py-10 space-y-5 text-center my-auto max-w-2xl mx-auto">
                    <div className="text-xs font-semibold uppercase tracking-widest text-amber-700 dark:text-[#FFC107]">
                      {currentCard.sourceDoc}
                    </div>
                    <h2 className="text-2xl sm:text-3xl font-black text-slate-900 dark:text-white editorial-font leading-snug">
                      {currentCard.topic}
                    </h2>
                    <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                      Andika au taja kwa kichwa kanuni ya{' '}
                      <strong className="text-slate-900 dark:text-zinc-200">{currentCard.formulaTitle}</strong>, vigezo vyake vyote, na masharti makuu ya usalama au ukaguzi.
                    </p>
                    <div className="pt-2">
                      <span className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-amber-50 dark:bg-zinc-900 border border-amber-300 dark:border-[#FFC107]/30 text-amber-800 dark:text-[#FFC107] text-xs font-bold">
                        <Lightbulb className="w-4 h-4" />
                        Bofya kadi hii kugeuza na kuona kanuni iliyopangwa
                      </span>
                    </div>
                  </div>
                ) : (
                  /* Back Side: Stacked Horizontal-Dash Formula Plate & Structured Recall Notes */
                  <div className="py-5 space-y-5 text-left animate-fadeIn">
                    {/* Prominent Mathematical Formula Plate */}
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2 text-[11px] uppercase tracking-wider text-slate-600 dark:text-zinc-400 font-bold">
                        <span>{currentCard.formulaTitle}</span>
                        <span className="font-mono text-slate-500 dark:text-zinc-400 normal-case">Kipimo: {currentCard.units}</span>
                      </div>
                      <div className="p-5 sm:p-6 rounded-xl bg-slate-50 dark:bg-[#070B12] border border-amber-300 dark:border-[#FFC107]/30 overflow-x-auto">
                        <div className="text-slate-900 dark:text-[#FFC107] min-w-fit">
                          <MathExpression node={currentCard.formulaAst} size="xl" />
                        </div>
                      </div>
                    </div>

                    {/* Two-Column Structured Study Grid */}
                    <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
                      {/* Left: Variable Key */}
                      <div className="lg:col-span-5 bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-white/10 rounded-xl p-4 space-y-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-slate-600 dark:text-zinc-400 block">
                          Vigezo vya Kanuni
                        </span>
                        <div className="space-y-2">
                          {currentCard.parameterBreakdown.map((p, i) => (
                            <div key={i} className="text-xs leading-relaxed border-b border-slate-200 dark:border-white/5 last:border-0 pb-1.5 last:pb-0">
                              <span className="font-serif italic font-bold text-amber-700 dark:text-[#FFC107] mr-2">{p.symbol}</span>
                              <span className="text-slate-700 dark:text-zinc-300">{p.meaning}</span>
                              <span className="text-slate-500 dark:text-zinc-500 font-mono ml-1.5">[{p.unit}]</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Right: Must-Know Points */}
                      <div className="lg:col-span-7 bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-white/10 rounded-xl p-4 space-y-2.5">
                        <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-700 dark:text-emerald-400 flex items-center gap-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5" /> Vitu Muhimu vya Kukumbuka
                        </span>
                        <ul className="space-y-1.5 text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">
                          {currentCard.keyMustRemember.map((point, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="text-amber-600 dark:text-[#FFC107] font-bold">–</span>
                              <span>{point}</span>
                            </li>
                          ))}
                        </ul>
                        {currentCard.workedExample && (
                          <div className="mt-2 pt-2 border-t border-slate-200 dark:border-white/10 text-xs text-slate-700 dark:text-zinc-300 flex items-start gap-2">
                            <Calculator className="w-3.5 h-3.5 text-amber-600 dark:text-[#FFC107] shrink-0 mt-0.5" />
                            <span>
                              <strong className="text-slate-900 dark:text-white">Mfano: </strong>
                              {currentCard.workedExample}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Memory Aid + Examiner Trap Strip */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                      <div className="p-3.5 rounded-xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/25 flex items-start gap-2.5 text-xs">
                        <Lightbulb className="w-4 h-4 text-amber-600 dark:text-[#FFC107] shrink-0 mt-0.5" />
                        <div className="leading-relaxed">
                          <span className="font-bold text-amber-800 dark:text-[#FFC107]">Mbinu ya Kukariri: </span>
                          <span className="text-amber-950 dark:text-amber-100/90">{currentCard.mnemonicOrTrick}</span>
                        </div>
                      </div>

                      {currentCard.examTrapWarning ? (
                        <div className="p-3.5 rounded-xl bg-rose-50 dark:bg-rose-950/30 border border-rose-200 dark:border-rose-500/30 flex items-start gap-2.5 text-xs">
                          <ShieldAlert className="w-4 h-4 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                          <div className="leading-relaxed">
                            <span className="font-bold text-rose-800 dark:text-rose-300">Mtego wa Mtihani: </span>
                            <span className="text-rose-900 dark:text-rose-100/90">{currentCard.examTrapWarning}</span>
                          </div>
                        </div>
                      ) : (
                        <div className="p-3.5 rounded-xl bg-slate-50 dark:bg-zinc-900/60 border border-slate-200 dark:border-white/10 text-xs leading-relaxed text-slate-700 dark:text-zinc-300">
                          <span className="font-bold text-slate-900 dark:text-white">Kanuni ya Haraka: </span>
                          {currentCard.quickRuleOfThumb}
                        </div>
                      )}
                    </div>
                  </div>
                )}

                {/* Card Footer */}
                <div className="pt-4 mt-4 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 text-xs text-slate-500 dark:text-zinc-400">
                  <span className="truncate">{currentCard.sourceDoc}</span>
                  <a
                    href={currentCard.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="text-amber-700 dark:text-[#FFC107] hover:underline flex items-center gap-1 shrink-0 font-semibold"
                  >
                    <span>Fungua PDF Asili</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </div>

              {/* Navigation Controls */}
              <div className="flex items-center justify-between gap-3">
                <button
                  onClick={handlePrevCard}
                  className="flex-1 py-3 px-4 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-slate-200 dark:border-white/10 transition-colors cursor-pointer shadow-xs dark:shadow-none"
                >
                  <ChevronLeft className="w-4 h-4 text-amber-600 dark:text-[#FFC107]" />
                  <span>Iliyopita</span>
                </button>

                <button
                  onClick={() => setIsFlipped(!isFlipped)}
                  className="py-3 px-6 rounded-xl bg-[#FFC107] hover:bg-amber-400 text-black font-black text-xs uppercase tracking-wider transition-colors cursor-pointer shadow-sm"
                >
                  {isFlipped ? 'Geuza Swali' : 'Onyesha Fomula'}
                </button>

                <button
                  onClick={handleNextCard}
                  className="flex-1 py-3 px-4 rounded-xl bg-white dark:bg-zinc-900 hover:bg-slate-100 dark:hover:bg-zinc-800 text-slate-800 dark:text-zinc-200 font-bold text-xs uppercase tracking-wider flex items-center justify-center gap-2 border border-slate-200 dark:border-white/10 transition-colors cursor-pointer shadow-xs dark:shadow-none"
                >
                  <span>Inayofuata</span>
                  <ChevronRight className="w-4 h-4 text-amber-600 dark:text-[#FFC107]" />
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      {/* ========================================================= */}
      {/* TAB 2: COMPLETE CHEAT SHEET GRID                          */}
      {/* ========================================================= */}
      {activeTab === 'cheatsheet' && (
        <div className="space-y-5">
          <div className="flex items-center justify-between border-b border-slate-200 dark:border-white/10 pb-3 text-xs">
            <span className="font-mono text-slate-500 dark:text-zinc-400 tabular-nums">
              Inaonyesha kanuni <strong className="text-slate-900 dark:text-white">{filteredCards.length}</strong> kati ya{' '}
              <strong className="text-slate-900 dark:text-white">{MEMORIZATION_CARDS.length}</strong>
            </span>

            <a
              href="/downloads/SAN25_Marine_Formulas_CheatSheet.md"
              download
              className="text-amber-700 dark:text-[#FFC107] font-bold hover:underline flex items-center gap-1.5"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Pakua Orodha Yote (.MD)</span>
            </a>
          </div>

          <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
            {filteredCards.map((card) => (
              <article
                key={card.id}
                className="bg-white dark:bg-zinc-950 border border-slate-200 dark:border-white/10 hover:border-amber-400 dark:hover:border-[#FFC107]/40 rounded-2xl p-6 transition-colors flex flex-col justify-between space-y-4 shadow-sm dark:shadow-none"
              >
                <div className="space-y-4">
                  {/* Unboxed Metadata Line + Actions */}
                  <div className="flex items-center justify-between gap-2">
                    <div className="text-xs text-slate-500 dark:text-zinc-400">
                      <span className="font-mono font-bold text-amber-700 dark:text-[#FFC107]">{card.moduleCode}</span>
                      <span className="mx-2 text-slate-300 dark:text-zinc-600">·</span>
                      <span>{card.categoryLabel}</span>
                    </div>

                    <div className="flex items-center gap-1.5 shrink-0">
                      <button
                        onClick={() => handleCopyFormula(card)}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200 dark:border-white/10 text-slate-700 dark:text-zinc-300 hover:text-slate-900 dark:hover:text-white transition-colors cursor-pointer"
                        title="Nakili Fomula"
                      >
                        {copiedId === card.id ? (
                          <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                        ) : (
                          <Copy className="w-3.5 h-3.5 text-amber-600 dark:text-[#FFC107]" />
                        )}
                      </button>

                      <button
                        onClick={() => toggleMastered(card.id)}
                        className="p-1.5 rounded-lg bg-slate-100 dark:bg-zinc-900 hover:bg-slate-200 dark:hover:bg-zinc-800 border border-slate-200 dark:border-white/10 cursor-pointer transition-colors"
                        title={masteredIds.includes(card.id) ? 'Imekaririwa' : 'Tia alama ya kukariri'}
                      >
                        <CheckCircle2
                          className={`w-3.5 h-3.5 ${
                            masteredIds.includes(card.id) ? 'text-emerald-600 dark:text-emerald-400' : 'text-slate-400 dark:text-zinc-600 hover:text-slate-600 dark:hover:text-zinc-400'
                          }`}
                        />
                      </button>
                    </div>
                  </div>

                  {/* Topic Heading */}
                  <div>
                    <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-snug">{card.topic}</h3>
                    <p className="text-xs text-slate-500 dark:text-zinc-400 mt-0.5">{card.formulaTitle}</p>
                  </div>

                  {/* Crisp Stacked Horizontal-Dash Equation Plate */}
                  <div className="p-4 sm:p-5 rounded-xl bg-slate-50 dark:bg-[#070B12] border border-amber-300 dark:border-[#FFC107]/30 overflow-x-auto space-y-2">
                    <div className="text-slate-900 dark:text-[#FFC107] min-w-fit">
                      <MathExpression node={card.formulaAst} size="lg" />
                    </div>
                    <div className="text-[11px] font-mono text-slate-500 dark:text-zinc-400 pt-1 border-t border-slate-200 dark:border-white/5">
                      Kipimo: {card.units}
                    </div>
                  </div>

                  {/* Key Points */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 dark:text-zinc-400 block">
                      Vitu Muhimu vya Kukumbuka
                    </span>
                    <ul className="space-y-1 text-xs text-slate-700 dark:text-zinc-300 leading-relaxed">
                      {card.keyMustRemember.map((item, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <span className="text-amber-600 dark:text-[#FFC107] font-bold">–</span>
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Mnemonic & Examiner Trap */}
                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-amber-50 dark:bg-amber-500/5 border border-amber-200 dark:border-amber-500/20 text-xs text-amber-950 dark:text-amber-100/90 flex items-start gap-2">
                      <Lightbulb className="w-3.5 h-3.5 text-amber-600 dark:text-[#FFC107] shrink-0 mt-0.5" />
                      <div>
                        <span className="font-bold text-amber-800 dark:text-[#FFC107]">Mbinu: </span>
                        <span>{card.mnemonicOrTrick}</span>
                      </div>
                    </div>

                    {card.examTrapWarning && (
                      <div className="p-3 rounded-xl bg-rose-50 dark:bg-rose-950/25 border border-rose-200 dark:border-rose-500/25 text-xs text-rose-900 dark:text-rose-200/90 flex items-start gap-2">
                        <ShieldAlert className="w-3.5 h-3.5 text-rose-600 dark:text-rose-400 shrink-0 mt-0.5" />
                        <div>
                          <span className="font-bold text-rose-800 dark:text-rose-300">Tahadhari: </span>
                          <span>{card.examTrapWarning}</span>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Footer */}
                <div className="pt-3 border-t border-slate-200 dark:border-white/10 flex items-center justify-between gap-3 text-[11px] text-slate-500 dark:text-zinc-400">
                  <span className="truncate">{card.sourceDoc}</span>
                  <a
                    href={card.pdfPath}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-amber-700 dark:text-[#FFC107] hover:underline flex items-center gap-1 font-semibold shrink-0"
                  >
                    <span>Soma PDF</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </div>
              </article>
            ))}
          </div>
        </div>
      )}
    </section>
  );
};
