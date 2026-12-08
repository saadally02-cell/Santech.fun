# SAN25 MARINE ENGINEERING & NAVAL ARCHITECTURE CHEAT SHEET
## Kanuni za Kukariri & Vitu Muhimu vya Kukumbuka (17 Official Course Modules)
**Muanzilishi / Founder:** Saad Ally Nassor (saadally02@gmail.com)  
**Affiliation:** National Institute of Transport (NIT) & STCW Class 1, 2, 4 Examination Standards  
**Domain:** santech.fun  

---

### 1. SHIP STABILITY & TRIM (Dr. C.B. Barrass 6th Ed & NIT Exercises)

#### 1.1 Transverse Metacentric Height (GM) & Metacentric Radius (BM)
```
GM = KM - KG = (KB + BM) - KG

        I_T       L × B³
BM  =  ─────  =  ────────
         ∇        12 × ∇
```
- **Vitu Muhimu:**
  - `GM > 0`: Stable equilibrium (Meli inarudi wima yenyewe).
  - `GM = 0`: Neutral equilibrium.
  - `GM < 0`: Unstable equilibrium (Inalalia Angle of Loll).
  - Kiwango cha Chini cha IMO (Intact Stability Code 2008): `GM >= 0.15 m` (Mizigo), `0.20 m` (Abiria).
- **Mnemonic:** "K-B-M-G" (Kutoka Keel: B ipo chini, M ipo juu, G lazima iwe chini ya M).

#### 1.2 Wall-Sided Formula (Righting Lever GZ kwa Pembe Kubwa)
```
                [       1             ]
GZ = sin(θ) ×   [ GM + ─── · BM · tan²(θ) ]
                [       2             ]
```
- **Vitu Muhimu:** Inatumika kwa pembe hadi 15° au kabla ukingo wa deck haujazama majini.
- **Righting Moment:** `Moment = Displacement (Δ) × GZ` (tonne-meters).

#### 1.3 Angle of Loll (Meli Kulalia Ubavu kwa GM Hasi)
```
                _____________
               /  -2 × GM
tan(θ_loll) = √  ─────────
                    BM
```
- **Tahadhari ya Mtihani:** Tangi la ballast linajazwa **UPANDE WA CHINI KWANZA (Low Side First)** ili kuzuia meli kubingirika upande wa pili!

#### 1.4 Free Surface Effect (FSE Loss of GM)
```
          ∑(i_tank × ρ_liq)     l × b³ × ρ_liq
ΔKG_FSE = ─────────────────  =  ──────────────
             Δ × ρ_sea           12 × Δ × ρ_sea
```
- **Vitu Muhimu:** Athari inategemea upana wa tenki kwa kipeo cha tatu (`b³`). Kuweka centerline bulkhead katikati kunapunguza FSE kwa mara 4 (`n² = 2² = 4`). Tangi likiwa tupu au limejaa 100%, `FSE = 0.00 m`.

#### 1.5 Longitudinal Stability, MCTC & Draft Changes
```
         Δ × GM_L                      (L_BP - LCF)                     LCF
MCTC =  ──────────        δTa = Trim × ────────────        δTf = Trim × ────
         100 × L_BP                        L_BP                         L_BP
```

#### 1.6 Barrass Shallow Water Squat
```
                C_B × V²                          C_B × V²
Squat (Open) = ──────────  [m]    Squat (Canal) = ──────────  [m]
                  100                                50
```
- **Kanuni ya Kuzama:** `C_B > 0.70` (Tankers, Bulkers) inazama kwa **Bow**; `C_B < 0.70` (Container, Ferries) inazama kwa **Stern**.

---

### 2. DRYDOCKING & SHIPBOARD MAINTENANCE (NIT SRT 04105)

