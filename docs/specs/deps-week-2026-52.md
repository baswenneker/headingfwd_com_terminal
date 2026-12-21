# Wekelijkse dependency-updates, week 2026-52

## Problem Statement
Directe dependencies lopen patch- en minorversies achter. Kleine, regelmatige updates houden latere beveiligingsfixes klein.

| Pakket | Nu | Doel |
|---|---|---|
| @ai-sdk/openai | 4.0.134 | 4.0.142 |
| @ai-sdk/react | 4.0.201 | 4.0.212 |
| @playwright/test | 1.66.0 | 1.66.1 |
| @tanstack/react-query | 5.108.7 | 5.108.9 |
| @trpc/client | 11.36.15 | 11.37.2 |
| @trpc/server | 11.36.15 | 11.37.2 |
| @trpc/tanstack-react-query | 11.36.15 | 11.37.2 |
| @types/react | 19.3.3 | 19.3.4 |
| ai | 7.1.5 | 7.1.16 |
| eslint-config-next | 16.5.1 | 16.5.3 |
| image-size | 2.3.0 | 2.4.0 |
| marked | 18.4.1 | 18.4.2 |
| next | 16.5.1 | 16.5.3 |
| resend | 6.44.0 | 6.50.0 |
| typescript-eslint | 8.75.0 | 8.76.0 |

## Solution
Bovenstaande pakketten bijwerken naar de doelversie (houd de bestaande notatie van de versie in package.json aan, geen majors), lockfile bijwerken en alles laten slagen wat de repo aan checks en tests heeft.

## User Stories
- Als beheerder wil ik dat de site op de nieuwste patch- en minorversies draait, zonder zichtbare wijziging voor bezoekers.

## Implementation Decisions
- Alleen de genoemde directe dependencies; geen majors, geen nieuwe pakketten.
- Breekt een update iets, los het op in de code. Lukt dat niet, laat dat ene pakket op de huidige versie en noem het in de PR.
- langsmith (0.14 naar 0.16) valt hier buiten: dat is een aparte major-update in een eigen ticket.

## Testing Decisions
- `pnpm install --frozen-lockfile` en `pnpm run check` slagen.
- De bestaande tests van de repo (unit en e2e, waar de factory ze kan draaien) slagen.
- osv-scanner op `pnpm-lock.yaml` meldt geen nieuwe kwetsbaarheden ten opzichte van main.

## Out of Scope
- Majors: typescript 7 (geblokkeerd) en langsmith 0.16 (eigen ticket).
- Build met productie-env, deploy, migraties draaien, `db:clone`, `sync:media`.

## Further Notes
Gemaakt door de Security-agent (CVE-wacht) op 21 december 2026. Niet deployen zonder Bas.
