---
name: Clinical Transparency & Civic Care
colors:
  surface: '#f8f9ff'
  surface-dim: '#d0dbed'
  surface-bright: '#f8f9ff'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#eff4ff'
  surface-container: '#e6eeff'
  surface-container-high: '#dee9fc'
  surface-container-highest: '#d9e3f6'
  on-surface: '#121c2a'
  on-surface-variant: '#3f4947'
  inverse-surface: '#27313f'
  inverse-on-surface: '#eaf1ff'
  outline: '#6f7977'
  outline-variant: '#bec9c6'
  surface-tint: '#0f6a60'
  primary: '#005149'
  on-primary: '#ffffff'
  primary-container: '#116b61'
  on-primary-container: '#9be8dc'
  inverse-primary: '#87d5c8'
  secondary: '#006d30'
  on-secondary: '#ffffff'
  secondary-container: '#92f5a4'
  on-secondary-container: '#007233'
  tertiary: '#783400'
  on-tertiary: '#ffffff'
  tertiary-container: '#9d4600'
  on-tertiary-container: '#ffd1b9'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#a3f1e4'
  primary-fixed-dim: '#87d5c8'
  on-primary-fixed: '#00201c'
  on-primary-fixed-variant: '#005048'
  secondary-fixed: '#95f8a7'
  secondary-fixed-dim: '#79db8d'
  on-secondary-fixed: '#00210a'
  on-secondary-fixed-variant: '#005323'
  tertiary-fixed: '#ffdbca'
  tertiary-fixed-dim: '#ffb68e'
  on-tertiary-fixed: '#331200'
  on-tertiary-fixed-variant: '#763300'
  background: '#f8f9ff'
  on-background: '#121c2a'
  surface-variant: '#d9e3f6'
typography:
  display-lg:
    fontFamily: Manrope
    fontSize: 40px
    fontWeight: '700'
    lineHeight: 48px
    letterSpacing: -0.02em
  display-lg-mobile:
    fontFamily: Manrope
    fontSize: 30px
    fontWeight: '700'
    lineHeight: 38px
    letterSpacing: -0.015em
  headline-lg:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '700'
    lineHeight: 36px
    letterSpacing: -0.01em
  headline-lg-mobile:
    fontFamily: Manrope
    fontSize: 22px
    fontWeight: '700'
    lineHeight: 28px
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Manrope
    fontSize: 20px
    fontWeight: '600'
    lineHeight: 26px
    letterSpacing: -0.005em
  headline-sm:
    fontFamily: Manrope
    fontSize: 16px
    fontWeight: '600'
    lineHeight: 22px
  body-lg:
    fontFamily: Inter
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-md:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '400'
    lineHeight: 20px
  body-sm:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '400'
    lineHeight: 16px
  label-lg:
    fontFamily: Inter
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
  label-md:
    fontFamily: Inter
    fontSize: 12px
    fontWeight: '600'
    lineHeight: 16px
    letterSpacing: 0.01em
  label-sm:
    fontFamily: Inter
    fontSize: 11px
    fontWeight: '500'
    lineHeight: 14px
    letterSpacing: 0.02em
  price-hero:
    fontFamily: Manrope
    fontSize: 28px
    fontWeight: '800'
    lineHeight: 32px
    letterSpacing: -0.02em
  price-table:
    fontFamily: Manrope
    fontSize: 18px
    fontWeight: '700'
    lineHeight: 22px
rounded:
  sm: 0.125rem
  DEFAULT: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  xl: 0.75rem
  full: 9999px
spacing:
  gutter: 1rem
  gutter-desktop: 1.5rem
  margin: 1rem
  margin-tablet: 1.5rem
  margin-desktop: 2.5rem
  space-xs: 0.25rem
  space-sm: 0.5rem
  space-md: 1rem
  space-lg: 1.5rem
  space-xl: 2rem
---

## Brand & Style

This design system is engineered for utility-first digital health in India, where clarity, reliability, and low latency determine whether a user successfully secures essential medication. The visual character reflects civic trust, clinical precision, and compassionate restraint. It discards decorative tech gimmicks—such as saturated neon accents, complex frosted glass sheets, and floating organic blobs—in favor of functional, legible, and reassuring micro-interactions.

The experience must evoke the feeling of a trusted neighborhood pharmacist backed by an uncompromising registry of verified pricing data. Interfaces must feel approachable across varied digital literacy levels, diverse screen tiers, and direct sunlight readability contexts, prioritizing structured data, explicit typography, high-contrast states, and immediate answers.

