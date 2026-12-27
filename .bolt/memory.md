# Project memory

## Product intent & audience

- Single-page landing (Vite + React) for a tutor teaching math and Russian language; tutor's name is «Алина».
- Audience: parents/students seeking an online tutor; conversion goal = booking via Telegram (`https://t.me/puklya8`, handle `@puklya8`), with MAX (`https://web.max.ru/411911203`) as a secondary booking/contact channel.
- Online-only format (Zoom/Telegram); site language: Russian — all visible UI copy must be in Russian (except intentional terms like «онлайн», which stays untranslated by explicit request).

## Brand personality & voice

- Premium, noble, personal; explicitly avoid generic/template "AI-slop" feel.
- Warm but authoritative tone; footer note: «Дополнительные правки и детали обсуждаем в личных сообщениях».
- Slide 3 also carries a similar note: «Подробности или дополнительные индивидуальные правки обговариваются отдельно в личном чате со мной».

## Visual design & UX direction

- Dark, luxurious palette ("Veronika" salon-style): deep burgundy accent (#6e1423 / #800020), dark gray secondary, creamy white text.
- Large full-color photo of the tutor — no grayscale filters.
- Structure: header (name, nav: Обо мне / Услуги / Цены / Запись, «Записаться» CTA, year badge — now «2027») → hero → About → pricing cards → online-format section → testimonials → final CTA → footer with contacts.
- Hero and final CTA each have two booking buttons: primary Telegram plus a separate, clearly labeled MAX button «Записаться в MAX» (same style, links to MAX chat).
- Clean typography, generous whitespace, smooth animations; fully responsive single-scroll composition.

## Decisions, constraints & rationale

- Styling via Tailwind classes, icons via `lucide-react`; no extra UI/icon packages per `.bolt/prompt` (path alias `@/` → `src/`).
- Pricing is user-fixed: разовое занятие 1500 ₽; абонемент 10 500 ₽/мес (8 занятий, 2 раза в неделю) — updated from 8000 ₽.
- User mandates minimal-change edits: never alter fonts, colors, or layout positions unless explicitly requested.
- All visible English words translated to Russian on request; «онлайн» kept as is.
- Build/type checks run after changes; last state compiled without errors.

## Open questions & assumptions

- Bio text, photo asset, and testimonials not user-specified — content uses stand-in/derived copy; confirm real photo and reviews.
- Assumed MAX buttons complement rather than replace Telegram CTAs everywhere.
- Assumed «2027» should update anywhere the year is displayed going forward.