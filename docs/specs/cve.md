# CVE in minimatch (via eslint)

## Problem Statement
osv-scanner vindt op 30 december 2026 één bekend lek in het transitieve pakket minimatch 11.0.10, op main en production. Een speciaal gemaakt glob-patroon kan de processor seconden blokkeren (DoS). minimatch komt hier binnen via eslint, @eslint/config-array en @typescript-eslint/typescript-estree: tooling, geen code die bezoekers raakt.

| Pakket | Nu | Doel | GHSA | CVE | Ernst |
|---|---|---|---|---|---|
| minimatch | 11.0.10 | >= 11.0.25 | [GHSA-p9q2-3w37-w9wr](https://osv.dev/GHSA-p9q2-3w37-w9wr) | CVE-2026-162207 | moderate |

## Solution
In package.json staat al een pnpm-override `minimatch` naar `>=11.0.1`. Hoog die op naar `^11.0.25` en werk de lockfile bij.

## User Stories
- Als eigenaar wil ik dat de repo geen dependency met bekende lekken bevat.

## Implementation Decisions
- De bestaande override geldt voor alle minimatch-versies in de repo; dat blijft zo. `^11` in plaats van `>=` voorkomt een ongemerkte sprong naar een volgende major.
- Alleen de override en de lockfile; geen andere pakketten bijwerken.

## Testing Decisions
- `pnpm install --frozen-lockfile` en `pnpm run check` slagen (de lint gebruikt minimatch).
- De bestaande tests van de repo slagen.
- osv-scanner op `pnpm-lock.yaml` meldt GHSA-p9q2-3w37-w9wr niet meer.

## Out of Scope
- Andere updates, majors of codewijzigingen.
- Build met productie-env, deploy, migraties draaien, `db:clone`, `sync:media`.

## Further Notes
Gemaakt door de Security-agent (CVE-wacht) op 30 december 2026. Niet deployen zonder Bas.