#### 2.1 Upthrust P & Loss of GM Wakati wa Critical Period
```
     Trim (cm) × MCTC                  P × KM
P = ──────────────────  [t]   Loss GM = ──────  [m]
            l                            W
```
- **Declivity ya Sakafu ya Gati:** `1 : 150` hadi `1 : 200` (kuelekea mlangoni maji yatiririke).
- **Vitu vya Kukumbuka:**
  - Critical Period huanzia stern block inapoguswa hadi meli nzima inapokaa juu ya blocks (Taking blocks overall).
  - Kabla ya kuingia dock: Meli lazima iwe na Trim by Stern ndogo (0.3m–1.0m) na **Zero List**.
  - Undocking Checklist: Rudisha bottom plugs zote, kagua sacrificial zinc anodes (usizipake rangi!), na hakikisha sea chest valves ziko tayari.

---

### 3. SHIP HYDRODYNAMICS & DRAG (HYDRO-601 & SIMONSEN DTU RANS)

#### 3.1 ITTC 1957 Friction Line, Froude Number & Total Resistance
```
          0.075                  V                    V × L
C_F = ──────────────    F_n = ─────────       R_n = ─────────
      (log10(Rn)-2)²          √(g × L_BP)               ν

R_T = (1 + k) · R_F + R_W + R_APP + R_AA       P_E (kW) = R_T (kN) × V (m/s)
```

#### 3.2 6 Degrees of Freedom (6-DOF) & Natural Roll Period
```
          2 × C × B
T_r  ≈  ─────────────    (C ≈ 0.38 – 0.44)
             √GM
```
- **Translational (X, Y, Z):** Surge (Mbele/Nyuma), Sway (Kushoto/Kulia), Heave (Juu/Chini).
- **Rotational (Roll, Pitch, Yaw):** Roll (Ubavu kwa ubavu), Pitch (Pua na mkia), Yaw (Mwelekeo wa dira).
- **Parametric Rolling Risk:** Inatokea wakati wave encounter period `Te ≈ 0.5 × Tr` kwenye head au following seas.

#### 3.3 Viscous RANS Conservation Equation (Simonsen DTU)
```
∂(ρ u_i)     ∂(ρ u_i u_j)       ∂p       ∂τ_ij
────────  +  ────────────  =  - ────  +  ─────  +  f_i
   ∂t            ∂x_j           ∂x_i      ∂x_j
```
- **Rudder-Propeller Race:** Usukani nyuma ya propeller inayozunguka unapata lift force mara 2.5 zaidi kutokana na slipstream acceleration.

---

### 4. SHIP PROPULSION, PRIME MOVERS & CORROSION (NIT SRT 07104 & G7104)

#### 4.1 Propeller Slip & Taylor Wake Fraction
```
      P × N - V            P × N - V_A          V - V_A
S_A = ─────────      S_R = ───────────      w = ───────
        P × N                 P × N                V
```
- **Real Slip:** DAIMA NI POSITIVE (25%–35%). **Apparent Slip:** Inaweza kuwa negative upepo ukiwa nyuma.

#### 4.2 Prime Movers & Quasi-Propulsive Efficiency (NIT SRT G7104)
```
                         P_E                 V_A             J     K_T
η_D = η_H × η_O × η_R = ─────           J = ─────    η_O = ──── × ─────
                         P_D                n × D           2π     K_Q
```
- **Prime Movers 4:** Diesel Engine (Compression Ignition), Gas Turbine (Brayton Cycle), Steam Turbine (Rankine Cycle), Electric Motor (Azimuth Pod).

#### 4.3 Cathodic Protection (SACP & ICCP)
```
     I × T × 8760
W = ──────────────  [kg]      (Zinc u = 780 Ah/kg, Aluminum u = 2000–2600 Ah/kg)
      u × 1000
```
- **Protective Potential:** `-800 mV` hadi `-1050 mV` dhidi ya Ag/AgCl reference electrode.

---

### 5. SHIP MANEUVERING & STEERING (Ch. 6)
```
Advance ≤ 4.5 × L_BP       Tactical Diameter ≤ 5.0 × L_BP

      1
F_N = ─ · ρ · A_R · V_R² · C_L(α)       (Rudder Stall α ≈ 35°)
      2
```
- **SOLAS Steering Gear Test:** Kutoka `35°` upande mmoja hadi `30°` upande mwingine ndani ya sekunde `<= 28 s`.

---

