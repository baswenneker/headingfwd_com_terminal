# Wekelijkse dependency-updates, week 2026-51

## Problem Statement
Directe dependencies lopen patch- en minorversies achter. Kleine, regelmatige updates houden latere beveiligingsfixes klein.

| Pakket | Nu | Doel |
|---|---|---|
| @ai-sdk/openai | 4.0.130 | 4.0.134 |
| @ai-sdk/react | 4.0.196 | 4.0.201 |
| @marsidev/react-turnstile | 1.6.4 | 1.7.0 |
| @playwright/test | 1.65.2 | 1.66.0 |
| @tanstack/react-query | 5.108.6 | 5.108.7 |
| @trpc/client | 11.36.7 | 11.36.15 |
| @trpc/server | 11.36.7 | 11.36.15 |
| @trpc/tanstack-react-query | 11.36.7 | 11.36.15 |
| @types/node | 26.6.11 | 26.6.12 |
| ai | 7.1.1 | 7.1.5 |
| eslint | 10.16.0 | 10.17.0 |
| langsmith | 0.14.5 | 0.14.6 |
| marked | 18.4.0 | 18.4.1 |
| postcss | 8.5.34 | 8.5.35 |
| prettier | 3.10.2 | 3.10.3 |
| resend | 6.42.0 | 6.44.0 |
| typescript-eslint | 8.74.0 | 8.75.0 |

## Solution
Bovenstaande pakketten bijwerken naar de doelversie (houd de bestaande notatie van de versie in package.json aan, geen majors), lockfile bijwerken en alles laten slagen wat de repo aan checks en tests heeft.

## User Stories
- Als beheerder wil ik dat de site op de nieuwste patch- en minorversies draait, zonder zichtbare wijziging voor bezoekers.

## Implementation Decisions
- Alleen de genoemde directe dependencies; geen majors, geen nieuwe pakketten.
- Breekt een update iets, los het op in de code. Lukt dat niet, laat dat ene pakket op de huidige versie en noem het in de PR.

## Testing Decisions
- `pnpm install --frozen-lockfile` en `pnpm run check` slagen.
- De bestaande tests van de repo (unit en e2e, waar de factory ze kan draaien) slagen.
- osv-scanner op `pnpm-lock.yaml` meldt geen nieuwe kwetsbaarheden ten opzichte van main.

## Out of Scope
- Majors (staan geblokkeerd, zie security-state van de Security-agent).
- Build met productie-env, deploy, migraties draaien, `db:clone`, `sync:media`.

## Further Notes
Gemaakt door de Security-agent (CVE-wacht) op 14 december 2026. Niet deployen zonder Bas.
