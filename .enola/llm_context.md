# Architecture Snapshot

## Repository Map

| Module | Language | Symbols | Exported |
|--------|----------|---------|----------|
| `.` | typescript | 2 | 2 |
| `scripts` | python | 24 | 4 |
| `src` | typescript | 36 | 11 |
| `src/components` | typescript | 29 | 16 |
| `src/data` | typescript | 34 | 34 |
| `src/pages/aboutus` | typescript | 6 | 1 |
| `src/pages/aboutus/components` | typescript | 2 | 1 |
| `src/pages/aboutus/components/AboutText` | typescript | 2 | 1 |
| `src/pages/aboutus/components/SocialLinks` | typescript | 1 | 1 |
| `src/pages/aboutus/components/useFanAnimation` | typescript | 1 | 1 |
| `src/pages/aboutus/components/useYoutubePlayer` | typescript | 3 | 1 |
| `src/pages/brochure` | typescript | 1 | 1 |
| `src/pages/comingSoon` | typescript | 1 | 1 |
| `src/pages/components` | typescript | 1 | 1 |
| `src/pages/components/backButton` | typescript | 2 | 1 |
| `src/pages/components/breadCrumb` | typescript | 2 | 1 |
| `src/pages/components/ham` | typescript | 2 | 1 |
| `src/pages/components/navbar` | typescript | 2 | 1 |
| `src/pages/components/page-transition` | typescript | 3 | 1 |
| `src/pages/contact` | typescript | 6 | 3 |
| `src/pages/contact/components/contactGallery` | typescript | 4 | 2 |
| `src/pages/events` | typescript | 3 | 1 |
| `src/pages/events/components` | typescript | 2 | 1 |
| `src/pages/events/components/DesktopEvents` | typescript | 2 | 1 |
| `src/pages/events/components/FlyingIcons` | typescript | 2 | 1 |
| `src/pages/events/components/ImagePreloader` | typescript | 2 | 1 |
| `src/pages/events/components/MobileEvents` | typescript | 2 | 1 |
| `src/pages/events/components/UseFetchEvents` | typescript | 1 | 1 |
| `src/pages/gallery` | typescript | 7 | 5 |
| `src/pages/landing` | typescript | 2 | 1 |
| `src/pages/landingRevamp` | typescript | 3 | 1 |
| `src/pages/landingRevamp/components` | typescript | 1 | 1 |
| `src/pages/mediaPartners` | typescript | 3 | 1 |
| `src/pages/registration` | typescript | 1 | 1 |
| `src/pages/sponsers` | typescript | 3 | 1 |
| `src/utils` | typescript | 20 | 10 |

## Extraction Quality

- Files parsed: **96** / 552 seen (1 file(s) + 2 directory tree(s) skipped by ignore globs)
- Parse errors: 0

## Architecture Pattern

_No specific architecture pattern detected._

## Entry Points

- **handler**: `src/utils.debouncedHandler` (src/utils/debounce.ts)
- **main**: `scripts.main` (scripts/verify_contact_dom.mjs)

## Dependency Rules

- `.` -> `src/data`
- `src/pages/components` -> `src/utils`
- `src/pages/events` -> `src/pages/events/components/UseFetchEvents`
- `src/pages` -> `src/pages/aboutus/components/useFanAnimation`
- `src/pages` -> `src/pages/aboutus/components/useYoutubePlayer`
- `src/pages` -> `src/utils`

## Critical Modules

| Module | Fan-In | Fan-Out | Criticality |
|--------|--------|---------|-------------|
| `src/utils` | 4 | 0 | low |
| `src/pages/components` | 0 | 2 | low |
| `.` | 0 | 1 | low |
| `src/data` | 1 | 0 | low |
| `src/pages/aboutus/components/useFanAnimation` | 1 | 0 | low |
| `src/pages/aboutus/components/useYoutubePlayer` | 1 | 0 | low |
| `src/pages/events` | 0 | 1 | low |
| `src/pages/events/components/UseFetchEvents` | 1 | 0 | low |

## Risk Zones

- **Cyclic dependency detected (3 modules)** (confidence: 100%): The following modules form a dependency cycle: src/pages/events/components -> src/pages/events/components/DesktopEvents -> src/pages/events/components/MobileEvents -> src/pages/events/components. This can cause initialization issues, make refactoring harder, and indicates tight coupling.

---

*Generated at 2026-11-23T05:03:44Z in 132.572167ms. 863 facts, 25 insights.*
