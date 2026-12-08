import { FormulaNode } from '../components/naval/MathExpression';

export interface MemorizationCard {
  id: string;
  moduleId: string;
  moduleCode: string;
  sourceDoc: string;
  pdfPath: string;
  category: 'hydrodynamics' | 'stability' | 'drydocking' | 'propulsion' | 'maneuvering' | 'design' | 'safety' | 'cfd';
  categoryLabel: string;
  topic: string;
  formulaTitle: string;
  formulaAst: FormulaNode;
  plainFormula: string;
  units: string;
  parameterBreakdown: { symbol: string; meaning: string; unit: string }[];
  keyMustRemember: string[];
  mnemonicOrTrick: string;
  quickRuleOfThumb: string;
  examTrapWarning?: string;
  workedExample?: string;
}

// Declarative math AST builders so every fraction renders with a stacked horizontal dash bar
const sym = (
  text: string,
  sub?: string | FormulaNode,
  sup?: string | FormulaNode,
  italic?: boolean
): FormulaNode => ({ type: 'sym', text, sub, sup, italic });

const num = (text: string, sub?: string | FormulaNode, sup?: string | FormulaNode): FormulaNode => ({
  type: 'num',
  text,
  sub,
  sup,
});

const op = (text: string): FormulaNode => ({ type: 'op', text });
const txt = (text: string): FormulaNode => ({ type: 'text', text });
const frac = (n: FormulaNode, d: FormulaNode): FormulaNode => ({ type: 'frac', num: n, den: d });
const sqrt = (content: FormulaNode): FormulaNode => ({ type: 'sqrt', content });
const paren = (
  content: FormulaNode,
  kind: 'round' | 'square' | 'curly' = 'round',
  sup?: string | FormulaNode,
  sub?: string | FormulaNode
): FormulaNode => ({ type: 'paren', content, kind, sup, sub });
const seq = (...items: FormulaNode[]): FormulaNode => ({ type: 'seq', items });
const stack = (...rows: FormulaNode[]): FormulaNode => ({ type: 'stack', rows });
const sum = (content?: FormulaNode, sub?: FormulaNode): FormulaNode => ({ type: 'sum', content, sub });

export const MEMORIZATION_MODULES = [
  { id: 'all', label: 'Kanuni Zote (All 17 Modules)' },
  { id: 'stability', label: '1. Ship Stability & GZ Curves (Barrass 6th & Exercises)' },
  { id: 'hydrodynamics', label: '2. Hydrodynamics, 6-DOF & Drag (HYDRO-601)' },
  { id: 'drydocking', label: '3. Drydocking & Upthrust (NIT SRT 04105)' },
  { id: 'propulsion', label: '4. Propulsion & Prime Movers (NIT SRT 07104 & G7104)' },
  { id: 'maneuvering', label: '5. Maneuvering & Steering (Ch. 6)' },
  { id: 'cfd', label: '6. RANS CFD & Hull Interaction (Simonsen DTU)' },
  { id: 'design', label: '7. Design Methodology & Sizing (NIT SRT 06107 & 04104)' },
  { id: 'safety', label: '8. Safety, FFA & Class Surveys (NIT SRT 04104)' },
];

