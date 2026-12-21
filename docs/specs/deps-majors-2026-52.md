# Major-updates dependencies, week 2026-52

## Problem Statement
Een directe dependency staat een major-versie achter. Hoe langer dat blijft, hoe groter de sprong en hoe lastiger een latere beveiligingsfix.

| Pakket | Nu | Doel | Opmerking |
|---|---|---|---|
| langsmith | 0.14.6 | 0.16.1 | 0.x: minor = breaking. Gebruikt in de chat-API (`langsmith/experimental/vercel`, `wrapAISDK`). |

## Solution
langsmith bijwerken naar ^0.16, lockfile bijwerken en de code aanpassen aan eventuele breaking changes (zie de release notes van 0.15 en 0.16), zodat de tracing van de chat-API blijft werken.

## User Stories
- Als beheerder wil ik dat de chat-API op een actuele langsmith-versie draait, zonder zichtbare wijziging voor bezoekers.

## Implementation Decisions
- Alleen langsmith; geen andere pakketten of nieuwe dependencies.
- Blijft de import `langsmith/experimental/vercel` niet bestaan of verandert de API van `wrapAISDK`, pas de aanroep aan naar het nieuwe equivalent.
- Lukt de update niet zonder gedragswijziging, laat langsmith op 0.14 en leg in de PR uit waarom.

## Testing Decisions
- `pnpm install --frozen-lockfile` en `pnpm run check` slagen.
- De bestaande tests van de repo (unit en e2e, waar de factory ze kan draaien) slagen.
- osv-scanner op `pnpm-lock.yaml` meldt geen nieuwe kwetsbaarheden ten opzichte van main.

## Out of Scope
- typescript 7: geblokkeerd, typescript-eslint 8.76 en eslint-config-next 16.5.3 eisen typescript <6.1.
- Build met productie-env, deploy, migraties draaien, `db:clone`, `sync:media`.

## Further Notes
Gemaakt door de Security-agent (CVE-wacht) op 21 december 2026. Niet deployen zonder Bas.