## Colors

The palette is rooted in medical stability and functional clarity, tuned strictly to meet WCAG AA and AAA accessibility thresholds across digital devices.

### Functional Palette Architecture
- **Primary (`#116B61`):** The primary interaction anchor. Used for primary calls to action, active navigation tabs, critical search buttons, and brand reinforcement.
  - `primary-dark` (`#0D4E47`): Hover, active tap states, and high-emphasis focus badges.
  - `primary-light` (`#E8F3F1`): Tinted background fills for selection states, chips, pill badges, and active filters.
- **Secondary / Verified Accent (`#15803D`):** Reserved strictly for operational trust signals: verified pharmacy inventory timestamps, certified distributor badges, confirmed store hours, and stock availability confirmations.
  - `secondary-light` (`#DCFCE7`): Badge containers for verified store markers.
- **Warning & Advisory (`#B45309`):** Dedicated to prescription requirements (Schedule H / H1 drug advisories), price variation notes, and operational warnings (e.g., "Store closes in 15 mins").
  - `warning-light` (`#FEF3C7`): Background surface for statutory alerts and warnings.
- **Neutral Hierarchy:**
  - `canvas-background` (`#FAFAF7`): Warm off-white reducing ocular fatigue in prolonged reading and outdoor glare.
  - `surface-card` (`#FFFFFF`): Pure white elevated baseline for structured cards, sheets, and popovers.
  - `border-subtle` (`#E5E7EB`): Structural containment defining clean data cells and card boundaries.
  - `border-strong` (`#D1D5DB`): Form input outlines and interactive dividers.
  - `text-primary` (`#1F2937`): High-density primary content and numeric price values.
  - `text-secondary` (`#4B5563`): Supporting data, generic composition names, and distributor labels.
  - `text-muted` (`#6B7280`): Timestamps, distance metrics, and inactive states.

## Typography

The typographic hierarchy pairs **Manrope** for headers and numerical valuations with **Inter** for dense transactional UI, medicine details, and scientific generic names.

- **Manrope:** Provides structural modernism, rounded geometry, and open apertures for quick identification of pharmacy titles, brand names, and rupee amounts.
- **Inter:** Ensures maximum legibility across complex medical nomenclature (e.g., *Amoxicillin and Potassium Clavulanate*), unit metrics, distance indicators, and address descriptions.
- **Numeric Clarity & Indian Rupee (₹):** The rupee symbol must match the font weight and x-height of the paired price figure. Pricing tags use tabular figures where vertical alignment is required in multi-pharmacy comparison tables.
- **Generic Salts & Brand Differentiators:** Salt formulations are always styled in `body-sm` with `text-secondary`, nested directly underneath the commercial brand name (`headline-sm`) to support clear generic substitution discovery.

## Layout & Spacing

Layouts follow a clean, structured container system with an 8pt base grid for spacing and component framing.

### Breakpoints & Container Model
- **Mobile (< 640px):** 4-column layout, `margin` of `1rem`, `gutter` of `1rem`. Touch-optimized targets with a minimum height of 48px for input containers, comparison row toggles, and pharmacy call actions.
- **Tablet (640px - 1024px):** 8-column layout, `margin-tablet` of `1.5rem`, `gutter` of `1rem`. Split-screen capability allowing synchronous medicine formulation selection alongside regional stock lists.
- **Desktop (> 1024px):** 12-column layout, max-width bounded container at 1200px, `margin-desktop` of `2.5rem`, `gutter-desktop` of `1.5rem`. Side-by-side comparison tables with sticky geographic location and prescription upload panes.

### Rhythm & Scannability
- Compact vertical stacking within pharmacy discovery cards (`space-xs` to `space-sm`) maintains high information density without clutter.
- Distinct card surfaces are decoupled using `space-md` on mobile and `space-lg` on desktop to maintain boundary clarity across high-volume search results.

## Elevation & Depth

Visual hierarchy uses crisp boundary borders combined with subtle, physical contact shadows to establish depth. Deep ambient lighting is favored over exaggerated multi-layer blurs, keeping interfaces crisp and performant across low-end mobile devices.

