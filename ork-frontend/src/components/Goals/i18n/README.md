# Goals i18n

`goals.en.json` — 361 translation keys used by the Goals module (English).

Extracted from `src/config/locales/en/translation.json` on 2026-03-20.

---

## Registering the namespace

### ork-frontend (current)
Goals currently uses the default `translation` namespace via the host app's i18next
instance. No registration change needed for Phase 2. The JSON here is the source
of truth for Phase 3.

### one-guru (Phase 3)
Add the namespace to `src/i18n/index.ts` (or wherever one-guru configures i18next):

```ts
import goalsEn from 'src/features/okr/goals/i18n/goals.en.json';

i18n.addResourceBundle('en', 'goals', goalsEn, true, false);
```

Then update `Goals/index.tsx` to use the `goals` namespace:

```ts
const { t } = useTranslation('goals');
```

And update every child component that receives `t` as a prop — they already call
`t('key')` with no namespace prefix, so this change is transparent once the
parent passes the right `t` function.

---

## Key notes
- All keys are flat (no nesting) — matches the existing `translation.json` structure.
- PascalCase keys (`NoRecord`, `NextText`, `OkrLabel`, etc.) are intentional — they
  match the casing used in Goals TSX call sites.
- `button` and `auto` are NOT translation keys despite appearing in the grep output —
  they are Tailwind class names / aria fallbacks inside template literals.
