# Chatbot is rules-only (no hosted language model)

**Date:** 2026-12-09 · **Status:** accepted

The chatbot used to send free text it could not match to a hosted language model
as a last resort. That fallback is removed. Free text is now matched only by the
local classifier in `src/lib/nlp/classifier.ts`; anything it cannot match gets
"No te he entendido" and the option chips.

Why: the app must run fully offline and without third-party keys, and every
answer the bot gives should be predictable and testable from the flow file.

Also in this change: fonts are bundled with `next/font/local` (SIL OFL files in
`src/app/fonts`) instead of being fetched at build time.
