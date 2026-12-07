# Wekelijkse dependency-updates, week 2026-50

## Problem Statement
Directe dependencies lopen patch- en minor-versies achter. Kleine, regelmatige updates houden latere beveiligingsfixes klein.

| Pakket | Nu | Doel |
|---|---|---|
| @ai-sdk/openai | 4.0.127 | ^4.0.130 |
| @ai-sdk/react | 4.0.192 | ^4.0.196 |
| @tanstack/react-query | 5.108.4 | ^5.108.6 |
| @trpc/client | 11.35.2 | ^11.36.6 |
| @trpc/react-query | 11.35.2 | ^11.36.6 |
| @trpc/server | 11.35.2 | ^11.36.6 |
| ai | 7.0.187 | ^7.1.1 |
| langsmith | 0.14.2 | ^0.14.5 |
| next | 16.4.6 | 16.5.0 |
| resend | 6.41.0 | ^6.42.0 |
| eslint-config-next | 16.4.6 | ^16.5.0 |
| prettier | 3.10.1 | ^3.10.2 |

## Solution
Bovenstaande pakketten bijwerken binnen hun bestaande range (`pnpm update`, geen majors), lockfile bijwerken en alles laten slagen wat de repo aan checks en tests heeft.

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
- Build met productie-env, deploy, migraties, `db:clone`, `sync:media`.

## Further Notes
Gemaakt door de Security-agent (CVE-wacht) op 7 december 2026. Vervangt PR #24. Niet deployen zonder Bas.