### 6. SHIP DESIGN METHODOLOGY & HULL GEOMETRY (NIT SRT 06107 P1, P2, P3 & SRT 04104)

#### 6.1 Deadweight Coefficient (CD) & Canal Limits (Part 1N)
```
        dwt            dwt
C_D = ───────  =  ─────────────     (Tankers: 0.80–0.86, Container: 0.60, Ro-Ro: 0.30)
         W          lwt + dwt
```
- **Panama Canal (Panamax):** `L <= 289.56 m`, `B <= 32.26 m`, `T <= 12.04 m` (TFW), Air Draft `<= 57.91 m`.
- **St. Lawrence Seaway:** `L <= 225.5 m`, `B <= 23.8 m`, `T <= 8.0 m`, Air Draft `<= 35.5 m`.

#### 6.2 Cube Root Length Format & Geosim Law (Part 2)
```
    [                            2          ] 1/3
    [  dwt × ( L ÷ B stacked ) × ( B ÷ H )  ]
L = [ ───────────────────────────────────── ]
    [            ρ × C_B × C_D              ]

( L_2 )³     W_2         L_2     B_2     H_2
(─────)  =  ─────        ───  =  ───  =  ───  =  K
( L_1 )      W_1         L_1     B_1     H_1
```

#### 6.3 Schneekluth, Ayre, Posdunine & Völker Length Formulas (Part 2)
```
                               C_B + 0.5
Schneekluth:  L_PP = Δ^0.3 · V^0.3 · 3.2 · ─────────────    (Δ ≥ 1000t, 0.16 ≤ Fn ≤ 0.32)
                                            0.145
                                            ───── + 0.5
                                             F_n

                L                   V
Ayre:         ───── = 3.33 + 1.67 · ───
              ∇^1/3                 √L

                        (   V   )²
Posdunine:    L = C ·   ( ───── )  · ∇^1/3     (Wageningen C = 7.25 kwa 15.5–18.5 knots)
                        ( V + 2 )

                L                    V
Völker(1974): ───── = 3.5 + 4.5 · ──────────   (V katika m/s; -0.5 reefers, -1.5 coasters)
              ∇^1/3               √(g·∇^1/3)
```

#### 6.4 Steel Weight (Method of Differences & Cubic Number — Part 3)
```
            [           ΔL           ΔB           ΔD  ]
W_s = W_so ·[ 1 + 0.85·──── + 0.55·──── + 0.30·──── ]
            [           L_o          B_o          D_o ]

       L_BP × B × D
CN =  ──────────────        W_s = 0.0487 · CN^1.077 (Buxton)
           100
```

#### 6.5 Form Coefficients, TPC & Hull Terminology (NIT SRT 04104 Illustrated)
```
        ∇                 WPA               C_B                  1
C_B = ─────────    C_W = ───────    C_P = ───────    TPC = WPA × ─── × δ
      L × B × d           L × B             C_M                 100
```
- **Body Plan Rule:** Forebody (mbele) huchorwa **UPANDE WA KULIA**; Afterbody (nyuma) **UPANDE WA KUSHOTO**.
- **Nomenclature:** Camber (mwinuko wa deck), Sheer (mwinuko kuelekea pua/mkia), Deadrise (mwinuko wa chini ya hull), Flare (ubavu kufunguka juu mbele), Tumblehome (ubavu kuingia ndani).

---

### 7. SHIPBOARD SAFETY & IACS SURVEYS (NIT SRT 04104 P3 & P4)
- **Fixed CO2 Flooding:** `40%` Gross Volume (Engine Room), `30%` (Cargo Holds), `>= 85%` discharge ndani ya **dakika 2**, Pre-alarm **sekunde 20–30**.
- **IACS 5-Year HSSC Cycle:** Annual (`1 yr ± 3 mo`), Intermediate (`2.5 yrs`), Special Renewal (`5 yrs` + Thickness Gauging), Bottom Survey (`2 inspections` katika miaka 5, max miezi 36).

---
*SAN25 Marine Engineering Hub · Hifadhidata ya Kitaaluma na Maandalizi ya Mitihani ya Leseni za MEO Class 1, 2, na 4.*
