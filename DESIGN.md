# Design Brief — Sanskar International School ERP

## Visual Direction
Institutional Premium. Professional school management system combining trust, clarity, and efficiency. Data-dense dashboards with breathing room. Confidence without ornamentation. Role-based visual separation (Admin: blue sidebar authority, Teacher: accent badge, Student: clean read-only cards).

## Palette & Contrast
| Token | OKLCH | Purpose |
|-------|-------|---------|
| Primary | `0.45 0.15 265` | Institutional blue anchoring competence, primary actions, sidebar |
| Secondary | `0.75 0.08 210` | Slate accent for informational UI, secondary hierarchy |
| Neutral | `0.92 0 0` (muted) | Breathing room, alternating section backgrounds |
| Destructive | `0.55 0.22 25` | Red for fees/warnings, urgent status |
| Success | `0.65 0.2 140` | Green for attendance, payments collected |
| Accent | `0.52 0.18 150` | Highlights and active states across roles |
| Background | `0.98 0 0` | Off-white, minimal strain |

## Typography
- **Display**: Fraunces (serif, institutional gravitas for page titles, data headers)
- **Body**: PlusJakartaSans (tight, professional, high legibility at all sizes)
- **Mono**: JetBrainsMono (data alignment, code snippets, IDs)

## Structural Zones
| Zone | Treatment |
|------|-----------|
| Header | Primary blue sidebar + content header with title, user badge |
| Navigation | Persistent collapsible sidebar (desktop), hamburger drawer (mobile) |
| Content | Grid cards on muted/30 alternating sections; stat cards elevated with shadow |
| Data Tables | Dense grid with secondary text, no alternating rows (use borders) |
| Footer | Minimal bg-muted/40, border-top, text-muted-foreground |

## Component Patterns
- **Stat Cards**: bg-card elevated, p-6, border, shadow-xs; text-stat for numbers, text-label for titles
- **Input Fields**: bg-input, border-border, rounded-md, focus:ring-primary
- **Buttons**: Primary (bg-primary, text-primary-foreground), Secondary (bg-secondary/10), destructive (destructive palette)
- **Tables**: Dense layout, header bg-muted/50, no zebra striping, row borders
- **Modals**: Card-based, shadow-lg, border, centered on desktop/full-height mobile

## Spacing & Rhythm
4px unit system: 4, 8, 12, 16, 24, 32px. Density varies by context: admin dashboards tight (8px gaps), student portals spacious (16px gaps).

## Motion
Primary: `transition-smooth` (0.3s cubic-bezier) for all interactive elements. No bounce animations. Entrance: fade-in over 200ms.

## Responsive
Mobile-first: `sm:` (640px), `md:` (768px), `lg:` (1024px). Sidebar: drawer on mobile, persistent on lg+. Data grids: single column mobile → 2-4 columns desktop.

## Dark Mode
Intentional dark scheme (not inverted lightness): sidebar darkened to `0.35 0.12 265`, cards `0.16 0 0`, text `0.94 0 0`. Primary accent lightens to `0.65 0.14 265` for contrast.

## Accessibility
AA+ contrast verified on all text/background pairs. 16px minimum body font. Focus rings always visible (ring-primary). Icon labels paired with text.
