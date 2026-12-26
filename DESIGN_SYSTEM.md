# ECHELON Design System

**Site:** `https://www.echelontech.online/` · **Live Product:** `https://jinvexa.echelontech.online/`

---

## 1. Color Tokens

| Token | Light Mode | Dark Mode | Usage |
|---|---|---|---|
| **Primary Canvas** | `#FFFFFF` | `#08090C` | Page background, Hero, primary content bands |
| **Alternate Surface** | `#F5F5F7` | `#11131A` | Alternating bands, cards, preview containers |
| **Primary Ink** | `#17171A` | `#F4F5F8` | Headings, body copy, high-contrast buttons |
| **Muted Ink** | `#66666E` | `#A7AFBE` | Secondary descriptions, metadata, captions |
| **Hairline Border** | `#E5E5EA` | `rgba(255,255,255,0.09)` | `1px` dividers, card outlines, input rings |
| **Solid Action Accent (`--primary`)** | `#2D4EFF` (hover `#1E3CE0`) | `#708BFF` (`229 100% 72%` in `src/index.css`) | Primary CTAs, active tabs |
| **Dark-Mode Text Accent Override** | `#2D4EFF` | `#7C93FF` (`html.dark .text-[#2D4EFF]`) | Eyebrows, links, inline emphasis on dark surfaces |
| **Live Indicator** | `#059669` (text) / `#10B981` (dot) | `#10B981` | Active system / live product status only |

### WCAG Contrast Verification
| Foreground / Background | Approximate Contrast Ratio | AA Normal Text (4.5:1) | AA Large / UI (3:1) |
|---|---|---|---|
| `#FFFFFF` on `#2D4EFF` (Primary CTA) | **5.5 : 1** | **PASS** | **PASS** |
| `#7C93FF` on `#08090C` (Dark accent text) | **6.9 : 1** | **PASS** | **PASS** |
| `#7C93FF` on `#11131A` (Dark accent on card) | **6.4 : 1** | **PASS** | **PASS** |
| `#059669` on `#FFFFFF` (Light live label) | **4.6 : 1** *(use `#047857` for extra margin)* | **PASS** | **PASS** |
| `#10B981` on `#08090C` (Dark live label) | **8.2 : 1** | **PASS** | **PASS** |
| `#10B981` on `#FFFFFF` *(dot only — never body text)* | **2.5 : 1** | Dot/icon only | Use `#059669` for text |

---

## 2. Typography Scale

- **Display / Headings:** `Plus Jakarta Sans`, `Inter`, `-apple-system`, `sans-serif` · tight tracking (`-0.032em` to `-0.04em`).
- **Body / UI:** `Inter`, `-apple-system`, `sans-serif` · `15px–19px`, line-height `1.55–1.65`.
- **Technical / Data / Labels:** `JetBrains Mono` · always use `tabular-nums` for aligned metrics and tables.

| Element | Desktop | Mobile | Weight |
|---|---|---|---|
| Hero `H1` | `4.15rem` (`66px`) | `2.3rem` (`37px`) | `700` |
| Section `H2` | `2.5–3rem` (`40–48px`) | `2rem` (`32px`) | `700` |
| Card `H3` | `1.1–1.25rem` (`18–20px`) | `1.1rem` | `700` |
| Body | `15–16.5px` | `15px` | `400` |
| Eyebrow / Tag | `11–11.5px` uppercase | `11px` | `600` (mono) |

---

## 3. Spacing, Radii & Focus States

- **Max container width:** `max-w-7xl` (`1280px`) with `px-6` horizontal padding.
- **Section vertical rhythm:** `py-20 md:py-24` (dense utility bands `py-16`).
- **Radii:** Cards `22–26px`, inner tiles `12–16px`, buttons/pills `9999px`.
- **Focus rings:** Visible `focus-visible:ring-2 focus-visible:ring-primary/40 focus-visible:outline-none` on all interactive controls.
- **Reduced motion:** `<MotionConfig reducedMotion="user">` wraps the entire app.

---

## 4. Brand Voice Checklist

Every line of copy must pass all four checks:
1. **Clear:** Plain English a non-technical CFO or ops lead grasps in 3 seconds. No unexplained jargon in the hero.
2. **Genuine:** Zero fabricated client logos, fake testimonials, or unverified compliance badges. Label internal deployments honestly (*"Product Case Study · Internal Deployment"*).
3. **Concise:** Short sentences, outcome before architecture.
4. **Upfront:** State limits clearly (e.g., *"Security controls designed around SOC 2 principles; formal certification not yet completed."*). Keep human approvals explicit—never imply blind autopilot on financial ledgers.
