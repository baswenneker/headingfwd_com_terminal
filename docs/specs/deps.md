# Wekelijkse dependency-updates week 2026-53 (patch/minor)

## Problem Statement
Directe dependencies lopen patch- en minorversies achter. Kleine, regelmatige updates houden latere beveiligingsfixes klein.

| Pakket | Nu | Doel |
|---|---|---|
| @ai-sdk/openai | 4.0.142 | 4.0.145 |
| @ai-sdk/react | 4.0.212 | 4.0.217 |
| @tanstack/react-query | 5.108.9 | 5.109.0 |
| ai | 7.1.16 | 7.1.21 |
| langsmith | 0.16.1 | 0.16.2 |
| marked | 18.4.2 | 18.4.4 |
| resend | 6.50.0 | 6.51.2 |
| typescript-eslint | 8.76.0 | 8.77.0 |

## Solution
Pakketten bijwerken naar de doelversie (houd de bestaande notatie van de versie in package.json aan), lockfile bijwerken en alles laten slagen wat de repo aan checks en tests heeft.

## User Stories
- Als beheerder wil ik dat de site op actuele versies draait, zonder zichtbare wijziging voor bezoekers.

## Implementation Decisions
- Alleen de genoemde directe dependencies; geen nieuwe pakketten.
- Breekt een update iets, los het op in de code. Lukt dat niet, laat dat ene pakket op de huidige versie en noem het in de PR.

## Testing Decisions
- `pnpm install --frozen-lockfile` en `pnpm run check` slagen.
- De bestaande tests van de repo (waar de factory ze kan draaien) slagen.
- osv-scanner op `pnpm-lock.yaml` meldt geen nieuwe kwetsbaarheden ten opzichte van main.

## Out of Scope
- typescript 7: geblokkeerd, typescript-eslint 8.77 en eslint-config-next 16.5.3 eisen typescript <6.1.
- Build met productie-env, deploy, migraties draaien, `db:clone`, `sync:media`.

## Further Notes
Gemaakt door de Security-agent (CVE-wacht) op 28 december 2026. Niet deployen zonder Bas.