export const MEMORIZATION_CARDS: MemorizationCard[] = [
  // ==========================================
  // MODULE 1: SHIP STABILITY (BARRASS 6TH & EXERCISES)
  // ==========================================
  {
    id: 'stab-01',
    moduleId: 'barrass-masters-6th',
    moduleCode: 'BARRASS-6TH-CH06',
    sourceDoc: 'Ship Stability for Masters and Mates (6th Ed.)',
    pdfPath: '/assets/aistudio/Ship_Stability_for_Masters_pdf_24763260.pdf',
    category: 'stability',
    categoryLabel: 'Ship Stability',
    topic: 'Transverse Metacentric Height (GM)',
    formulaTitle: 'Transverse Initial GM & Metacentric Radius BM',
    formulaAst: stack(
      seq(
        sym('GM', undefined, undefined, false),
        op('='),
        sym('KM', undefined, undefined, false),
        op('−'),
        sym('KG', undefined, undefined, false),
        op('='),
        paren(seq(sym('KB', undefined, undefined, false), op('+'), sym('BM', undefined, undefined, false))),
        op('−'),
        sym('KG', undefined, undefined, false)
      ),
      seq(
        sym('BM', undefined, undefined, false),
        op('='),
        frac(sym('I', 'T'), sym('∇')),
        op('='),
        frac(seq(sym('L'), op('×'), sym('B', undefined, '3')), seq(num('12'), op('×'), sym('∇')))
      )
    ),
    plainFormula: 'GM = (KB + BM) - KG | BM = I_T ÷ ∇ = (L × B³) ÷ (12 × ∇)',
    units: 'Meters (m)',
    parameterBreakdown: [
      { symbol: 'KM', meaning: 'Height of Transverse Metacenter above Keel', unit: 'm' },
      { symbol: 'KB', meaning: 'Height of Center of Buoyancy above Keel (≈ 0.53 × Draft for modern hulls)', unit: 'm' },
      { symbol: 'BM', meaning: 'Transverse Metacentric Radius = I_T ÷ ∇', unit: 'm' },
      { symbol: 'KG', meaning: 'Height of Center of Gravity above Keel', unit: 'm' },
    ],
    keyMustRemember: [
      'GM > 0: Utulivu Chanya (Stable equilibrium - meli inarudi wima yenyewe).',
      'GM = 0: Utulivu wa Kati (Neutral equilibrium - ikipinda inabaki hapo hapo).',
      'GM < 0: Utulivu Hasi (Unstable equilibrium - meli inalalia upande mmoja kwa Angle of Loll).',
      'Kiwango cha chini cha IMO: GM_solid na GM_fluid kisipungue 0.15 m kwa meli za mizigo (0.20 m kwa meli za abiria).'
    ],
    mnemonicOrTrick: 'Kumbuka neno "K-B-M-G": Kutoka Keel (K), Buoyancy (B) ipo chini, Metacenter (M) ipo juu, na Gravity (G) inatakiwa iwe CHINI ya M ili meli iwe imara!',
    quickRuleOfThumb: 'Meli ikiwa na GM kubwa mno (>2.5m) inakuwa "STIFF" (ina roll haraka sana na kutingisha mizigo kwa kasi kali); GM ndogo mno (<0.3m) inakuwa "TENDER" (inayumba taratibu na kupata uvivu kurudi wima).',
    examTrapWarning: 'Usiwahi kusahau kupunguza Free Surface Effect (FSE) ili kupata GM_fluid. Examiners wa MEO orals watafeli jibu likiwa la GM_solid!',
    workedExample: 'Ikiwa KM = 8.45m, KG = 7.60m, na FSE loss = 0.12m: GM_solid = 8.45 - 7.60 = 0.85m; GM_fluid = 0.85 - 0.12 = 0.73m.'
  },
  {
    id: 'stab-02',
    moduleId: 'barrass-masters-6th',
    moduleCode: 'BARRASS-6TH-CH12',
    sourceDoc: 'Ship Stability for Masters and Mates (6th Ed.)',
    pdfPath: '/assets/aistudio/Ship_Stability_for_Masters_pdf_24763260.pdf',
    category: 'stability',
    categoryLabel: 'Ship Stability',
    topic: 'Wall-Sided Formula kwa Pembe Kubwa za Kuinama',
    formulaTitle: 'Wall-Sided Formula (Righting Lever GZ)',
    formulaAst: seq(
      sym('GZ', undefined, undefined, false),
      op('='),
      sym('sin', undefined, undefined, false),
      paren(sym('θ')),
      op('×'),
      paren(
        seq(
          sym('GM', undefined, undefined, false),
          op('+'),
          frac(num('1'), num('2')),
          op('×'),
          sym('BM', undefined, undefined, false),
          op('×'),
          sym('tan', undefined, '2', false),
          paren(sym('θ'))
        ),
        'square'
      )
    ),
    plainFormula: 'GZ = sin(θ) × [GM + (1 ÷ 2) × BM × tan²(θ)]',
    units: 'Meters (m)',
    parameterBreakdown: [
      { symbol: 'GZ', meaning: 'Righting Lever (Mkono wa Utulivu)', unit: 'm' },
      { symbol: 'θ', meaning: 'Angle of Heel (Pembe ya kuinama)', unit: 'degrees' },
      { symbol: 'GM', meaning: 'Transverse Metacentric Height', unit: 'm' },
      { symbol: 'BM', meaning: 'Transverse Metacentric Radius (I_T ÷ ∇)', unit: 'm' },
    ],
    keyMustRemember: [
      'Fomula hii inatumika kwa pembe hadi digrii 15° au hadi pale ukingo wa deck (deck edge) unapoanza kuzama majini.',
      'Kwa pembe ndogo (θ < 10°), tan²(θ) inakuwa ndogo sana, kwa hiyo inabaki: GZ = GM × sin(θ).',
      'Righting Moment (Nguvu ya kurudisha meli wima) = Displacement (Δ) × GZ.'
    ],
    mnemonicOrTrick: 'Mbinu: "GZ ni GM ikiongezwa nusu ya BM tan-square kwa msaada wa sin(θ)".',
    quickRuleOfThumb: 'Kama GM ni hasi (Negative GM), GZ itakuwa hasi mwanzoni, lakini ikizidi kuinama term ya (½ × BM × tan²θ) inakua na kuifanya GZ kuwa 0 kwenye Angle of Loll!',
    examTrapWarning: 'Wall-sided formula HAIWEZI kutumika mara tu ukingo wa deck unapoingia majini (deck immersion) kwa sababu sura ya waterplane inabadilika ghafla.',
  },
  {
    id: 'stab-03',
    moduleId: 'barrass-masters-6th',
    moduleCode: 'BARRASS-6TH-CH14',
    sourceDoc: 'Ship Stability for Masters and Mates (6th Ed.)',
    pdfPath: '/assets/aistudio/Ship_Stability_for_Masters_pdf_24763260.pdf',
    category: 'stability',
    categoryLabel: 'Ship Stability',
    topic: 'Angle of Loll (Meli Kulalia Upande kwa GM Hasi)',
    formulaTitle: 'Angle of Loll Calculation',
    formulaAst: seq(
      sym('tan', undefined, undefined, false),
      paren(sym('θ', txt('loll'))),
      op('='),
      op('±'),
      sqrt(frac(seq(num('−2'), op('×'), sym('GM', undefined, undefined, false)), sym('BM', undefined, undefined, false)))
    ),
    plainFormula: 'tan(θ_loll) = ±√[ (−2 × GM) ÷ BM ]',
    units: 'Degrees (°)',
    parameterBreakdown: [
      { symbol: 'θ_loll', meaning: 'Angle of Loll (Pembe ambayo meli inalalia bila mzigo)', unit: 'degrees' },
      { symbol: 'GM', meaning: 'Initial Metacentric Height (hapa lazima iwe hasi, kwa hiyo -2×GM inakuwa chanya)', unit: 'm' },
      { symbol: 'BM', meaning: 'Transverse Metacentric Radius', unit: 'm' },
    ],
    keyMustRemember: [
      'Angle of Loll inatokea WAKATI GM IKIWA HASI (Negative GM) na meli haina mzigo usio sawa (no list moment).',
      'Meli inalalia kushoto au kulia; ukijaribu kuisukuma iende wima, inavuka wima na kuangukia upande mwingine kwa kasi hatari (Flopping)!',
      'Jinsi ya Kutibu: Kwanza jaza tenki dogo la chini (Double Bottom) UPANDE WA CHINI AMBAO MELI IMELALIA (Low side first), USIJAZE UPANDE WA JUU KWANZA!'
    ],
    mnemonicOrTrick: 'KANUNI YA DHAHABU: "Low Side First!" Daima jaza maji upande wa chini kwanza ili kupunguza hatari ya meli kubingirika upande wa pili.',
    quickRuleOfThumb: 'Ukiona meli inalalia upande mmoja lakini hakuna mzigo mkubwa huko na inachelewa kurudi wima wakati wa wimbi dogo, hisi mara moja Angle of Loll!',
    examTrapWarning: 'Swali la Orals: "Meli ikiwa na Angle of Loll, unajaza tenki la ballast upande gani?" Ukisema "Upande wa Juu (High side)", umefeli mtihani papo hapo!',
  },
  {
    id: 'stab-04',
    moduleId: 'barrass-masters-6th',
    moduleCode: 'BARRASS-6TH-CH20',
    sourceDoc: 'Ship Stability for Masters and Mates (6th Ed.)',
    pdfPath: '/assets/aistudio/Ship_Stability_for_Masters_pdf_24763260.pdf',
    category: 'stability',
    categoryLabel: 'Ship Stability',
    topic: 'Free Surface Effect (FSE) - Kupoteza Utulivu Maji Yakicheza Tangi',
    formulaTitle: 'Virtual Loss of GM kutokana na Free Surface',
    formulaAst: seq(
      sym('ΔKG', txt('FSE'), undefined, false),
      op('='),
      frac(
        sum(paren(seq(sym('i', txt('tank')), op('×'), sym('ρ', txt('liq'))))),
        seq(sym('Δ'), op('×'), sym('ρ', txt('sea')))
      ),
      op('='),
      frac(
        seq(sym('l'), op('×'), sym('b', undefined, '3'), op('×'), sym('ρ', txt('liq'))),
        seq(num('12'), op('×'), sym('Δ'), op('×'), sym('ρ', txt('sea')))
      )
    ),
    plainFormula: 'ΔKG_FSE = (l × b³ × ρ_liq) ÷ (12 × Δ × ρ_sea)',
    units: 'Meters (m)',
    parameterBreakdown: [
      { symbol: 'l', meaning: 'Urefu wa tenki (Tank length)', unit: 'm' },
      { symbol: 'b', meaning: 'Upana wa tenki (Tank breadth) - ina athari ya CUBED (b³)!', unit: 'm' },
      { symbol: 'ρ_liq', meaning: 'Density ya kiowevu ndani ya tenki (Fuel oil = 0.95, Maji = 1.0)', unit: 't/m³' },
      { symbol: 'Δ', meaning: 'Jumla ya Displacement ya meli', unit: 'tonnes' },
      { symbol: 'ρ_sea', meaning: 'Density ya maji ya bahari (1.025)', unit: 't/m³' },
    ],
    keyMustRemember: [
      'Upana wa tenki (b) una nguvu ya mara tatu (b³): Tenki likiwa na upana mara 2 zaidi, hasara ya GM inakuwa mara 8 zaidi (2³ = 8)!',
      'Ukiweka Centerline Bulkhead moja katikati ya tenki, upana unagawanyika nusu (b ÷ 2), hivyo FSE inapungua kwa mara 4 (n² = 2² = 4)!',
      'Kiasi cha kiowevu ndani ya tenki hakina umuhimu sana: tenki likiwa robo, nusu au theluthi tatu, FSE inakaribia kulingana maadamu uso wa kiowevu unatembea huru.'
    ],
    mnemonicOrTrick: 'Kumbuka "B-CUBED": b³ ndiye adui mkubwa wa utulivu. Daima weka tenki liwe jembamba au libanwe na longitudinal wash bulkheads!',
    quickRuleOfThumb: 'Tangi likiwa aidha tupu kabisa (Empty) au limejaa kabisa (Pressed up 100%), FSE inakuwa SIFURI (0.00 m)!',
    examTrapWarning: 'Usisahau kugawanya kwa 12! Fomula ya Second Moment of Area ya mstatili ni i = (l × b³) ÷ 12.',
  },
  {
    id: 'stab-05',
    moduleId: 'barrass-masters-6th',
    moduleCode: 'BARRASS-6TH-CH25',
    sourceDoc: 'Ship Stability for Masters and Mates (6th Ed.)',
    pdfPath: '/assets/aistudio/Ship_Stability_for_Masters_pdf_24763260.pdf',
    category: 'stability',
    categoryLabel: 'Ship Stability & Trim',
    topic: 'Longitudinal Stability & MCTC (Moment to Change Trim 1cm)',
    formulaTitle: 'MCTC & Draft Change Equations (Aft / Forward)',
    formulaAst: stack(
      seq(
        sym('MCTC', undefined, undefined, false),
        op('='),
        frac(seq(sym('Δ'), op('×'), sym('GM', 'L', undefined, false)), seq(num('100'), op('×'), sym('L', 'BP'))),
        op('≈'),
        frac(seq(sym('Δ'), op('×'), sym('BM', 'L', undefined, false)), seq(num('100'), op('×'), sym('L', 'BP')))
      ),
      seq(
        sym('δT', 'a'),
        op('='),
        sym('Trim', undefined, undefined, false),
        op('×'),
        frac(seq(sym('L', 'BP'), op('−'), sym('LCF', undefined, undefined, false)), sym('L', 'BP')),
        op(','),
        sym('δT', 'f'),
        op('='),
        sym('Trim', undefined, undefined, false),
        op('×'),
        frac(sym('LCF', undefined, undefined, false), sym('L', 'BP'))
      )
    ),
    plainFormula: 'MCTC = (Δ × GM_L) ÷ (100 × L_BP) | δTa = Trim × (LBP − LCF) ÷ LBP',
    units: 'Tonnes-meters per centimeter (t-m/cm)',
    parameterBreakdown: [
      { symbol: 'Δ', meaning: 'Displacement ya meli', unit: 'tonnes' },
      { symbol: 'GM_L', meaning: 'Longitudinal Metacentric Height (kwa kawaida ≈ urefu wa meli)', unit: 'm' },
      { symbol: 'L_BP', meaning: 'Length Between Perpendiculars', unit: 'm' },
      { symbol: '100', meaning: 'Inabadilisha trim kutoka mita kuwa sentimeta', unit: 'cm/m' },
    ],
    keyMustRemember: [
      'Trim ya Meli = Draft Aft (nyuma) − Draft Forward (mbele).',
      'Trim kwa Sentimeta = Jumla ya Trimming Moments ÷ MCTC.',
      'Mabadiliko ya Draft Nyuma: δTa = Trim × (LBP − LCF) ÷ LBP.',
      'Mabadiliko ya Draft Mbele: δTf = Trim × LCF ÷ LBP (LCF ikipimwa kutoka Forward Perpendicular).'
    ],
    mnemonicOrTrick: 'Kanuni ya Kuongeza Mzigo: Mzigo ukiwekwa nyuma ya LCF (Longitudinal Center of Flotation), meli itatrim kwa nyuma (Trim by Stern); ukiwekwa mbele ya LCF, inatrim by head!',
    quickRuleOfThumb: 'Kama huna hydrostatic particulars, unaweza kukadiria: MCTC ≈ 0.000175 × Δ × (L_BP ÷ 10).',
    examTrapWarning: 'Kumbuka kuwa trimming inazungukia kitovu cha Flotation (LCF), SIYO katikati ya meli (Midships)!',
  },
  {
    id: 'stab-06',
    moduleId: 'barrass-masters-6th',
    moduleCode: 'BARRASS-6TH-CH40',
    sourceDoc: 'Ship Stability for Masters and Mates (6th Ed.)',
    pdfPath: '/assets/aistudio/Ship_Stability_for_Masters_pdf_24763260.pdf',
    category: 'stability',
    categoryLabel: 'Ship Stability & Squat',
    topic: 'Barrass Shallow Water Squat Formulas',
    formulaTitle: 'Ship Bodily Squat in Open & Confined Waters',
    formulaAst: stack(
      seq(
        sym('Squat', txt('open'), undefined, false),
        op('='),
        frac(seq(sym('C', 'B'), op('×'), sym('V', undefined, '2')), num('100'))
      ),
      seq(
        sym('Squat', txt('confined'), undefined, false),
        op('='),
        frac(seq(sym('C', 'B'), op('×'), sym('V', undefined, '2')), num('50'))
      )
    ),
    plainFormula: 'Squat Open = (Cb × V²) ÷ 100 [m] | Squat Confined = (Cb × V²) ÷ 50 [m]',
    units: 'Meters (m)',
    parameterBreakdown: [
      { symbol: 'C_B', meaning: 'Block Coefficient ya meli', unit: 'dimensionless' },
      { symbol: 'V', meaning: 'Ship Speed through the water', unit: 'knots' },
      { symbol: '100 & 50', meaning: 'Vipengele vya Barrass kwa maji wazi (100) na maji finyu/canals (50)', unit: 'constant' },
    ],
    keyMustRemember: [
      'Squat inatokea kutokana na Bernoulli effect: maji yakipita kwa kasi chini ya keel, presha inapungua na kuivuta meli chini majini!',
      'Meli zenye C_B > 0.70 (kama Tankers & Bulk Carriers) zinasquat BY THE BOW (mbele zaidi).',
      'Meli zenye C_B < 0.70 (kama Container ships & Passenger ferries) zinasquat BY THE STERN (nyuma zaidi).',
      'Kwenye maji finyu (Canals kama Suez au Panama), Squat ni mara 2 zaidi ya bahari wazi!'
    ],
    mnemonicOrTrick: 'Mbinu: "Full hull (Cb>0.7) inatumbukia Pua (Bow); Fine hull (Cb<0.7) inatumbukia Mkia (Stern)! Kasi ikiongezeka mara 2, Squat inaongezeka mara 4 (V²)."',
    quickRuleOfThumb: 'Ili kupunguza Squat kwa nusu, punguza kasi kwa 30% tu (kwa sababu ya uwiano wa V²)!',
    examTrapWarning: 'Examiners huuliza: "Ukiona meli inakaribia kugusa chini kwenye mfereji mwembamba, unaongeza speed au unapunguza?" JIBU: Punguza speed mara moja! Ukiongeza speed meli itazama zaidi na kukwama.',
    workedExample: 'Meli ya Cb = 0.80 ikipita kwenye canal kwa kasi ya knot 10: Squat = (0.80 × 100) ÷ 50 = 1.60 mita za kupoteza underkeel clearance!'
  },

  // ==========================================
  // MODULE 2: DRYDOCKING & SHIPBOARD MAINTENANCE (NIT SRT 04105)
  // ==========================================
  {
    id: 'dry-01',
    moduleId: 'nit-srt-04105',
    moduleCode: 'NIT-SRT-04105-CH03',
    sourceDoc: 'Dry Dock and Shipboard Maintenance (NIT)',
    pdfPath: '/assets/aistudio/A_dry_dock_and_shipboard_maitenance_251217_192217_036f7c2b.pdf',
    category: 'drydocking',
    categoryLabel: 'Drydocking & Maintenance',
    topic: 'Upthrust P Wakati wa Kuingia Gatini (Critical Period)',
    formulaTitle: 'Upthrust at Stern Keel Block & Virtual Loss of GM',
    formulaAst: stack(
      seq(
        sym('P'),
        op('='),
        frac(seq(txt('Trim (cm)'), op('×'), sym('MCTC', undefined, undefined, false)), sym('l'))
      ),
      seq(
        txt('Loss of '),
        sym('GM', undefined, undefined, false),
        op('='),
        frac(seq(sym('P'), op('×'), sym('KM', undefined, undefined, false)), sym('W'))
      )
    ),
    plainFormula: 'P = (Trim in cm × MCTC) ÷ l | Loss of GM = (P × KM) ÷ W',
    units: 'Tonnes (t) & Meters (m)',
    parameterBreakdown: [
      { symbol: 'P', meaning: 'Upthrust Force kwenye block ya nyuma kabisa', unit: 'tonnes' },
      { symbol: 't', meaning: 'Trim ya meli kwa sentimeta (lazima iwe trim by stern kidogo)', unit: 'cm' },
      { symbol: 'MCTC', meaning: 'Moment to change trim 1 cm', unit: 't-m/cm' },
      { symbol: 'l', meaning: 'Umbali kutoka LCF hadi stern keel block ya kwanza kuguswa', unit: 'm' },
      { symbol: 'KM', meaning: 'Transverse Metacenter height above keel', unit: 'm' },
      { symbol: 'W', meaning: 'Displacement ya meli (Δ)', unit: 'tonnes' },
    ],
    keyMustRemember: [
      'CRITICAL PERIOD: Kipindi kuanzia stern inapogusa blocks hadi pale meli nzima inapokaa juu ya keel blocks zote (Taking blocks overall).',
      'Wakati wa Critical Period, Upthrust P inasababisha "Virtual Rise of G", yaani G inapanda juu kidogo kidogo na GM inashuka!',
      'Meli LAZIMA iwe na GM chanya (Positive GM) ya kutosha kabla ya kuingia gatini ili isipoteze utulivu na kuangukia ubavu.',
      'Meli inatakiwa kuwa na Trim by Stern ndogo (mita 0.3 hadi 1.0) ili keel block ya nyuma iguse kwanza taratibu.'
    ],
    mnemonicOrTrick: 'Kumbuka "Kipindi cha Hatari (Critical Period) = Stern Touch mpaka All Blocks Touch". Wakati huu, Upthrust P inatenda kama uzito uliotolewa chini au kuongezwa juu!',
    quickRuleOfThumb: 'Kabla ya kuingia dock: Safisha bilge zote, funga tenki za ballast zisitingishike (Press up or dry out FSE = 0), na weka meli upright (List = 0°)!',
    examTrapWarning: 'Kamwe usiruhusu meli kuwa na LIST (kuinama ubavu) inapoingia gatini! Ikigusa blocks ikiwa na list, keel itateleza au blocks zitavunjika.',
    workedExample: 'Trim = 60 cm, MCTC = 150 t-m/cm, umbali l = 75 m: Upthrust P = (60 × 150) ÷ 75 = 120 tonnes. KM = 9.0m, W = 6,000t: Loss of GM = (120 × 9.0) ÷ 6,000 = 0.18m.'
  },
  {
    id: 'dry-02',
    moduleId: 'nit-srt-04105',
    moduleCode: 'NIT-SRT-04105-CH05',
    sourceDoc: 'Dry Dock and Shipboard Maintenance (NIT)',
    pdfPath: '/assets/aistudio/A_dry_dock_and_shipboard_maitenance_251217_192217_036f7c2b.pdf',
    category: 'drydocking',
    categoryLabel: 'Drydocking & Maintenance',
    topic: 'Declivity ya Sakafu ya Gati & Ukaguzi Kabla ya Kutoka (Undocking)',
    formulaTitle: 'Dock Declivity Ratio & Undocking Clearance Checks',
    formulaAst: seq(
      txt('Declivity Slope'),
      op('='),
      frac(num('1'), num('150')),
      txt(' to '),
      frac(num('1'), num('200'))
    ),
    plainFormula: 'Dock Declivity = 1 ÷ 150 to 1 ÷ 200 floor gradient',
    units: 'Vertical Rise : Horizontal Run',
    parameterBreakdown: [
      { symbol: 'Declivity', meaning: 'Mwinuko wa sakafu ya graving dock kuelekea mlango (entrance) ili maji yatoke vizuri', unit: 'm/m' },
    ],
    keyMustRemember: [
      'Gati la maji (Graving dock) linakuwa na mwinuko mdogo (1 : 150 au 1 : 200) kuruhusu maji kutiririka kwenda kwenye pampu za kuondoa maji.',
      'DOCKING PLAN: Ramani inayoonyesha eneo halisi la echo sounder transducers, sea chest boxes, bilge keels, na plugs ili keel blocks zisiwekwe juu yake!',
      'UNDOCKING CHECKS: Kabla maji hayajaingizwa ndani ya dock: Rudisha bottom plugs zote na uzifunge kwa cement box/compound, kagua sea chest gratings & sacrificial zinc anodes, fanya mtihani wa kugeuza usukani na propeller turning gear.'
    ],
    mnemonicOrTrick: 'ORALS CHECKLIST: "Plugs in, Anodes tight, Valves shut, Transducers clear, Tanks accounted for!"',
    quickRuleOfThumb: 'Kila bottom plug inayotolewa lazima iwekwe kwenye ubao maalum wa Chief Engineer na ihesabiwe moja baada ya nyingine kabla ya maji kuruhusiwa kuingia!',
    examTrapWarning: 'Kosa kubwa zaidi duniani: Kujaza maji gatini wakati bottom plug ya tenki haijarudishwa! Hii imegharimu meli nyingi kuzama gatini.',
  },

  // ==========================================
  // MODULE 3: SHIP HYDRODYNAMICS & DRAG (HYDRO-601 & SIMONSEN RANS)
  // ==========================================
  {
    id: 'hydro-01',
    moduleId: 'hydrodynamics-notes-6dof',
    moduleCode: 'HYDRO-601-RESISTANCE',
    sourceDoc: 'Ship Hydrodynamics, 6-DOF Motions & Propulsion Notes',
    pdfPath: '/assets/aistudio/HYDRODYNAMICS_NOTES_1_7c37eebc.pdf',
    category: 'hydrodynamics',
    categoryLabel: 'Ship Hydrodynamics',
    topic: 'ITTC 1957 Model-Ship Correlation Line & Hughes Viscous Drag',
    formulaTitle: 'ITTC 1957 Skin Friction & Froude Number',
    formulaAst: stack(
      seq(
        sym('C', 'F'),
        op('='),
        frac(
          num('0.075'),
          paren(seq(sym('log', '10', undefined, false), paren(sym('Rn', undefined, undefined, false)), op('−'), num('2')), 'round', '2')
        ),
        op(','),
        sym('F', 'n'),
        op('='),
        frac(sym('V'), sqrt(seq(sym('g'), op('×'), sym('L', 'BP'))))
      ),
      seq(
        sym('R', 'T'),
        op('='),
        paren(seq(num('1'), op('+'), sym('k'))),
        op('·'),
        sym('R', 'F'),
        op('+'),
        sym('R', 'W'),
        op('+'),
        sym('R', 'APP'),
        op('+'),
        sym('R', 'AA')
      )
    ),
    plainFormula: 'CF = 0.075 ÷ (log10(Rn) − 2)² | Fn = V ÷ √(g × L_BP) | RT = (1+k)·RF + RW + RAPP + RAA',
    units: 'Dimensionless & KiloNewtons (kN)',
    parameterBreakdown: [
      { symbol: 'C_F', meaning: 'Frictional Resistance Coefficient', unit: 'dimensionless' },
      { symbol: 'Rn', meaning: 'Reynolds Number = (V × L) ÷ ν (kinematic viscosity)', unit: 'dimensionless' },
      { symbol: '(1+k)', meaning: 'Hughes 3D Form Factor (viscous pressure resistance)', unit: '1.10 - 1.25' },
      { symbol: 'R_W', meaning: 'Wave-making resistance (inayotawaliwa na Froude Number Fn)', unit: 'kN' },
      { symbol: 'R_T', meaning: 'Total Towing Resistance', unit: 'kN' },
    ],
    keyMustRemember: [
      'Upinzani wa Frictional (R_F) unachukua 70% hadi 85% ya upinzani wote kwenye meli za mwendo wa taratibu (kama Tankers & Bulk Carriers)!',
      'Wave-making resistance (R_W) inakua kwa kasi sana mara tu Froude Number (Fn) inapozidi 0.25 − 0.30.',
      'Froude Number: Fn = V ÷ √(g × L_BP). Meli mbili zinafanana hydrodynamically ikiwa zina Fn sawa (Froude Law of Similarity).'
    ],
    mnemonicOrTrick: 'Kumbuka "Froude kwa Mawimbi (Fn = V ÷ √(gL)), Reynolds kwa Msuguano (Rn = VL ÷ ν)".',
    quickRuleOfThumb: 'Effective Towing Power (PE): P_E (kW) = R_T (kN) × V (m/s). Kasi ikiwa kwa knots: V(m/s) = knots × 0.5144.',
    examTrapWarning: 'Unapoingiza Reynolds number kwenye kikokotoo, hakikisha umetoa 2 kabla ya kubonyeza kipeo cha pili: (log10(Rn) − 2)²!',
  },
  {
    id: 'hydro-02',
    moduleId: 'hydrodynamics-notes-6dof',
    moduleCode: 'HYDRO-601-MOTIONS',
    sourceDoc: 'Ship Hydrodynamics, 6-DOF Motions & Propulsion Notes',
    pdfPath: '/assets/aistudio/HYDRODYNAMICS_NOTES_1_7c37eebc.pdf',
    category: 'hydrodynamics',
    categoryLabel: 'Ship Hydrodynamics',
    topic: '6 Degrees of Freedom (6-DOF) & Seakeeping Resonance',
    formulaTitle: 'Natural Roll Period & 6-DOF Motion Axes',
    formulaAst: stack(
      seq(
        sym('T', 'r'),
        op('≈'),
        frac(seq(num('2'), op('×'), sym('C'), op('×'), sym('B')), sqrt(sym('GM', undefined, undefined, false)))
      ),
      seq(
        txt('Translational: '),
        sym('Surge', undefined, undefined, false),
        paren(sym('x')),
        op(','),
        sym('Sway', undefined, undefined, false),
        paren(sym('y')),
        op(','),
        sym('Heave', undefined, undefined, false),
        paren(sym('z'))
      ),
      seq(
        txt('Rotational: '),
        sym('Roll', undefined, undefined, false),
        paren(sym('φ')),
        op(','),
        sym('Pitch', undefined, undefined, false),
        paren(sym('θ')),
        op(','),
        sym('Yaw', undefined, undefined, false),
        paren(sym('ψ'))
      )
    ),
    plainFormula: 'Tr ≈ (2 × C × B) ÷ √GM | Translational: Surge(x), Sway(y), Heave(z) | Rotational: Roll(φ), Pitch(θ), Yaw(ψ)',
    units: 'Seconds (s), Meters (m) & Degrees (°)',
    parameterBreakdown: [
      { symbol: 'Surge', meaning: 'Mwendo wa moja kwa moja mbele na nyuma kwenye longitudinal axis (X)', unit: 'm' },
      { symbol: 'Sway', meaning: 'Mwendo wa kuteleza ubavu kushoto na kulia kwenye transverse axis (Y)', unit: 'm' },
      { symbol: 'Heave', meaning: 'Mwendo wa kuinuka na kutua juu na chini kwenye vertical axis (Z)', unit: 'm' },
      { symbol: 'Roll', meaning: 'Kuzunguka ubavu kwa ubavu kuzunguka X-axis (ina restorative buoyancy)', unit: 'deg' },
      { symbol: 'Pitch', meaning: 'Kuinama pua na mkia kuzunguka Y-axis (ina restorative buoyancy)', unit: 'deg' },
      { symbol: 'Yaw', meaning: 'Kuyumba mwelekeo wa dira kuzunguka Z-axis (haina restorative force)', unit: 'deg' },
    ],
    keyMustRemember: [
      'Motions zenye Hydrostatic Restoring Force ni tatu tu: Heave, Roll, na Pitch (kwa sababu zikicheza, mabadiliko ya buoyancy yanazirudisha).',
      'Surge, Sway, na Yaw HAZINA restoring force ya kijiometri; zinategemea hydrodynamic damping na usukani.',
      'PARAMETRIC ROLL: Inatokea wakati wave encounter period Te inapokaribia nusu ya natural roll period (Te ≈ 0.5 Tr) kwenye head au following seas!'
    ],
    mnemonicOrTrick: 'Mbinu: "SSH ni mitembeo (Surge-Sway-Heave); RPY ni mizunguko (Roll-Pitch-Yaw)".',
    quickRuleOfThumb: 'Natural Roll Period Tr ≈ (2 × C × B) ÷ √GM (ambapo C ≈ 0.38 − 0.44). Meli yenye GM kubwa ina Tr fupi (quick jerky roll); GM ndogo ina Tr ndefu (slow lazy roll).',
    examTrapWarning: 'Swali la Orals: "Kati ya motions 6, ni zipi zinazosababisha kupoteza kontena baharini?" JIBU: Mchanganyiko wa Parametric Roll + Pitching mkali unaovunja lashing rods!',
  },
  {
    id: 'cfd-01',
    moduleId: 'simonsen-rans-cfd',
    moduleCode: 'CFD-RANS-DTU',
    sourceDoc: 'Rudder, Propeller and Hull Interaction by RANS (Dr. Simonsen, DTU)',
    pdfPath: '/assets/aistudio/Rudder_propeller_design_by_RANS_3886ae4f.PDF',
    category: 'cfd',
    categoryLabel: 'CFD & Hydrodynamic Maneuvering',
    topic: 'RANS Viscous Momentum & PMM Maneuvering Hydrodynamic Derivatives',
    formulaTitle: 'Reynolds-Averaged Navier-Stokes (RANS) Conservation Equation',
    formulaAst: seq(
      frac(seq(sym('∂'), paren(seq(sym('ρ'), sym('u', 'i')))), seq(sym('∂'), sym('t'))),
      op('+'),
      frac(seq(sym('∂'), paren(seq(sym('ρ'), sym('u', 'i'), sym('u', 'j')))), seq(sym('∂'), sym('x', 'j'))),
      op('='),
      op('−'),
      frac(seq(sym('∂'), sym('p')), seq(sym('∂'), sym('x', 'i'))),
      op('+'),
      frac(seq(sym('∂'), sym('τ', 'ij')), seq(sym('∂'), sym('x', 'j'))),
      op('+'),
      sym('f', 'i')
    ),
    plainFormula: '∂(ρ u_i) ÷ ∂t + ∂(ρ u_i u_j) ÷ ∂x_j = −∂p ÷ ∂x_i + ∂τ_ij ÷ ∂x_j + f_i',
    units: 'N/m³',
    parameterBreakdown: [
      { symbol: 'u_i', meaning: 'Mean velocity vector', unit: 'm/s' },
      { symbol: 'p', meaning: 'Static pressure', unit: 'Pa' },
      { symbol: 'τ_ij', meaning: 'Reynolds stress tensor (-ρ u\'_i u\'_j) iliyotatuliwa kwa turbulence model', unit: 'Pa' },
      { symbol: 'f_i', meaning: 'Body force vector (mfano: Propeller Actuator Disk representation ya Hough & Ordway)', unit: 'N/m³' },
    ],
    keyMustRemember: [
      'PMM (Planar Motion Mechanism): Majaribio ya towing tank ambapo model inatikiswa kwa Pure Sway na Pure Yaw ili kupata hydrodynamic derivatives:',
      'Side force Y = Y_v · v + Y_r · r + Y_δ · δ + Y_vvv · v³.',
      'Yaw moment N = N_v · v + N_r · r + N_δ · δ + N_vvr · v²·r.',
      'Esso Osaka Tanker 278,000 DWT ilithibitisha kuwa rudder ikiwa nyuma ya propeller race inapata lift force mara 2.5 zaidi ikilinganishwa na maji wazi!'
    ],
    mnemonicOrTrick: 'Kumbuka: "RANS inachukua viscosity na turbulence kwa usahihi; Potential flow haioni vortex za nyuma ya stern wala boundary layer separation!"',
    quickRuleOfThumb: 'Rudder nyuma ya propeller inayozunguka inapata msukumo wa slipstream: kasi ya maji juu ya rudder Vr ≈ Va × √(1 + CTh). Hii ndiyo maana hata meli ikisimama, ukipiga kick of ahead engine, usukani unafanya kazi mara moja!',
    examTrapWarning: 'Usiache kutaja athari ya "Propeller Race" kwenye rudder effectiveness wakati wa kujadili utendaji wa usukani wa meli.',
  },

  // ==========================================
  // MODULE 4: SHIP PROPULSION & PRIME MOVERS (NIT SRT 07104 & G7104)
  // ==========================================
  {
    id: 'prop-01',
    moduleId: 'nit-srt-07104-p1',
    moduleCode: 'NIT-SRT-07104',
    sourceDoc: 'Ship Propulsion Systems & Propellers (NIT)',
    pdfPath: '/assets/aistudio/SHIP_PROPULSION_1_251125_195156_80cd538b.pdf',
    category: 'propulsion',
    categoryLabel: 'Ship Propulsion',
    topic: 'Propeller Apparent Slip, Real Slip & Wake Fraction',
    formulaTitle: 'Propeller Slip & Taylor Wake Equations',
    formulaAst: stack(
      seq(
        sym('S', 'A'),
        op('='),
        frac(seq(sym('P'), op('×'), sym('N'), op('−'), sym('V')), seq(sym('P'), op('×'), sym('N'))),
        op(','),
        sym('S', 'R'),
        op('='),
        frac(seq(sym('P'), op('×'), sym('N'), op('−'), sym('V', 'A')), seq(sym('P'), op('×'), sym('N')))
      ),
      seq(
        sym('w'),
        op('='),
        frac(seq(sym('V'), op('−'), sym('V', 'A')), sym('V'))
      )
    ),
    plainFormula: 'S_A = (P×N − V) ÷ (P×N) | S_R = (P×N − V_A) ÷ (P×N) | w = (V − V_A) ÷ V',
    units: 'Ratio au Asilimia (%)',
    parameterBreakdown: [
      { symbol: 'P', meaning: 'Propeller Pitch (Umbali wa kinadharia ambao parafujo ingepiga kwa mzunguko 1)', unit: 'm' },
      { symbol: 'N', meaning: 'Engine Revolutions per minute/second', unit: 'RPM or rev/s' },
      { symbol: 'V', meaning: 'Kasi ya meli juu ya maji (Ship speed through water)', unit: 'm/s or knots' },
      { symbol: 'V_A', meaning: 'Speed of Advance (Kasi halisi ya maji yanayoingia kwenye propeller disc)', unit: 'm/s or knots' },
      { symbol: 'w', meaning: 'Taylor Wake Fraction (≈ 0.20 hadi 0.35 kwa meli za single screw)', unit: 'dimensionless' },
    ],
    keyMustRemember: [
      'Apparent Slip inaweza kuwa HASI (Negative Apparent Slip) ikiwa meli inasukumwa na upepo mkali au mawimbi ya nyuma, au kwenye single-screw wake mkubwa!',
      'REAL SLIP DAIMA NI CHANYA (Real Slip is ALWAYS POSITIVE, kwa kawaida 25% hadi 35%) kwa sababu maji yanapaswa kusukumwa nyuma ili meli iende mbele.',
      'Uhusiano wa Slip: (1 − S_R) = (1 − S_A) ÷ (1 − w).'
    ],
    mnemonicOrTrick: 'Kanuni ya Mchana (Noon Report): "Theoretical Distance = Pitch × Total Revolutions; Engine Distance − Observed Distance = Slip".',
    quickRuleOfThumb: 'Slip ya kawaida ya safari ya baharini (Service Slip) inakuwa kati ya +4% hadi +10%. Slip ikipanda ghafla hadi +20% au +25%, inaashiria aidha: 1) Hull fouling (ugongwe wa algae/barnacles), 2) Bahari nzito ya mbele, au 3) Propeller iliyoharibika!',
    examTrapWarning: 'Swali maarufu: "Je, inawezekana Slip kuwa hasi?" JIBU: NDIO, Apparent Slip inaweza kuwa negative, lakini Real Slip haiwezi kamwe kuwa negative!',
    workedExample: 'Pitch = 5.2m, RPM = 100, Speed = 15 knots (7.72 m/s): P×N = 5.2 × (100 ÷ 60) = 8.67 m/s. Apparent Slip = (8.67 − 7.72) ÷ 8.67 = +10.96%.'
  },
  {
    id: 'prop-02',
    moduleId: 'hydrodynamics-notes-6dof',
    moduleCode: 'HYDRO-601-CATHODIC',
    sourceDoc: 'Ship Hydrodynamics, 6-DOF Motions & Propulsion Notes',
    pdfPath: '/assets/aistudio/HYDRODYNAMICS_NOTES_1_7c37eebc.pdf',
    category: 'propulsion',
    categoryLabel: 'Shipboard Corrosion Protection',
    topic: 'Cathodic Protection: Sacrificial Anodes (SACP) vs ICCP',
    formulaTitle: 'Anode Weight Sizing & Protective Potential',
    formulaAst: stack(
      seq(
        sym('W'),
        op('='),
        frac(seq(sym('I'), op('×'), sym('T'), op('×'), num('8760')), seq(sym('u'), op('×'), num('1000'))),
        txt(' [kg]')
      ),
      seq(
        txt('Protective Potential: '),
        num('−800 mV'),
        txt(' to '),
        num('−1050 mV'),
        txt(' (Ag/AgCl)')
      )
    ),
    plainFormula: 'W = (I × T × 8760) ÷ (u × 1000) [kg] | Potential: −800 mV to −1050 mV',
    units: 'Kilograms (kg) & Millivolts (mV)',
    parameterBreakdown: [
      { symbol: 'I', meaning: 'Current demand (Jumla ya umeme wa kulinda chuma)', unit: 'Amperes (A)' },
      { symbol: 'T', meaning: 'Design life ya drydocking cycle (kawaida miaka 2.5 au 5)', unit: 'years' },
      { symbol: 'u', meaning: 'Electrochemical capacity: Zinc = 780 Ah/kg, Aluminum = 2000-2600 Ah/kg', unit: 'Ah/kg' },
      { symbol: 'Potential', meaning: 'Negative potential ya chuma dhidi ya Ag/AgCl reference electrode', unit: 'mV' },
    ],
    keyMustRemember: [
      'GALVANIC SERIES: Zinc (Zn) na Aluminum (Al) ziko juu zaidi ya Chuma (Steel/Iron) katika galvanic series, kwa hiyo zinajitoa kafara (corrode) na kuokoa hull!',
      'Shaft Grounding Device (Slip Ring & Silver Graphite Brushes): Inazuia cheche na pitting kwenye stern tube bearings na propeller blades.',
      'ICCP (Impressed Current Cathodic Protection): Inatumia umeme wa DC kutoka switchboard kupitia titanium anodes na kudhibitiwa na reference electrodes (−850mV).'
    ],
    mnemonicOrTrick: 'Kumbuka: "ZINC INAKUFA ILI CHUMA KIIISHI!" (Zinc Sacrifices, Steel Survives). Rangi isipigwe kamwe juu ya anodes gatini!',
    quickRuleOfThumb: 'Kwenye drydock: Kama anodes hazijaisha hata 10% baada ya miaka 2.5, inamaanisha hazikuwa zikifanya kazi (poor electrical bonding)! Zikitumika zaidi ya 75%, lazima zibadilishwe zote.',
    examTrapWarning: 'Ukaguzi wa Class Survey: Ukipaka rangi juu ya uso wa sacrificial anodes, umewaua utendaji wake wote. Lazima zibaki bila rangi (No paint on anodes)!',
  },
  {
    id: 'prop-03',
    moduleId: 'nit-srt-g7104-prop',
    moduleCode: 'NIT-SRT-G7104',
    sourceDoc: 'Marine Propulsion Systems: Prime Movers & Propulsors (NIT G7104)',
    pdfPath: '/assets/aistudio/SHIP_PROPULSIONdocx_260120_114642_10003367.pdf',
    category: 'propulsion',
    categoryLabel: 'Prime Movers & Transmission',
    topic: 'Propulsion Train, Prime Movers (Brayton/Rankine/Diesel) & Propulsive Efficiency',
    formulaTitle: 'Quasi-Propulsive Coefficient & Open-Water Propeller Ratios',
    formulaAst: stack(
      seq(
        sym('η', 'D'),
        op('='),
        sym('η', 'H'),
        op('×'),
        sym('η', 'O'),
        op('×'),
        sym('η', 'R'),
        op('='),
        frac(sym('P', 'E'), sym('P', 'D'))
      ),
      seq(
        sym('J'),
        op('='),
        frac(sym('V', 'A'), seq(sym('n'), op('×'), sym('D'))),
        op(','),
        sym('η', 'O'),
        op('='),
        frac(sym('J'), seq(num('2'), sym('π'))),
        op('×'),
        frac(sym('K', 'T'), sym('K', 'Q'))
      )
    ),
    plainFormula: 'η_D = η_H × η_O × η_R = P_E ÷ P_D | J = V_A ÷ (n × D) | η_O = (J ÷ 2π) × (K_T ÷ K_Q)',
    units: 'Dimensionless Efficiency Ratio',
    parameterBreakdown: [
      { symbol: 'η_D', meaning: 'Quasi-Propulsive Coefficient (Uwiano wa Effective Power P_E kwa Delivered Power P_D)', unit: '0.55 - 0.75' },
      { symbol: 'η_H', meaning: 'Hull Efficiency = (1 − t) ÷ (1 − w) (Thrust deduction vs Wake)', unit: 'dimensionless' },
      { symbol: 'η_O', meaning: 'Open-Water Propeller Efficiency', unit: 'dimensionless' },
      { symbol: 'J', meaning: 'Advance Coefficient = V_A ÷ (n × D)', unit: 'dimensionless' },
    ],
    keyMustRemember: [
      'PRIME MOVERS 4 ZA MELI: 1) Diesel Engine (Compression Ignition - matumizi bora zaidi ya mafuta), 2) Gas Turbine (Brayton Cycle - uzito mdogo, kasi ya juu), 3) Steam Turbine (Rankine Cycle - meli za LNG/Nuclear), 4) Electric Motor (Azipod drives).',
      'TRANSMISSION TRAIN: Inahusisha Thrust Shaft (inayokabili thrust block), Intermediate Shaft, Tail/Propeller Shaft, na Reduction Gearbox.',
      'PROPULSORS: Screw Propeller (kawaida), Waterjet (meli za kasi ndogo ya maji/fast ferries), na 360° Azimuthing Pod Drive (kuondoa rudder kabisa).'
    ],
    mnemonicOrTrick: 'Mnyororo wa Nguvu (Power Chain): "Brake Power (PB) -> Shaft Power (PS) -> Delivered Power (PD) -> Thrust Power (PT) -> Effective Power (PE)".',
    quickRuleOfThumb: 'Brayton Cycle ni ya Gas Turbine (Compressor -> Combustor -> Turbine); Rankine Cycle ni ya Steam Turbine (Boiler -> Turbine -> Condenser -> Feed Pump)!',
    examTrapWarning: 'Thrust Block ndiyo inayopokea nguvu yote ya msukumo wa propeller na kuipeleka kwenye hull ya meli ili Main Engine crankshaft isivunjike au kusogezwa mbele.',
  },

  // ==========================================
  // MODULE 5: SHIP MANEUVERING & STEERING (CH. 6)
  // ==========================================
  {
    id: 'man-01',
    moduleId: 'maneuvering-notes',
    moduleCode: 'NAVAL-CH06-STEERING',
    sourceDoc: 'Introduction to Ship Maneuvering & Steering (Ch. 6)',
    pdfPath: '/assets/aistudio/Maneuverability_notes_f3c7061f.PDF',
    category: 'maneuvering',
    categoryLabel: 'Ship Maneuvering',
    topic: 'IMO Turning Circle Criteria (Res. MSC.137(76)) & Rudder Stall',
    formulaTitle: 'Mandatory Turning Circle Standards & Rudder Normal Force',
    formulaAst: stack(
      seq(
        txt('Advance'),
        op('≤'),
        num('4.5'),
        op('×'),
        sym('L', 'BP'),
        op(','),
        txt('Tactical Diameter'),
        op('≤'),
        num('5.0'),
        op('×'),
        sym('L', 'BP')
      ),
      seq(
        sym('F', 'N'),
        op('='),
        frac(num('1'), num('2')),
        op('×'),
        sym('ρ'),
        op('×'),
        sym('A', 'R'),
        op('×'),
        sym('V', 'R', '2'),
        op('×'),
        sym('C', 'L'),
        paren(sym('α'))
      )
    ),
    plainFormula: 'Advance ≤ 4.5 × LBP | Tactical Diameter ≤ 5.0 × LBP | F_N = (1 ÷ 2) × ρ × A_R × V_R² × C_L',
    units: 'Meters (m), KiloNewtons (kN) & Degrees (°)',
    parameterBreakdown: [
      { symbol: 'Advance', meaning: 'Umbali wa mbele ambao meli inasafiri tangu usukani unapoamriwa hadi mwelekeo ubadilike 90°', unit: 'm' },
      { symbol: 'Tactical Diameter', meaning: 'Upana wa juu kabisa wa mzunguko tangu usukani unapoamriwa hadi igeuke 180°', unit: 'm' },
      { symbol: 'L_BP', meaning: 'Length Between Perpendiculars ya meli', unit: 'm' },
      { symbol: 'F_N', meaning: 'Hydrodynamic Normal Lift Force ya usukani', unit: 'kN' },
      { symbol: 'α_stall', meaning: 'Stall Angle ya usukani (≈ 35° ambapo flow inatengana na lift inashuka)', unit: 'degrees' },
    ],
    keyMustRemember: [
      'STAGES ZA TURNING CIRCLE: 1) Entry Phase (meli inatelemka kidogo upande wa pili), 2) Transition Phase, 3) Steady Turning Phase (kasi inashuka kwa 30-50%).',
      'SOLAS Steering Gear Requirement: Usukani lazima uweze kutoka 35° upande mmoja hadi 30° upande mwingine ndani ya sekunde 28 tu wakati meli iko full speed!',
      'Kwa nini rudder angle ya meli za kawaida haina zaidi ya 35°? Kwa sababu zaidi ya 35°, usukani hupata HYDRODYNAMIC STALL, lift inapotea na drag inazidi tu!'
    ],
    mnemonicOrTrick: 'Kumbuka: "4.5 Advance, 5.0 Tactical, 28 Sekunde SOLAS, 35° Stall Angle!"',
    quickRuleOfThumb: 'Wakati wa mzunguko mkali (Full Turn), kasi ya meli inashuka yenyewe kwa karibu 35% hadi 50% kutokana na drift angle na upinzani mkubwa wa ubavu.',
    examTrapWarning: 'Swali la Orals: "Je, SOLAS inasema 35° hadi 35° ndani ya sekunde 28?" JIBU: HAPANA! Inasema 35° upande mmoja hadi 30° UPANDE MWINGINE (jumla ya digrii 65) ndani ya sekunde 28.',
  },

  // ==========================================
  // MODULE 6: SHIP DESIGN METHODOLOGY (NIT SRT 06107 P1, P2, P3 & 04104)
  // ==========================================
  {
    id: 'des-01',
    moduleId: 'nit-srt-06107',
    moduleCode: 'NIT-SRT-06107-P3',
    sourceDoc: 'Ship Design Methodology III: Steel Weight & Sizing (NIT)',
    pdfPath: '/assets/aistudio/Ship_Design_Methodology_3_31e235dc.pdf',
    category: 'design',
    categoryLabel: 'Ship Design Methodology',
    topic: 'Cubic Number (CN) & Method of Differences kwa Uzito wa Chuma',
    formulaTitle: 'Method of Differences (85% L, 55% B, 30% D) & Buxton Formula',
    formulaAst: stack(
      seq(
        sym('W', 's'),
        op('='),
        sym('W', 'so'),
        op('×'),
        paren(
          seq(
            num('1'),
            op('+'),
            num('0.85'),
            frac(sym('ΔL'), sym('L', 'o')),
            op('+'),
            num('0.55'),
            frac(sym('ΔB'), sym('B', 'o')),
            op('+'),
            num('0.30'),
            frac(sym('ΔD'), sym('D', 'o'))
          ),
          'square'
        )
      ),
      seq(
        sym('CN', undefined, undefined, false),
        op('='),
        frac(seq(sym('L', 'BP'), op('×'), sym('B'), op('×'), sym('D')), num('100')),
        op(','),
        sym('W', 's'),
        op('='),
        num('0.0487'),
        op('×'),
        sym('CN', undefined, '1.077', false)
      )
    ),
    plainFormula: 'Ws = Wso × [1 + 0.85(ΔL ÷ Lo) + 0.55(ΔB ÷ Bo) + 0.30(ΔD ÷ Do)] | CN = (L × B × D) ÷ 100',
    units: 'Tonnes (t)',
    parameterBreakdown: [
      { symbol: 'W_s', meaning: 'Uzito mpya wa chuma cha meli (Steel Weight)', unit: 'tonnes' },
      { symbol: 'W_so', meaning: 'Uzito wa chuma cha meli mama (Parent ship steel weight)', unit: 'tonnes' },
      { symbol: 'CN', meaning: 'Cubic Number = (L_BP × B × D) ÷ 100', unit: 'm³ / 100' },
      { symbol: '0.85, 0.55, 0.30', meaning: 'Empirical weight sensitivity coefficients kwa Urefu, Upana, na Kimo', unit: 'ratios' },
    ],
    keyMustRemember: [
      'UREFU (L) NDIO UNAONGEZA UZITO ZAIDI: Ongezeko la urefu lina uzito wa 85% (0.85) kwa sababu bending moment ya longitudinal inakua kwa kiwango cha L²!',
      'UPANA (B) unaongeza uzito kwa 55% (0.55); KIMO (D) kwa 30% (0.30).',
      'EVANS DESIGN SPIRAL: Usanifu wa meli unafanyika kwa mzunguko unaojirudia: Mission Requirements -> Hull Dimensions -> Hydrostatics -> Powering -> Lightship Weight -> Stability -> Cost Economics.'
    ],
    mnemonicOrTrick: 'Kumbuka uwiano wa dhahabu wa chuma: "85 − 55 − 30" (L ndio Mfalme 85%, B 55%, D 30%).',
    quickRuleOfThumb: 'Kama unataka kuongeza uwezo wa kubeba bila kuongeza uzito wa chuma kupita kiasi, ongeza Kimo (D) au Upana (B) badala ya Urefu (L)!',
    examTrapWarning: 'Cubic Number inagawanywa kwa 100 daima! Usisahau kugawa kwa 100: CN = (L × B × D) ÷ 100.',
  },
  {
    id: 'des-02',
    moduleId: 'nit-srt-04104-p1-illus',
    moduleCode: 'NIT-SRT-04104-LINES',
    sourceDoc: 'Ship Dimensions, Nomenclature & Lines Plan (NIT Illustrated Ed.)',
    pdfPath: '/assets/aistudio/Ship_Knowledge_and_Equipments_01_31dad8ed.pdf',
    category: 'design',
    categoryLabel: 'Naval Architecture Geometry',
    topic: 'Form Coefficients (CW, CB, CM, CP) & TPC (Tonnes Per Centimeter)',
    formulaTitle: 'Hull Form Ratios & Hydrostatic TPC Equation',
    formulaAst: stack(
      seq(
        sym('C', 'B'),
        op('='),
        frac(sym('∇'), seq(sym('L'), op('×'), sym('B'), op('×'), sym('d'))),
        op(','),
        sym('C', 'W'),
        op('='),
        frac(sym('WPA', undefined, undefined, false), seq(sym('L'), op('×'), sym('B')))
      ),
      seq(
        sym('C', 'P'),
        op('='),
        frac(sym('∇'), seq(sym('L'), op('×'), sym('A', 'm'))),
        op('='),
        frac(sym('C', 'B'), sym('C', 'M')),
        op(','),
        sym('TPC', undefined, undefined, false),
        op('='),
        sym('WPA', undefined, undefined, false),
        op('×'),
        frac(num('1'), num('100')),
        op('×'),
        sym('δ')
      )
    ),
    plainFormula: 'Cb = ∇ ÷ (L×B×d) | Cw = WPA ÷ (L×B) | Cp = Cb ÷ Cm | TPC = WPA × (1 ÷ 100) × δ',
    units: 'Dimensionless & Tonnes/cm',
    parameterBreakdown: [
      { symbol: 'C_B', meaning: 'Block Coefficient (Fullness ya meli ikilinganishwa na boksi)', unit: '0.55 - 0.85' },
      { symbol: 'C_M', meaning: 'Midship Section Area Coefficient = A_m ÷ (B × d)', unit: '0.95 - 0.99' },
      { symbol: 'C_P', meaning: 'Prismatic Coefficient = C_B ÷ C_M', unit: '0.58 - 0.85' },
      { symbol: 'TPC', meaning: 'Uzito wa kuongeza draft kwa 1 cm (δ = 1.025 t/m³ baharini)', unit: 't/cm' },
    ],
    keyMustRemember: [
      'TERMINOLOGY MUHIMU (NIT SRT 04104): Camber (mwinuko wa deck katikati maji yatiririke), Sheer (mwinuko wa deck kwenda pua/mkia), Deadrise / Rise of Floor (mwinuko wa chini ya sakafu kutoka keel), Flare (kupanuka kwa ubavu kwenda juu mbele), Tumblehome (ubavu kuingia ndani juu).',
      'LINES PLAN ina ndege 3 za makadirio: 1) Sheer Plan (Profile View), 2) Half-Breadth Plan (Waterplanes), 3) Body Plan (Cross-sections).',
      'Kwenye Body Plan, Forebody (sehemu ya mbele) daima inachorwa UPANDE WA KULIA, na Afterbody UPANDE WA KUSHOTO.'
    ],
    mnemonicOrTrick: 'Kumbuka: "C_P = C_B juu ya C_M" (Prismatic ni Block iliyogawanywa kwa Midship)!',
    quickRuleOfThumb: 'Kupima TPC kwa haraka: WPA ≈ L × B × C_W, kisha zidisha kwa 0.01025 baharini.',
    examTrapWarning: 'Kwenye Body Plan, Forebody (mbele) ipo KULIA wa centerline, na Afterbody (nyuma) ipo KUSHOTO!',
  },
  {
    id: 'des-03',
    moduleId: 'nit-srt-06107-p1',
    moduleCode: 'NIT-SRT-06107-P1',
    sourceDoc: 'Ship Design Methodology I: Phases, Canals & Deadweight Ratio (NIT)',
    pdfPath: '/assets/aistudio/Ship_Design_Methodology_1N_4d5d64d5.pdf',
    category: 'design',
    categoryLabel: 'Preliminary Design & Route Limits',
    topic: 'Deadweight Coefficient (CD) & Canal Dimensional Limits',
    formulaTitle: 'Deadweight-to-Displacement Ratio & Total Mass Equilibrium',
    formulaAst: stack(
      seq(
        sym('C', 'D'),
        op('='),
        frac(sym('dwt', undefined, undefined, false), sym('W')),
        op('='),
        frac(sym('dwt', undefined, undefined, false), seq(sym('lwt', undefined, undefined, false), op('+'), sym('dwt', undefined, undefined, false)))
      ),
      seq(
        txt('Panama Max: '),
        sym('L'),
        op('≤'),
        num('289.56 m'),
        op(','),
        sym('B'),
        op('≤'),
        num('32.26 m'),
        op(','),
        sym('T'),
        op('≤'),
        num('12.04 m')
      )
    ),
    plainFormula: 'C_D = dwt ÷ W = dwt ÷ (lwt + dwt) | Panama Max: L ≤ 289.56m, B ≤ 32.26m, T ≤ 12.04m',
    units: 'Ratio (0.20 – 0.86) & Meters (m)',
    parameterBreakdown: [
      { symbol: 'C_D', meaning: 'Deadweight Coefficient (Ufanisi wa kubeba mzigo dhidi ya uzito wa meli)', unit: 'dimensionless' },
      { symbol: 'dwt', meaning: 'Deadweight (Mzigo + Mafuta + Maji + Crew + Stores)', unit: 'tonnes' },
      { symbol: 'lwt', meaning: 'Lightship Weight (Chuma + Outfit + Mashine bila mzigo)', unit: 'tonnes' },
      { symbol: 'W', meaning: 'Total Displacement = lwt + dwt', unit: 'tonnes' },
    ],
    keyMustRemember: [
      'VIWANGO VYA C_D KWA AINA ZA MELI: Oil Tankers = 0.80–0.86, Ore Carriers = 0.82, General Cargo = 0.70, LNG/LPG = 0.62, Container = 0.60, Passenger = 0.35–0.40, Ro-Ro = 0.30, Cross-channel = 0.20.',
      'ST. LAWRENCE SEAWAY LIMITS: L ≤ 225.5 m, B ≤ 23.8 m, T ≤ 8.0 m, Air Draft ≤ 35.5 m.',
      'PANAMA CANAL LIMITS (Panamax): L ≤ 289.56 m, B ≤ 32.26 m, T ≤ 12.04 m (TFW), Air Draft ≤ 57.91 m.',
      'HATUA 4 ZA DESIGN: 1) Concept Design, 2) Preliminary Design, 3) Contract Design, 4) Detail Design (J.H. Evans Spiral 1959).'
    ],
    mnemonicOrTrick: 'Kumbuka: "Tanker ni Mfalme wa Mzigo (C_D ≈ 0.85), Ro-Ro na Abiria zina chuma na cabins nyingi (C_D ≈ 0.30–0.38)".',
    quickRuleOfThumb: 'Ukiambiwa ubuni Tanker ya 85,000 DWT, chukua C_D = 0.85 -> Displacement W = 85,000 ÷ 0.85 = 100,000 tonnes -> Lightship = 15,000 tonnes!',
    examTrapWarning: 'Usiwahi kuchanganya TFW (Tropical Fresh Water - 12.04 m Panama) na Salt Water! Kwenye maji baridi ya ziwa Gatun, meli inazama zaidi.',
  },
  {
    id: 'des-04',
    moduleId: 'nit-srt-06107-p2',
    moduleCode: 'NIT-SRT-06107-P2-CUBE',
    sourceDoc: 'Ship Design Methodology II: Principal Length Estimation (NIT)',
    pdfPath: '/assets/aistudio/Ship_Design_Methodology_2_ecaf61a5.pdf',
    category: 'design',
    categoryLabel: 'Ship Sizing & Geosim Scaling',
    topic: 'Cube Root Format & Geosim (Geometric Similarity) Law',
    formulaTitle: 'Preliminary Length by Cube Root & Geosim Cubic Scaling',
    formulaAst: stack(
      seq(
        sym('L'),
        op('='),
        paren(
          frac(
            seq(
              sym('dwt', undefined, undefined, false),
              op('×'),
              paren(frac(sym('L'), sym('B')), 'round', '2'),
              op('×'),
              paren(frac(sym('B'), sym('H')))
            ),
            seq(sym('ρ'), op('×'), sym('C', 'B'), op('×'), sym('C', 'D'))
          ),
          'round',
          frac(num('1'), num('3'))
        )
      ),
      seq(
        paren(frac(sym('L', '2'), sym('L', '1')), 'round', '3'),
        op('='),
        frac(sym('W', '2'), sym('W', '1')),
        op(','),
        frac(sym('L', '2'), sym('L', '1')),
        op('='),
        frac(sym('B', '2'), sym('B', '1')),
        op('='),
        frac(sym('H', '2'), sym('H', '1')),
        op('='),
        sym('K')
      )
    ),
    plainFormula: 'L = [ dwt × (L÷B)² × (B÷H) ÷ (ρ × CB × CD) ]^(1÷3) | (L2 ÷ L1)³ = W2 ÷ W1',
    units: 'Meters (m)',
    parameterBreakdown: [
      { symbol: 'L / B', meaning: 'Length-to-Breadth ratio (slenderness, kawaida 5.5 hadi 7.5)', unit: 'ratio' },
      { symbol: 'B / H', meaning: 'Breadth-to-Draft ratio (utulivu, kawaida 2.2 hadi 3.0)', unit: 'ratio' },
      { symbol: 'K', meaning: 'Geosim Linear Scale Factor kati ya meli mama (1) na meli mpya (2)', unit: 'dimensionless' },
      { symbol: 'ρ', meaning: 'Water density (1.025 tonnes/m³)', unit: 't/m³' },
    ],
    keyMustRemember: [
      'GEOSIM PROCEDURE: Kama meli mpya (2) ina umbo sawa kijiometri na meli mama (1), uwiano wa ujazo/uzito ni kipeo cha tatu cha uwiano wa urefu: (L2 ÷ L1)³ = W2 ÷ W1!',
      'Kwa mfano: Kuongeza urefu wa meli mara 2 (K = 2) kunaongeza Displacement mara 2³ = 8!',
      'CUBE ROOT FORMAT inaunganisha dwt moja kwa moja na uwiano wa usanifu (L ÷ B), (B ÷ H), C_B na C_D ili kupata urefu wa kuanzia (L) kwenye spiral ya awali.'
    ],
    mnemonicOrTrick: 'Kumbuka "Geosim ni Cube Law": Urefu ni K¹, Eneo la chuma ni K², Uzito/Ujazo ni K³!',
    quickRuleOfThumb: 'Baada ya kupata L kwa Cube Root Format, pata B = L ÷ (L/B) na T = B ÷ (B/T), kisha hakikisha kama zinafika Panama au bandari husika.',
    examTrapWarning: 'Hakikisha kwenye Cube Root Format unatumia (L ÷ B)² na siyo (L ÷ B) pekee — kwa sababu ∇ = L × B × H = L³ ÷ [(L/B)² × (B/H)]!',
  },
  {
    id: 'des-05',
    moduleId: 'nit-srt-06107-p2',
    moduleCode: 'NIT-SRT-06107-P2-EMPIRICAL',
    sourceDoc: 'Ship Design Methodology II: Principal Length Estimation (NIT)',
    pdfPath: '/assets/aistudio/Ship_Design_Methodology_2_ecaf61a5.pdf',
    category: 'design',
    categoryLabel: 'Empirical Length Equations',
    topic: 'Schneekluth, Ayre, Posdunine & Völker Length Formulas',
    formulaTitle: 'Classic Naval Architecture Length Estimation Relations',
    formulaAst: stack(
      seq(
        sym('L', 'PP'),
        op('='),
        sym('Δ', undefined, '0.3'),
        op('·'),
        sym('V', undefined, '0.3'),
        op('·'),
        num('3.2'),
        op('·'),
        frac(
          seq(sym('C', 'B'), op('+'), num('0.5')),
          seq(frac(num('0.145'), sym('F', 'n')), op('+'), num('0.5'))
        ),
        txt(' (Schneekluth)')
      ),
      seq(
        frac(sym('L'), sym('∇', undefined, frac(num('1'), num('3')))),
        op('='),
        num('3.33'),
        op('+'),
        num('1.67'),
        frac(sym('V'), sqrt(sym('L'))),
        txt(' (Ayre)')
      ),
      seq(
        sym('L'),
        op('='),
        sym('C'),
        paren(frac(sym('V'), seq(sym('V'), op('+'), num('2'))), 'round', '2'),
        sym('∇', undefined, frac(num('1'), num('3'))),
        txt(' (Posdunine, C=7.25)')
      ),
      seq(
        frac(sym('L'), sym('∇', undefined, frac(num('1'), num('3')))),
        op('='),
        num('3.5'),
        op('+'),
        num('4.5'),
        frac(sym('V'), sqrt(seq(sym('g'), sym('∇', undefined, frac(num('1'), num('3')))))),
        txt(' (Völker)')
      )
    ),
    plainFormula: 'Schneekluth: Lpp = Δ^0.3 · V^0.3 · 3.2 · (CB+0.5) ÷ ((0.145÷Fn)+0.5) | Ayre: L÷∇^(1/3) = 3.33 + 1.67(V÷√L) | Posdunine: L = C·(V÷(V+2))²·∇^(1/3) | Völker: L÷∇^(1/3) = 3.5 + 4.5(V÷√(g∇^(1/3)))',
    units: 'Meters (m)',
    parameterBreakdown: [
      { symbol: 'Δ & ∇', meaning: 'Displacement Weight (tonnes) na Volumetric Displacement (m³)', unit: 't / m³' },
      { symbol: 'F_n', meaning: 'Froude Number (Schneekluth valid kwa Δ ≥ 1000 t na 0.16 ≤ Fn ≤ 0.32)', unit: 'dimensionless' },
      { symbol: 'C (Posdunine)', meaning: 'Wageningen coefficient: C = 7.25 kwa V = 15.5–18.5 knots', unit: 'constant' },
      { symbol: 'V (Völker)', meaning: 'Kasi ya meli katika m/s (kwa reefers toa 0.5; kwa coasters/trawlers toa 1.5)', unit: 'm/s' },
    ],
    keyMustRemember: [
      'SCHNEEKLUTH FORMULA: Inatumika kwa meli zenye Δ ≥ 1000 tonnes na Froude Number 0.16 ≤ Fn ≤ 0.32.',
      'POSDUNINE (WAGENINGEN): Kwa meli za kawaida zenye kasi 15.5–18.5 knots, tumia C = 7.25.',
      'VÖLKER (1974): Inatumia V kwa m/s! Kwa refrigerated ships punguza 0.5 kutoka matokeo ya L÷∇^(1/3); kwa coasters & trawlers punguza 1.5!'
    ],
    mnemonicOrTrick: 'Tofautisha V: "Schneekluth, Ayre na Posdunine wanapenda KNOTS; Völker anataka M/S ndani ya Froude volumetric ratio!"',
    quickRuleOfThumb: 'Katika mtihani wa Design Methodology, ikitokea unatumia Schneekluth formula, hakikisha unakokotoa sehemu ya chini (0.145 ÷ Fn + 0.5) kwanza kabla ya kugawanya (CB + 0.5)!',
    examTrapWarning: 'Kosa kubwa kwenye Völker (1974): Kuingiza kasi V kwa knots badala ya m/s (1 knot = 0.5144 m/s)!',
  },

  // ==========================================
  // MODULE 7: SHIP SAFETY, FIRE FIGHTING & CLASS (NIT SRT 04104 P3 & P4)
  // ==========================================
  {
    id: 'saf-01',
    moduleId: 'nit-srt-04104-p4',
    moduleCode: 'NIT-SRT-04104-FIRE',
    sourceDoc: 'Basic Fire Prevention and Fire Fighting (NIT)',
    pdfPath: '/assets/aistudio/Ship_Knowledge_and_Equipments_04_260224_164924_60beab40.pdf',
    category: 'safety',
    categoryLabel: 'Shipboard Safety & SOLAS',
    topic: 'Fixed CO2 Total Flooding Requirements & Quick Closing Valves',
    formulaTitle: 'SOLAS Fixed CO2 Volume & Discharge Time Standards',
    formulaAst: stack(
      seq(
        sym('V', txt('CO2, ER'), undefined, false),
        op('='),
        num('40%'),
        txt(' × Gross Engine Room Volume')
      ),
      seq(
        sym('V', txt('CO2, Cargo'), undefined, false),
        op('='),
        num('30%'),
        txt(' × Cargo Space, Discharge'),
        op('≥'),
        num('85%'),
        txt(' in '),
        num('2 min')
      )
    ),
    plainFormula: 'Machinery Space: 40% Gross Volume | Cargo Hold: 30% Volume | Discharge: ≥ 85% within 2 minutes',
    units: 'Percentage (%) & Minutes',
    parameterBreakdown: [
      { symbol: 'Machinery Space', meaning: 'Inahitaji gesi ya CO2 inayotosha kufunika 40% ya gross volume ya chumba cha injini', unit: '%' },
      { symbol: 'Discharge Rate', meaning: '85% ya gesi lazima iingie ndani ya chumba ndani ya dakika 2', unit: 'min' },
      { symbol: 'Pre-Alarm', meaning: 'King\'ora cha kabla ya gesi kutoka lazima kilie kwa sekunde 20-30 kuruhusu watu wote kutoka', unit: 'seconds' },
    ],
    keyMustRemember: [
      'CO2 TOTAL FLOODING SEQUENCE: 1) Roll call & verify wote wametoka, 2) Zima feni za uingizaji hewa (Fire dampers closed), 3) Vuta Quick Closing Valves (QCV) za mafuta, 4) Fungua pilot cabinet: microswitch inalia pre-discharge alarm, 5) Fungua master valve na release cylinder valves.',
      'CO2 inafanya kazi kwa KUNYIMA OXYGEN (Smothering) - inashusha oxygen kutoka 21% hadi chini ya 14% ambapo moto hauwezi kuwaka.',
      'Emergency Fire Pump: Lazima iwe nje ya chumba cha injini, iwe na injini yake huru ya diesel na suction huru ya bahari!'
    ],
    mnemonicOrTrick: 'Kanuni ya Dharura ya Engine Room: "EVACUATE -> ISOLATE (Fuel & Air) -> ALARM -> RELEASE!"',
    quickRuleOfThumb: 'Uzito wa silinda za CO2 lazima ukaguliwe mara moja kwa mwaka kwa kutumia ultrasonic liquid level indicator. Silinda ikipoteza zaidi ya 10% ya uzito wake, lazima ijazwe upya!',
    examTrapWarning: 'Swali la Orals: "Je, unaweza kurusha CO2 bila kufunga fire dampers na remote fuel trips?" JIBU: HAPANA! Bila kufunga dampers, hewa itapuliza CO2 nje na moto utazidi kuwaka.',
  },
  {
    id: 'saf-02',
    moduleId: 'nit-srt-04104-p3',
    moduleCode: 'NIT-SRT-04104-CLASS',
    sourceDoc: 'Classification Societies and Marine Surveys (NIT)',
    pdfPath: '/assets/aistudio/Ship_Knowledge_and_Equipments_03_260224_165009_30d0f0bc.pdf',
    category: 'safety',
    categoryLabel: 'Class Surveys & Regulations',
    topic: 'IACS Survey Cycles (Annual, Intermediate, Special & Bottom)',
    formulaTitle: 'IACS 5-Year Harmonized Survey Cycle (HSSC)',
    formulaAst: stack(
      seq(
        txt('Annual: '),
        num('1 yr ± 3 mo'),
        op('·'),
        txt('Intermediate: '),
        num('2.5 yrs'),
        op('·'),
        txt('Special Renewal: '),
        num('5 yrs')
      ),
      seq(
        txt('Bottom Survey Frequency'),
        op('='),
        frac(num('2 Inspections'), num('5 Years')),
        txt(' (Max interval '),
        num('36 mo'),
        txt(')')
      )
    ),
    plainFormula: 'Annual: 1 yr (±3 mo) | Intermediate: 2.5 yr | Special: 5 yr | Bottom: 2 ÷ 5 yrs (max 36 mo)',
    units: 'Years & Months',
    parameterBreakdown: [
      { symbol: 'Annual Survey', meaning: 'Inafanyika kila mwaka ndani ya dirisha la miezi ±3 kuanzia anniversary date', unit: '±3 months' },
      { symbol: 'Intermediate', meaning: 'Inafanyika kati ya mwaka wa 2 na wa 3 badala ya moja ya annual surveys', unit: '2.5 years' },
      { symbol: 'Special Survey', meaning: 'Major overhaul na upimaji wa unene wa chuma (Thickness Gauging) kila baada ya miaka 5', unit: '5 years' },
      { symbol: 'Bottom Survey', meaning: 'Ukaguzi wa chini ya meli (gatini au in-water survey) angalau mara mbili kila miaka 5 (max miezi 36)', unit: '2 ÷ 5 yrs' },
    ],
    keyMustRemember: [
      'TOFAUTI YA CLASS NA STATUTORY: Classification inahusika na uimara wa muundo wa chuma na mitambo (Hull & Machinery); Statutory inahusika na mikataba ya kiserikali ya IMO (SOLAS, MARPOL, STCW, Load Line) kwa niaba ya Flag State (TASAC, Panama, Liberia).',
      'Condition of Class (au Recommendation): Agizo la surveyor kwamba dosari iliyoonekana lazima irekebishwe ndani ya muda uliowekwa kabla meli haijanyimwa cheti.',
      'IACS Members: DNV, Lloyd\'s Register (LR), ABS, Bureau Veritas (BV), ClassNK, RINA, n.k.'
    ],
    mnemonicOrTrick: 'Kumbuka: "1 − 2.5 − 5": Annual (1), Intermediate (2.5), Special (5). Bottom survey haitakiwi kupitisha miezi 36 kati ya ukaguzi mmoja na mwingine!',
    quickRuleOfThumb: 'Thickness Gauging: Chuma cha hull kikipoteza zaidi ya 20% hadi 25% ya unene wake wa asili (original plate thickness), lazima kikatwe na kubadilishwa kwa sahani mpya ya chuma!',
    examTrapWarning: 'Examiners huuliza: "Je, In-Water Survey (IWS) inaruhusiwa badala ya drydock?" JIBU: Ndio, kwa meli zilizo chini ya umri wa miaka 15 zenye class notation maalum ya IWS na kamera za majini, lakini lazima idhibitiwe.',
  }
];