- **Level 0 (Flat Ground):** Background `#FAFAF7`. Flat, static layout elements, table headers, and structural backgrounds.
- **Level 1 (Card Baseline):** Background `#FFFFFF`, border `1px solid #E5E7EB`, shadow `0 1px 2px 0 rgba(17, 24, 39, 0.05)`. Applied to medicine listing tiles, pharmacy detail cards, and static search results.
- **Level 2 (Interactive Floating / Hover):** Background `#FFFFFF`, border `1px solid #D1D5DB`, shadow `0 4px 6px -1px rgba(17, 24, 39, 0.08), 0 2px 4px -2px rgba(17, 24, 39, 0.04)`. Applied to active drop-downs, location auto-complete drawers, and active hover states on pharmacy cards.
- **Level 3 (Modal & Pinned Actions):** Background `#FFFFFF`, border `1px solid #E5E7EB`, shadow `0 10px 15px -3px rgba(17, 24, 39, 0.1), 0 4px 6px -4px rgba(17, 24, 39, 0.05)`. Applied to bottom action drawers on mobile, location switcher sheets, and prescription advisory modals.

## Shapes

The design system employs a soft, clinical radius (`0.25rem` / `4px` baseline) to reflect utility, data rigor, and institutional trustworthiness without appearing harsh or brutalist.

- **Form Controls & Inputs:** `rounded` (4px) to retain sharp architectural presence.
- **Cards & Data Modules:** `rounded-lg` (8px) for comfortable containment while preserving dense information density.
- **Status Tags & Verified Badges:** `rounded-lg` (8px) or complete pill configurations (`rounded-full`) to immediately distinguish system indicators from selectable interactive cards.
- **Focus Indicators:** Explicit 2px offset border ring using `#116B61` with 2px transparent white buffer, ensuring strict visibility across all user interactions.

## Components

### Buttons
- **Primary Button:** Background `#116B61`, text `#FFFFFF`, border `1px solid #0D4E47`, height 44px (48px on mobile). Hover: `#0D4E47`. Focus: 2px ring offset.
- **Secondary Button (Outline):** Background `#FFFFFF`, text `#116B61`, border `1px solid #116B61`. Hover: `#E8F3F1`.
- **Tertiary / Utility Action:** Background transparent, text `#4B5563`, border none. Hover: text `#1F2937` with subtle `#E5E7EB` under-tint.
- **Call Pharmacy Action:** Background `#15803D`, text `#FFFFFF`, 44px height, integrated direct phone icon for one-tap calling.

### Form Inputs & Location Selectors
- **Primary Search Bar:** Surface `#FFFFFF`, border `1.5px solid #D1D5DB`, padding `0.75rem 1rem`, text `#1F2937`, placeholder `#6B7280`. Contains left-aligned search icon and right-aligned pincode/neighborhood pill selector (`#E8F3F1` background, `#116B61` text).
- **Location Selector Module:** Displays active locality (e.g., *"Indiranagar, Bengaluru - 560038"*), triggering a quick-switch sheet containing GPS lookup and manual pincode entry.

### Chips & Medicine Taxonomy Tags
- **Generic Alternative Chip:** Background `#E8F3F1`, border `1px solid #A7D7D0`, text `#0D4E47`, font `label-md`. Used for tagging active chemical compositions (e.g., *"Paracetamol 650mg"*).
- **Filter Chip (Interactive):** Surface `#FFFFFF`, border `1px solid #E5E7EB`, text `#4B5563`. When selected: Surface `#116B61`, border `#0D4E47`, text `#FFFFFF`.

### Price Comparison Cards
- Surface `#FFFFFF`, border `1px solid #E5E7EB`, border-radius 8px, padding `1rem`.
- Layout:
  - Header: Pharmacy name (`headline-sm`), distance metric (e.g., *"0.8 km away"* in `#6B7280`), and inventory freshness badge (`#DCFCE7` surface with `#15803D` text: *"In stock • Verified 2h ago"*).
  - Center: Price breakdown comparing Maximum Retail Price (MRP in crossed-out `#6B7280`) versus pharmacy selling price (`price-hero` in `#1F2937`). Includes calculated savings tag in `#15803D`.
  - Footer: Prescription advisory badge if applicable (Schedule H warning on `#FEF3C7` background with `#B45309` text) and side-by-side action buttons (*"Call Store"* and *"Directions"*).

### Checkboxes & Radios
- Size 18px x 18px. Border `1.5px solid #D1D5DB`, radius 4px (checkboxes) and 50% (radios).
- Active state: `#116B61` fill with white glyph check or dot. High contrast, immediate state shift without slow transitions.

### Advisory Banners
- Solid 1px stroke with light tint fill. 
- Warning banner for regulatory medicine: Border `#FCD34D`, background `#FEF3C7`, text `#B45309`, with explicit indicator: *"Prescription Required (Schedule H Drug) — Present a valid doctor's prescription at pickup."*