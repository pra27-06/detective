# CASE CLOSED — The Obsidian Hourglass Chronicles

<div align="center">

```text
========================================================================
      ____    _    ____  _____   ____ _     ___  ____  _____ ____           
     / ___|  / \  / ___|| ____| / ___| |   / _ \/ ___|| ____|  _ \      
    | |     / _ \ \___ \|  _|  | |   | |  | | | \___ \|  _| | | | |     
    | |___ / ___ \ ___) | |___ | |___| |__| |_| |___) | |___| |_| |     
     \____/_/   \_\____/|_____| \____|_____\___/|____/|_____|____/      
========================================================================
   GUIDED 4-ACT DETECTIVE VISUAL NOVEL & C++17 OOP ARCHITECTURE
```

**Play Online (GitHub Pages):** **[https://pra27-06.github.io/detective/](https://pra27-06.github.io/detective/)**

![C++17](https://img.shields.io/badge/C%2B%2B-17-blue.svg?style=for-the-badge&logo=c%2B%2B)
![Web VN](https://img.shields.io/badge/Web%20VN-ES6%20%2B%20Canvas%20%2B%20WebAudio-gold.svg?style=for-the-badge)
![Tests](https://img.shields.io/badge/Automated%20Tests-30%20Passing-success.svg?style=for-the-badge)

</div>

---

## 1. Tri-Edition Parity Architecture

**CASE CLOSED** ships in three synchronized editions sharing canonical cases, suspects, evidence IDs (`E01`–`E09`), red-herring logic, and deductions:

1. **Web Visual Novel Edition (`index.html`, `web/style.css`, `web/game.js`)**
   - Guided 4-Act Narrative Engine (`ACT I` → `ACT IV`) with dynamic `#hud-objective-pill`, progressive room & tool unlocking, slide-over **Case File Drawer**, and single contextual `#btn-guided-next` CTA (plus optional `Free Exploration` toggle).
   - **13 painted 16:9 backgrounds** (`assets/backgrounds/`) + **29 transparent multi-expression character portraits** (`assets/characters/`).
   - Layered cross-examination (`< Prev | Statement X/Y | Next >`, `Press Statement`, `PRESENT PROOF!`), real-time **Cardiac Profiler (EKG)**, `AUTO` / `LOG` / `SKIP >>` dialogue controls, **Forensic Lab**, **Clue Board**, **Mind Palace**, **Timeline Reconstruction**, **Story Arc Progress Tracker**, procedural **WebAudio** BGM/SFX/Rain/Clock synthesis, and `v2` `localStorage` persistence.
2. **2D Win32 GDI+ Visual Novel Edition (`case_closed_gui.exe`)**
   - 1280×720 Win32 + GDI+ desktop edition (`src/VNEngine.cpp`, `src/VNRenderer.cpp`, `src/VNAssetManager.cpp`, `src/DialogueSystem.cpp`) with clickable crime-scene hotspots, emotional character portrait transitions, `[ACT I–IV]` objective banner, 2-step contradiction selection, and Clue Board.
3. **Classic C++17 Console Edition (`case_closed_console.exe`)**
   - Standard C++17 terminal investigator (`src/GameEngine.cpp`, `src/TerminalUI.cpp`) with `[ACT I–IV]` `RECOMMENDED NEXT ACTION` prompts, suspect questioning, forensic hints, and file save/load.

---

## 2. The 4-Episode Obsidian Hourglass Saga

Every episode stands alone while revealing one recurring crimson wax mark — **The Obsidian Hourglass Syndicate**:

| Episode | Title | Setting | Central Twist & Culprit |
|---|---|---|---|
| **Episode I** | *The Poisoned Glass of Sterling Manor* | Study, Parlour & Rainy Terrace | Lady Evelyn's brandy drops (`E03`/`E06`) are non-lethal Laudanum; **Dr. Arthur Bell (`S02`)** hid cyanide in Alistair's 11:30 PM tonic capsule (`E04`) to bury a `$400,000` Meridian Clinic audit (`E01`) — exposed by Forensic Assay (`E07`) & `'A.B.'` cap (`E02`). |
| **Episode II** | *The Last Train Mystery* | Midnight Express Carriage #4 | Nonstop rail poisoner **Julian Gray (`S01`)** exposed via his Torn Gold Eagle Cufflink (`E02`) & `£60,000` Obsidian Hourglass audit (`E03`). |
| **Episode III** | *The Locked Room Incident* | Clock Tower Study & Hall | **Cornelius Thorne (`S01`)** shot his uncle and rigged high-tensile wire to the 9:00 PM chime weight (`E01`, `E03`) with a forged ballpoint note (`E02`). |
| **Episode IV** | *The Midnight Museum Heist* | Vault, Substation & Lockers | **Marcus Cruz (`S02`)** cut vault fiber optics during a 4-minute blackout to pay a `£25,000` Obsidian Hourglass debt (`E05`) — exposed via impossible badge telemetry (`E03`). |

Solving the saga unlocks the **Obsidian Hourglass Conspiracy Finale** (`#epilogue-screen`).

---

## 3. C++17 OOP Principles & Design Patterns

| Concept / Pattern | Source Files | Implementation |
|---|---|---|
| **Abstraction & Inheritance** | `include/Character.h`, `src/Character.cpp`, `Suspect.cpp`, `Witness.cpp`, `Detective.cpp` | Abstract `Character` base class with pure virtual contracts inherited by `Detective`, `Suspect`, and `Witness`. |
| **Runtime Polymorphism & RAII** | `include/CaseFile.h`, `src/CaseFile.cpp` | `std::vector<std::shared_ptr<Character>>` dispatched dynamically; private culprit fields preserve encapsulation. |
| **Template Method** | `include/ForensicLab.h`, `src/ForensicLab.cpp` | Standardized assay pipeline across Chemical Reagent, Spectroscopy, and Metallurgical Toolmark analyzers. |
| **Composite + Observer** | `include/MindPalace.h`, `src/MindPalace.cpp` | `ObservationThought` leaves + `HypothesisThought` composites notify `MindPalaceObserver` on epiphany synthesis. |
| **Strategy** | `include/PsychologicalProfile.h`, `src/PsychologicalProfile.cpp` | `std::unique_ptr<PsychologicalProfile>` governs BPM spikes and composure collapse per suspect archetype. |
| **Operator Overloading** | `include/Evidence.h`, `src/Evidence.cpp` | `operator==`, `operator!=`, and `operator<<` for ID comparison and card serialization. |
| **Save Validation** | `include/SaveManager.h`, `src/SaveManager.cpp` | Bounds-checked file persistence resilient against malformed or corrupt save files. |

Documentation in `docs/`: [CLASS_DIAGRAM.md](docs/CLASS_DIAGRAM.md), [OOPS_EXPLANATION.md](docs/OOPS_EXPLANATION.md), [TESTING_CHECKLIST.md](docs/TESTING_CHECKLIST.md).

---

## 4. Build & Automated Verification

### Build C++17 Editions (MinGW g++)
```powershell
mingw32-make console   # Builds case_closed_console.exe
mingw32-make gui       # Builds case_closed_gui.exe (Win32 + GDI+)
```

### Run Automated C++ Unit Tests (15 Suites)
```powershell
g++ -std=c++17 -Wall -Wextra -Iinclude -O2 -o tests/verify_all.exe tests/verify_all.cpp `
  src/Character.cpp src/Detective.cpp src/Suspect.cpp src/Witness.cpp `
  src/Evidence.cpp src/CrimeScene.cpp src/ClueBoard.cpp src/Notebook.cpp `
  src/CaseFile.cpp src/SaveManager.cpp src/TerminalUI.cpp `
  src/ForensicLab.cpp src/MindPalace.cpp src/PsychologicalProfile.cpp `
  src/VNAssetManager.cpp src/DialogueSystem.cpp -lgdiplus -lgdi32 -lmsimg32 -lwinmm
.\tests\verify_all.exe
```

### Run Headless Browser E2E & Mobile Regression Suite (15+ Suites)
```powershell
python tests/test_web_e2e.py
```
