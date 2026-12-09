# OPR Co-Op AI Controller

Standalone web application for running AI opponent activations in **One Page Rules (Grimdark Future / Firefight)** Co-Op games.

## Features
- **ArmyForge text roster import** (`Nx` multipliers, `| Joined to:` heroes, `[N Units]` validation)
- **6 Tactical Roles** auto-detected from weapons & special rules (`Objective`, `Fire Support`, `Assault`, `Flanker`, `Heavy`, `Transport`)
- **Anti-Bottleneck AI Guidance** (Lane Discipline, crowding limits, Round 4+ Endgame mode, VP-aware posture)
- **Transport & Ambush Reserve** handling (auto-embark, zone sync, transport-first activation, Round 2 Ambush deployment)
- **36 Mission Cards (Total Domination)** + VP scoreboard + optional Challenge Bonuses & Round Doctrines
- **ArmyForge-style hover tooltips** for Core & Blessed Sisters v3.6.1 rules
- **Bilingual UI (Polski / English)**, zero login, zero database, runs offline or via GitHub Pages

## Development
```powershell
# Run unit tests (Node.js v26+)
node --test tests/parser.test.ts tests/engine.test.ts tests/missions.test.ts tests/tactics.test.ts tests/glossary.test.ts

# Rebuild standalone index.html
node scripts/build.ts
```
