// CASE CLOSED — Detective Mystery Simulator (Anime Visual Novel Edition)
// Comprehensive Procedural Audio Engine, Ambient Particle System, Clueboard Threads,
// Timeline Reconstruction, Character Dossiers, Achievements, and The Obsidian Hourglass Lore.

// =========================================================================
// 1. PROCEDURAL AUDIO SYNTHESIZER & AMBIENCE ENGINE
// =========================================================================
class AudioEngine {
  constructor() {
    this.ctx = null;
    this.masterGain = null;
    this.musicGain = null;
    this.sfxGain = null;
    this.ambienceGain = null;

    this.masterVol = 0.8;
    this.musicVol = 0.7;
    this.sfxVol = 0.85;
    this.ambienceVol = 0.6;
    this.isMuted = false;

    this.currentBgm = null;
    this.bgmTimer = null;
    this.bgmStep = 0;

    this.rainNode = null;
    this.clockTimer = null;

    this.init();
  }

  init() {
    const AudioContext = window.AudioContext || window.webkitAudioContext;
    if (AudioContext) {
      this.ctx = new AudioContext();
      this.masterGain = this.ctx.createGain();
      this.musicGain = this.ctx.createGain();
      this.sfxGain = this.ctx.createGain();
      this.ambienceGain = this.ctx.createGain();

      this.musicGain.connect(this.masterGain);
      this.sfxGain.connect(this.masterGain);
      this.ambienceGain.connect(this.masterGain);
      this.masterGain.connect(this.ctx.destination);

      this.applyVolumes();
    }
  }

  resume() {
    if (this.ctx && this.ctx.state === 'suspended') {
      this.ctx.resume();
    }
  }

  applyVolumes() {
    if (!this.ctx) return;
    const now = this.ctx.currentTime;
    const mult = this.isMuted ? 0 : 1;
    this.masterGain.gain.setValueAtTime(this.masterVol * mult, now);
    this.musicGain.gain.setValueAtTime(this.musicVol, now);
    this.sfxGain.gain.setValueAtTime(this.sfxVol, now);
    this.ambienceGain.gain.setValueAtTime(this.ambienceVol, now);
  }

  setMasterVolume(val) { this.masterVol = val; this.applyVolumes(); }
  setMusicVolume(val) { this.musicVol = val; this.applyVolumes(); }
  setSFXVolume(val) { this.sfxVol = val; this.applyVolumes(); }
  setSfxVolume(val) { this.setSFXVolume(val); }
  setAmbienceVolume(val) { this.ambienceVol = val; this.applyVolumes(); }
  toggleMute(forceVal) {
    this.isMuted = (typeof forceVal === 'boolean') ? forceVal : !this.isMuted;
    this.applyVolumes();
    return this.isMuted;
  }

  // -------------------------------------------------------------
  // Procedural Sound Effects
  // -------------------------------------------------------------
  playTypewriter() {
    if (!this.ctx || this.isMuted) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(750 + Math.random() * 200, this.ctx.currentTime);
    gain.gain.setValueAtTime(0.012, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.025);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.025);
  }

  playChime() {
    if (!this.ctx || this.isMuted) return;
    this.resume();
    const freqs = [523.25, 659.25, 783.99, 1046.50]; // C5, E5, G5, C6
    freqs.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'triangle';
      osc.frequency.setValueAtTime(f, this.ctx.currentTime + i * 0.07);
      gain.gain.setValueAtTime(0.12, this.ctx.currentTime + i * 0.07);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.07 + 0.55);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(this.ctx.currentTime + i * 0.07);
      osc.stop(this.ctx.currentTime + i * 0.07 + 0.55);
    });
  }

  playHiddenClue() {
    if (!this.ctx || this.isMuted) return;
    this.resume();
    const freqs = [1046.5, 1318.5, 1567.98, 2093.00, 2637.02];
    freqs.forEach((f, i) => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sine';
      osc.frequency.setValueAtTime(f, this.ctx.currentTime + i * 0.06);
      gain.gain.setValueAtTime(0.14, this.ctx.currentTime + i * 0.06);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + i * 0.06 + 0.8);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start(this.ctx.currentTime + i * 0.06);
      osc.stop(this.ctx.currentTime + i * 0.06 + 0.8);
    });
  }

  playObjection() {
    if (!this.ctx || this.isMuted) return;
    this.resume();
    const freqs = [130.81, 164.81, 196.00, 261.63, 523.25];
    freqs.forEach(f => {
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = 'sawtooth';
      osc.frequency.setValueAtTime(f, this.ctx.currentTime);
      gain.gain.setValueAtTime(0.24, this.ctx.currentTime);
      gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 1.2);
      osc.connect(gain);
      gain.connect(this.sfxGain);
      osc.start();
      osc.stop(this.ctx.currentTime + 1.2);
    });

    // Sub-bass punch
    const sub = this.ctx.createOscillator();
    const subGain = this.ctx.createGain();
    sub.type = 'sine';
    sub.frequency.setValueAtTime(80, this.ctx.currentTime);
    sub.frequency.exponentialRampToValueAtTime(30, this.ctx.currentTime + 0.4);
    subGain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    subGain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.4);
    sub.connect(subGain);
    subGain.connect(this.sfxGain);
    sub.start();
    sub.stop(this.ctx.currentTime + 0.4);
  }

  playBuzzer() {
    if (!this.ctx || this.isMuted) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(140, this.ctx.currentTime);
    osc.frequency.setValueAtTime(120, this.ctx.currentTime + 0.15);
    gain.gain.setValueAtTime(0.16, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.35);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.35);
  }

  playGavel() {
    if (!this.ctx || this.isMuted) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(180, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(45, this.ctx.currentTime + 0.18);
    gain.gain.setValueAtTime(0.3, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.2);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.2);
  }

  playThreadConnect() {
    if (!this.ctx || this.isMuted) return;
    this.resume();
    const osc = this.ctx.createOscillator();
    const gain = this.ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(440, this.ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(880, this.ctx.currentTime + 0.12);
    gain.gain.setValueAtTime(0.12, this.ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, this.ctx.currentTime + 0.25);
    osc.connect(gain);
    gain.connect(this.sfxGain);
    osc.start();
    osc.stop(this.ctx.currentTime + 0.25);
  }

  // -------------------------------------------------------------
  // Procedural BGM Engine (Looping Multi-Voice Synthesizer)
  // -------------------------------------------------------------
  playBGM(trackName) {
    if (!this.ctx) return;
    this.resume();
    if (this.currentBgm === trackName) return;
    this.stopBGM();
    this.currentBgm = trackName;
    this.bgmStep = 0;

    // Define track scale notes (Hz)
    const tracks = {
      menu: [146.83, 220.00, 293.66, 349.23, 440.00, 349.23, 293.66, 220.00], // D minor arpeggios
      investigation: [164.81, 196.00, 246.94, 293.66, 329.63, 293.66, 246.94, 196.00], // E minor mystery
      tension: [138.59, 185.00, 233.08, 277.18, 311.13, 277.18, 233.08, 185.00], // Dissonant tension
      verdict: [196.00, 246.94, 293.66, 392.00, 493.88, 587.33, 493.88, 392.00] // G major triumph
    };

    const notes = tracks[trackName] || tracks.investigation;
    const intervalMs = trackName === 'tension' ? 380 : 480;

    this.bgmTimer = setInterval(() => {
      if (!this.ctx || this.isMuted) return;
      const note = notes[this.bgmStep % notes.length];
      const now = this.ctx.currentTime;

      // Voice 1: Melodic tone
      const osc = this.ctx.createOscillator();
      const gain = this.ctx.createGain();
      osc.type = trackName === 'tension' ? 'sawtooth' : 'triangle';
      osc.frequency.setValueAtTime(note, now);
      gain.gain.setValueAtTime(0.04, now);
      gain.gain.exponentialRampToValueAtTime(0.001, now + (intervalMs / 1000) * 0.9);
      osc.connect(gain);
      gain.connect(this.musicGain);
      osc.start(now);
      osc.stop(now + (intervalMs / 1000) * 0.9);

      // Voice 2: Deep bass foundation on downbeats
      if (this.bgmStep % 4 === 0) {
        const bass = this.ctx.createOscillator();
        const bassGain = this.ctx.createGain();
        bass.type = 'sine';
        bass.frequency.setValueAtTime(note / 2, now);
        bassGain.gain.setValueAtTime(0.08, now);
        bassGain.gain.exponentialRampToValueAtTime(0.001, now + (intervalMs / 1000) * 2.2);
        bass.connect(bassGain);
        bassGain.connect(this.musicGain);
        bass.start(now);
        bass.stop(now + (intervalMs / 1000) * 2.2);
      }

      this.bgmStep++;
    }, intervalMs);
  }

  stopBGM() {
    if (this.bgmTimer) {
      clearInterval(this.bgmTimer);
      this.bgmTimer = null;
    }
    this.currentBgm = null;
  }

  // -------------------------------------------------------------
  // Environmental Ambience Engine (Rain & Clock Tick)
  // -------------------------------------------------------------
  startAmbience(type) {
    if (!this.ctx) return;
    this.resume();
    this.stopAmbience();

    if (type === 'rain') {
      // White noise buffer bandpassed for rain
      const bufSize = this.ctx.sampleRate * 2;
      const buffer = this.ctx.createBuffer(1, bufSize, this.ctx.sampleRate);
      const data = buffer.getChannelData(0);
      for (let i = 0; i < bufSize; i++) {
        data[i] = Math.random() * 2 - 1;
      }
      const noise = this.ctx.createBufferSource();
      noise.buffer = buffer;
      noise.loop = true;

      const filter = this.ctx.createBiquadFilter();
      filter.type = 'bandpass';
      filter.frequency.setValueAtTime(1000, this.ctx.currentTime);
      filter.Q.setValueAtTime(1.2, this.ctx.currentTime);

      const gain = this.ctx.createGain();
      gain.gain.setValueAtTime(0.05, this.ctx.currentTime);

      noise.connect(filter);
      filter.connect(gain);
      gain.connect(this.ambienceGain);

      noise.start();
      this.rainNode = noise;

    } else if (type === 'clock') {
      // 1-second pendulum impulses
      let tick = true;
      this.clockTimer = setInterval(() => {
        if (!this.ctx || this.isMuted) return;
        const now = this.ctx.currentTime;
        const osc = this.ctx.createOscillator();
        const gain = this.ctx.createGain();
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(tick ? 1100 : 850, now);
        gain.gain.setValueAtTime(0.03, now);
        gain.gain.exponentialRampToValueAtTime(0.001, now + 0.035);
        osc.connect(gain);
        gain.connect(this.ambienceGain);
        osc.start(now);
        osc.stop(now + 0.035);
        tick = !tick;
      }, 1000);
    }
  }

  stopAmbience() {
    if (this.rainNode) {
      try { this.rainNode.stop(); } catch (e) {}
      this.rainNode = null;
    }
    if (this.clockTimer) {
      clearInterval(this.clockTimer);
      this.clockTimer = null;
    }
  }
}

// =========================================================================
// 2. EXPANDED STORY DATABASE & OVERARCHING LORE
// =========================================================================
const CASE_DATA = {
  1: {
    id: "CASE-01",
    title: "Case #1: The Poisoned Glass of Sterling Manor",
    tagline: "Lord Alistair Sterling collapses behind locked doors—yet the brandy holds a secret.",
    briefing: "At 11:45 PM during a violent storm, Lord Alistair Sterling was found dead in his locked Study beside a half-full glass of amber brandy. His doctor calls it cardiac failure; his partner blames the widow. Inspect the manor, uncover what is really in the glass, and expose the true killer!",
    culpritId: "S02", // Dr. Arthur Bell
    decisiveEvidenceId: "E07", // Forensic Lab Chemical Report (or E02 / E04)
    motiveKeyword: "EMBEZZLEMENT",
    solution: "Dr. Arthur Bell—the trusted family physician—was laundering $400,000 from the Sterling Charity Trust for the shadowy Obsidian Hourglass Syndicate. When Lord Alistair discovered the audit discrepancy (E01), Bell swapped Alistair's nightly 11:30 PM cardiac tonic capsule (E04) with slow-dissolving Potassium Cyanide, snuck across the storm-muddy terrace at 11:35 PM (dropping his 'A.B.' stethoscope cap, E02), and arrived bone-dry at 11:45 PM to declare 'heart failure.' Lady Evelyn's midnight visit and sleep drops in the brandy (E03, E06) were a mere diversion—she wanted blackmail letters, never murder!",
    ambience: "rain",
    flow: {
      act1Clues: ['E01', 'E03', 'E04'],
      act2Clues: ['E05', 'E06'],
      act3SceneClues: ['E02'],
      labClues: ['E03', 'E04'],
      labTargetName: 'Brandy & Tonic Phial',
      scene2Label: 'the Parlour',
      scene3Label: 'Storm-Muddy Terrace',
      redHerringId: 'S01',
      redHerringIdx: 0,
      redHerringName: 'Lady Evelyn',
      redHerringProofHint: 'Present E05 or E06',
      culpritIdx: 1,
      culpritName: 'Dr. Arthur Bell',
      culpritProofHint: 'Present E07 Lab Report or E02 Cap',
      timelineHint: 'T5',
      act2Title: 'SECRETS IN THE ASH',
      act2Quote: '"Why would someone drug a dying man twice?"',
      act3Title: 'CRACKS IN THE PORCELAIN',
      act3Quote: '"Peel away the small sins, and the murderer stands naked."',
      act4Title: 'THE VERDICT',
      act4Quote: '"Truth is a blade that cuts through silk and bone alike."'
    },
    scenes: [
      {
        id: "SCENE_01",
        name: "The Master Study (Crime Scene)",
        bg: "assets/backgrounds/scene_study.png",
        hotspots: [
          { x: 43, y: 64, name: "Half-Full Amber Brandy Snifter", desc: "Still warm beside Lord Alistair's chair—yet his lips barely touched the rim, and a cloudy residue settles at the base.", evId: "E03" },
          { x: 56, y: 60, name: "Desk Ledger & Audit Papers", desc: "A torn ledger page: Lord Alistair highlighted a missing $400,000 discrepancy inside the Sterling Medical Charity Trust!", evId: "E01" },
          { x: 76, y: 74, name: "Study Hearth Wastebasket", desc: "Crushed gelatin capsule shards and Dr. Bell's empty Cardiac Tonic Phial smelling faintly of bitter almonds beneath spilled ash.", evId: "E04" }
        ]
      },
      {
        id: "SCENE_02",
        name: "The Drawing Room & Parlour",
        bg: "assets/backgrounds/scene_parlour.png",
        hotspots: [
          { x: 17, y: 70, name: "Marble Fireplace Grate", desc: "Charred silk ribbon and a half-burned envelope bearing Lady Evelyn's sister's initials—blackmail letters, not wills!", evId: "E05" },
          { x: 90, y: 66, name: "Sideboard Bar Cart & Vanity", desc: "Lady Evelyn's small glass bottle of Mild Laudanum Sleep Drops. Prescription warns: 'Induces sleep; non-lethal in small doses.'", evId: "E06" }
        ]
      },
      {
        id: "SCENE_03",
        name: "The Veranda & Garden Terrace",
        bg: "assets/backgrounds/scene_terrace.png",
        hotspots: [
          { x: 18, y: 82, name: "Storm-Muddy Path & Drainpipe", desc: "Fresh hobnailed mud tracks formed AFTER the 11:15 PM downpour began—and a dropped silver stethoscope cap engraved 'A.B.'!", evId: "E02" }
        ]
      }
    ],
    evidence: {
      "E01": { id: "E01", name: "Torn Charity Ledger Page", cat: "DOCUMENT", rel: "MOTIVE PROOF", desc: "Alistair circled a $400,000 discrepancy in the Sterling Charity Trust—stamped with a faint crimson Obsidian Hourglass watermark!" },
      "E02": { id: "E02", name: "Storm Mud Tracks & 'A.B.' Cap", cat: "PHYSICAL", rel: "DECISIVE EVIDENCE", desc: "Deep mud tracks below the study terrace formed during the 11:15 PM storm, alongside Dr. Arthur Bell's silver stethoscope cap ('A.B.')." },
      "E03": { id: "E03", name: "Half-Full Brandy Snifter", cat: "PHYSICAL", rel: "CRITICAL CLUE", desc: "Left nearly untouched beside Alistair's chair. Contains a cloudy tincture—yet no lip smudge from Lord Alistair." },
      "E04": { id: "E04", name: "Crushed Cardiac Tonic Phial", cat: "CHEMICAL", rel: "CRITICAL PROOF", desc: "Prescribed by Dr. A. Bell for Alistair's 11:30 PM nightly dose. Smells sharply of bitter almonds inside the crushed capsule shards." },
      "E05": { id: "E05", name: "Charred Sister's Envelope", cat: "DOCUMENT", rel: "SUPPORTING PROOF", desc: "Scorched ribbon & envelope bearing Evelyn's younger sister's initials—proving what Evelyn came to recover from the safe." },
      "E06": { id: "E06", name: "Evelyn's Sleep-Drop Vial", cat: "CHEMICAL", rel: "RED HERRING", desc: "Mild Laudanum sleeping tincture. Induces gentle sleep; non-lethal in normal doses." },
      "E07": { id: "E07", name: "Forensic Lab Chemical Report", cat: "FORENSIC", rel: "DECISIVE EVIDENCE", desc: "Scotland Yard Assay: Brandy (E03) tests NEGATIVE for cyanide (mild Laudanum only). Cardiac Phial (E04) tests POSITIVE for Lethal Potassium Cyanide!" },
      "E08": { id: "E08", name: "Master Storm Timeline", cat: "TIMELINE", rel: "CRITICAL PROOF", desc: "11:00 Croft exits dry | 11:15 Storm starts | 11:25 Evelyn spikes brandy | 11:32 Alistair takes tonic | 11:35 Terrace footsteps | 11:45 Bell arrives bone-dry." }
    },
    suspects: [
      {
        id: "S01", name: "Lady Evelyn Sterling", role: "Victim's Widow & Socialite",
        charId: "sterling", age: 44,
        alibi: "I never set foot near Alistair's study after dinner! Why would I go upstairs in the dark?",
        motive: "Alistair controlled every penny of our estate and kept secrets locked in his steel safe.",
        greeting: "Spare me your cold stare, Detective. Let's get this charade over with.",
        tell: "Clutches her silk shawl tightly; eyes dart anxiously toward the Parlour hearth.",
        secret: "She slipped mild Laudanum drops into the brandy at 11:25 PM to put Alistair to sleep and recover her sister's blackmail letters—never realizing someone else poisoned his heart tonic!",
        isCulprit: false,
        testimonies: [
          {
            text: "After dinner, I retired straight to the Parlour drawing room to settle my nerves.",
            pressText: "Evelyn snaps sharply: 'Everyone knows Alistair and I barely spoke! Why would I linger outside his study at night?' (Yet Higgins saw her slipping out at 11:25!)",
            pressExpr: "angry"
          },
          {
            text: "I never entered the Study—nor touched his drinks or burned anything in the Parlour grate!",
            pressText: "Her pulse spikes visibly! 'That... that hearth ash was just old invitations! Don't look at me like that!'",
            pressExpr: "nervous",
            contradictionEvIds: ["E05", "E06"]
          }
        ],
        contradictions: {
          "E05": {
            isDecisive: true, cutIn: "OBJECTION!", title: "Charred Sister's Envelope", expr: "broken", points: 40, heartRate: 138,
            res: "Evelyn gasps, pressing a trembling hand over her mouth:\n'My sister's letters...! All right—YES! I slipped mild sleep drops (E06) into his brandy at 11:25 PM so he'd doze off while I stole them back!'\nShe looks up in horror: 'When I heard him groaning later, I thought—God forgive me—I thought MY drops killed him! Wait... the safe was ALREADY hanging open, and the terrace latch was dripping rainwater!'"
          },
          "E06": {
            isDecisive: true, cutIn: "OBJECTION!", title: "Evelyn's Sleep-Drop Vial", expr: "broken", points: 40, heartRate: 140,
            res: "Evelyn breaks down sobbing: 'It was only mild Laudanum to make him sleep so I could reclaim my sister's blackmail letters! I swear I never wanted him dead! And when I reached the Study at 11:25, the terrace latch was already dripping rainwater!'"
          }
        },
        contradiction: { evId: "E05", res: "Evelyn breaks down: 'I only used mild sleep drops to recover my sister's letters—and the terrace latch was already dripping rainwater!'" }
      },
      {
        id: "S02", name: "Dr. Arthur Bell", role: "Family Physician & Trust Director",
        charId: "bell", age: 56,
        alibi: "I drove up the front gravel driveway at 11:45 PM—bone dry—only to pronounce poor Alistair dead of heart failure.",
        motive: "Alistair was my closest patient and patron of the Sterling Charity Trust.",
        greeting: "A tragic cardiovascular failure, Detective. No need to torment a grieving household.",
        tell: "Polishes spectacles slowly to hide trembling hands; left cuff damp beneath coat.",
        secret: "Bell laundered $400,000 from the Sterling Charity Trust for the Obsidian Hourglass Syndicate and swapped Alistair's 11:30 PM heart tonic capsule with lethal Potassium Cyanide!",
        isCulprit: true,
        testimonies: [
          {
            text: "I arrived via the front gravel road at 11:45 PM—never once stepped onto the muddy garden paths.",
            pressText: "Bell adjusts his spectacles smoothly: 'Look at my coat and heels, Detective. Not a speck of gravel mud. You're grasping at rain.'",
            pressExpr: "thinking",
            contradictionEvIds: ["E02"]
          },
          {
            text: "Tragic, really. The moment I sniffed that brandy snifter, I smelled bitter almonds—classic cyanide poisoning in his drink!",
            pressText: "Bell smirks faintly: 'A trained physician recognizes hydrocyanic vapors instantly. Clearly Lady Evelyn spiked his glass!'",
            pressExpr: "neutral",
            contradictionEvIds: ["E07", "E04"]
          },
          {
            text: "Alistair trusted my tonic prescriptions implicitly; there was zero reason to suspect foul play in his medicine.",
            pressText: "His jaw tightens briefly: 'I managed his medical care AND the Charity Trust board with utmost integrity!'",
            pressExpr: "nervous",
            contradictionEvIds: ["E01", "E04"]
          }
        ],
        contradictions: {
          "E07": {
            isDecisive: true, cutIn: "OBJECTION!", title: "Forensic Lab Chemical Report", expr: "broken", points: 60, heartRate: 164,
            res: "You slam down the Scotland Yard Assay! Bell freezes mid-sentence:\n'You smelled bitter almonds in the BRANDY, Doctor?! Impossible—our Forensic Lab proved the brandy contains ZERO cyanide! Only Evelyn's mild sleeping drops!'\n'The lethal Potassium Cyanide was ONLY inside the crushed cardiac tonic capsule (E04) that YOU prescribed—and YOU tried to frame Evelyn!'"
          },
          "E02": {
            isDecisive: true, cutIn: "OBJECTION!", title: "Storm Mud Tracks & 'A.B.' Cap", expr: "surprised", points: 50, heartRate: 156,
            res: "Dr. Bell drops his spectacles with a clatter!\n'These tracks below the study veranda formed AFTER the 11:15 PM storm hit—and wedged in the flowerbed was a silver stethoscope cap engraved A.B.!'\nBell stammers wildly: 'No... I stepped out from the village path... you cannot prove what was in his medicine!'"
          },
          "E04": {
            isDecisive: false, cutIn: "HOLD IT!", title: "Crushed Cardiac Tonic Phial", expr: "worried", points: 35, heartRate: 138,
            res: "Bell narrows his eyes sharply: 'That is simply his routine nightly heart tonic phial, Detective! Anyone could have tampered with his brandy—have you tested BOTH vessels in the Forensic Lab?!'"
          },
          "E01": {
            isDecisive: false, cutIn: "HOLD IT!", title: "Torn Charity Ledger Page", expr: "angry", points: 30, heartRate: 132,
            res: "Bell scoffs stiffly: 'An administrative accounting error in the Trust! Are you truly accusing a surgeon of murder over ledger ink without proving how poison entered his study?!'"
          }
        },
        contradiction: { evId: "E07", res: "Dr. Bell's facade shatters: 'The brandy had zero cyanide—only the heart capsule I prescribed!'" }
      },
      {
        id: "S03", name: "Vincent Croft", role: "Shipping Partner (Cleared Red Herring)",
        charId: "croft", age: 38,
        alibi: "Yes, we shouted over the shipping merger at 11:00 PM—then I stormed straight out the dry front portico before the rain even started!",
        motive: "Business tension, nothing more. Dead partners don't sign shipping contracts.",
        greeting: "Careful, Inspector! Raising my voice at eleven o'clock isn't murder!",
        tell: "Loud and defensive, yet his polished boots are completely dry and free of garden mud.",
        secret: "Alistair's ledger audit wasn't even about Croft's shipping deal—it was about Bell's Charity Trust!",
        isCulprit: false,
        testimonies: [
          {
            text: "We argued over freight quotas at 11:00 PM, and I walked out the dry front portico before 11:15 PM.",
            pressText: "Croft crosses his arms: 'Check my boots! Not a drop of storm clay on them! And ask Higgins—the downpour didn't hit until I was halfway down the drive!'",
            pressExpr: "angry"
          }
        ],
        contradictions: {},
        contradiction: { evId: "E08", res: "Croft nods gruffly: 'Exactly—timeline proves I walked out bone-dry before 11:15 PM! Look at who arrived AFTER the storm!'" }
      },
      {
        id: "W01", name: "James Higgins", role: "Head Butler (Witness)",
        charId: "higgins", age: 62,
        isWitness: true,
        testimony: "God forgive me, Detective—at 11:25 PM I saw Lady Evelyn slip quietly out of the Study clutching her shawl, and minutes later she was burning papers in the Parlour fireplace! Yet Mr. Croft left bone-dry at 11:05 before the rain hit!",
        greeting: "Thank heavens Scotland Yard is here! This storm brings dark tidings over Sterling Manor.",
        tell: "Hands tremble as he recalls seeing Lady Evelyn in the corridor.",
        secret: "He feared Lady Evelyn poisoned Lord Alistair out of desperation.",
        isCulprit: false
      }
    ],
    timeline: [
      { id: "T1", time: "11:00 PM", desc: "Vincent Croft argues loudly over shipping quotas and leaves dry via front portico.", contradictory: false },
      { id: "T2", time: "11:15 PM", desc: "Violent thunderstorm & downpour begin, turning the terrace garden path into soft mud.", contradictory: false },
      { id: "T3", time: "11:25 PM", desc: "Lady Evelyn slips into Study, puts mild Laudanum drops in brandy, finds safe & terrace latch dripping.", contradictory: false },
      { id: "T4", time: "11:32 PM", desc: "Lord Alistair swallows his nightly Cardiac Tonic capsule swapped earlier with Potassium Cyanide.", contradictory: false },
      { id: "T5", time: "11:35 PM", desc: "Someone wearing hobnailed boots crosses the muddy terrace (dropping 'A.B.' cap), while Bell claims he stayed on dry roads!", contradictory: true },
      { id: "T6", time: "11:45 PM", desc: "Dr. Bell 'arrives' bone-dry at front gate and immediately blames cyanide in the untouched brandy.", contradictory: false }
    ],
    deductions: [
      { id1: "E03", id2: "E07", title: "The Brandy Decoy", insight: "The half-full brandy held only mild Laudanum—it did NOT kill Lord Alistair!" },
      { id1: "E04", id2: "E07", title: "The Poisoned Heart Capsule", insight: "Lethal Potassium Cyanide was hidden solely inside Dr. Bell's prescribed 11:30 PM tonic capsule!" },
      { id1: "E02", id2: "E01", title: "Charity Fraud & Storm Intrusion", insight: "The $400,000 Charity Trust audit and 'A.B.' stethoscope cap in storm mud put Dr. Bell at the Study!" }
    ],
    eliminations: [
      { id: "S01", name: "Lady Evelyn Sterling", reason: "Eliminated: Her mild Laudanum drops (E06) were non-lethal; she came only to burn blackmail letters (E05)." },
      { id: "S03", name: "Vincent Croft", reason: "Eliminated: Left via dry front portico at 11:05 PM prior to the storm; ledger audit targeted the Charity Trust, not shipping." }
    ]
  },
  2: {
    id: "CASE-02",
    title: "Case #2: The Last Train Mystery",
    tagline: "Tycoon Victor Sterling is poisoned aboard an express train with no stops.",
    briefing: "Aboard the midnight express traversing the Blackwood Tunnel, financier Victor Sterling was found dead in Compartment 4-A, poisoned by potassium cyanide in his chamomile tea. The train made zero stops between Wyvern and Glenridge. The assassin is riding Carriage #4!",
    culpritId: "S01", // Julian Gray
    decisiveEvidenceId: "E02", // Torn Gold Eagle Cufflink
    motiveKeyword: "EMBEZZLEMENT",
    solution: "Personal secretary Julian Gray embezzled £60,000 from Sterling to fund Obsidian Hourglass shell firms. Knowing Sterling was having inspectors arrest him at Glenridge, Gray impersonated Sterling wearing antique eagle cufflinks, received the tea tray from Conductor Morris at 11:40 PM, and poisoned the cup.",
    ambience: "rain",
    flow: {
      act1Clues: ['E01', 'E02', 'E07'],
      act2Clues: ['E08', 'E06'],
      act3SceneClues: ['E03', 'E04', 'E09'],
      labClues: ['E01', 'E06'],
      labTargetName: 'Chamomile Teacup (E01)',
      scene2Label: 'the Galley Pantry',
      scene3Label: 'Club Car & Secretary Desk',
      redHerringId: 'S03',
      redHerringIdx: 2,
      redHerringName: 'Dr. Alistair Finch',
      redHerringProofHint: 'Present E04 Sealed Ampoules',
      culpritIdx: 0,
      culpritName: 'Julian Gray',
      culpritProofHint: 'Present E02 Gold Eagle Cufflink',
      timelineHint: 'T4',
      act2Title: 'BLOOD ON THE RAILS',
      act2Quote: '"Zero stops until Glenridge—yet the corridor saw a ghost at 11:40."',
      act3Title: 'SILK & CYANIDE',
      act3Quote: '"A bare cufflink buttonhole speaks louder than a secretary\'s tears."',
      act4Title: 'FINAL STATION',
      act4Quote: '"Next stop: Glenridge Police Platform."'
    },
    scenes: [
      {
        id: "SCENE_01",
        name: "First Class Compartment 4-A",
        bg: "assets/backgrounds/scene_train.png",
        hotspots: [
          { x: 66, y: 64, name: "Teacup with Almond Odor", desc: "A half-empty bone china teacup smelling distinctly of bitter almonds (potassium cyanide).", evId: "E01" },
          { x: 32, y: 82, name: "Door Runner Track", desc: "Wedged in the sliding door brass runner: an antique gold eagle cufflink torn from a shirt.", evId: "E02" },
          { x: 16, y: 81, name: "Victorian Brass Luggage & Briefcase", desc: "Sterling's private briefcase containing passenger dossiers.", evId: "E07" }
        ]
      },
      {
        id: "SCENE_02",
        name: "Carriage Galley Pantry",
        bg: "assets/backgrounds/scene_locker.png",
        hotspots: [
          { x: 76, y: 54, name: "Service Clipboard", desc: "Conductor delivery sheet confirming tea left the galley clean at 11:38 PM.", evId: "E08" },
          { x: 54, y: 46, name: "Chef's Flavoring Vial", desc: "An amber bottle labeled pure vanilla extract, tested negative for toxins.", evId: "E06" }
        ]
      },
      {
        id: "SCENE_03",
        name: "Club Car & Secretary's Desk",
        bg: "assets/backgrounds/scene_parlour.png",
        hotspots: [
          { x: 58, y: 74, name: "Sterling's Audit Letter", desc: "A draft letter in Sterling's hand confronting Julian Gray with £60,000 embezzlement.", evId: "E03" },
          { x: 47, y: 65, name: "Dr. Finch's Medical Satchel", desc: "Satchel with intact Edinburgh wax seals on all emergency narcotics and poisons.", evId: "E04" },
          { x: 17, y: 70, name: "Smoldering Club Car Hearth", desc: "A charred telegram reading: 'Alexandria consignment confirmed. Silence Sterling before Glenridge. - Hourglass'", evId: "E09" }
        ]
      }
    ],
    evidence: {
      "E01": { id: "E01", name: "Poisoned Chamomile Teacup", cat: "CHEMICAL", rel: "CRITICAL PROOF", desc: "Lethal potassium cyanide residue coating the bottom of the deceased's teacup." },
      "E02": { id: "E02", name: "Torn Gold Eagle Cufflink", cat: "PHYSICAL", rel: "DECISIVE EVIDENCE", desc: "Antique gold eagle cufflink matching Julian Gray's frayed left sleeve buttonhole." },
      "E03": { id: "E03", name: "Embezzlement Audit Letter", cat: "DOCUMENT", rel: "MOTIVE EVIDENCE", desc: "Proof that Sterling had wired railway police to arrest Gray at Glenridge Station." },
      "E04": { id: "E04", name: "Sealed Medical Ampoules", cat: "MEDICAL", rel: "ELIMINATION EVIDENCE", desc: "Proves Dr. Finch never unsealed his emergency drug ampoules." },
      "E06": { id: "E06", name: "Vanilla Extract Vial", cat: "SUBSTANCE", rel: "RED HERRING", desc: "Harmless organic baking flavoring from the galley pantry." },
      "E07": { id: "E07", name: "Passenger Compartment Dossier", cat: "DOCUMENT", rel: "SUPPORTING PROOF", desc: "Notes identifying all ticket holders in Carriage #4." },
      "E08": { id: "E08", name: "Conductor's Delivery Log", cat: "DOCUMENT", rel: "SUPPORTING PROOF", desc: "Confirms tea was delivered directly to 4-A at 11:40 PM." },
      "E09": { id: "E09", name: "Burned Syndicate Telegram", cat: "CONSPIRACY", rel: "HIDDEN SECRET", desc: "A charred syndicate telegram ordering Sterling silenced before his financial audit." }
    },
    suspects: [
      {
        id: "S01", name: "Julian Gray", role: "Personal Secretary",
        charId: "cruz", age: 31,
        alibi: "I retired to Compartment 4-C at 11:30 PM to sleep. I never walked the corridor!",
        motive: "Why would I harm my benefactor? Without him, I have nothing.",
        greeting: "Detective, this is horrifying! Mr. Sterling was like a father to me!",
        tell: "Left shirt cuff hangs loose with a frayed buttonhole; avoids eye contact when tea is mentioned.",
        secret: "Gray had transferred £60,000 of Sterling's railway bonds into Obsidian Hourglass accounts in Zurich.",
        isCulprit: true,
        testimonies: [
          {
            text: "I retired to Compartment 4-C at 11:30 PM to sleep and never once stepped into the corridor!",
            pressText: "Gray fidgets with his bare left sleeve: 'I was exhausted after tallying freight manifests—ask anyone in Carriage #4!'",
            pressExpr: "nervous",
            contradictionEvIds: ["E02"]
          },
          {
            text: "Why would I harm my benefactor? Our financial accounts were spotless!",
            pressText: "Gray's voice tightens: 'Mr. Sterling and I had total mutual trust—zero disagreements!'",
            pressExpr: "angry",
            contradictionEvIds: ["E03"]
          }
        ],
        contradictions: {
          "E02": {
            isDecisive: true, cutIn: "OBJECTION!", title: "Torn Gold Eagle Cufflink", expr: "broken", points: 50, heartRate: 168,
            res: "You produce the gold eagle cufflink from the door runner! Gray stares at his bare frayed left cuff in horror:\n'He found the offshore books! He was having inspectors arrest me at Glenridge! When the conductor delivered the tea at 11:40, I took it wearing Sterling's spare cufflinks and poisoned the cup!'"
          },
          "E03": {
            isDecisive: false, cutIn: "HOLD IT!", title: "Embezzlement Audit Letter", expr: "nervous", points: 35, heartRate: 144,
            res: "Gray swallows hard: 'A draft audit?! Sterling always suspected bookkeeping discrepancies, Detective—that doesn't prove I stood at his door!'"
          }
        },
        contradiction: {
          evId: "E02",
          res: "You produce the eagle cufflink from the door runner. Gray stares at his bare left wrist: 'He found the books! He was having me arrested at Glenridge! When the conductor delivered the tea, I took it and poisoned it!'"
        }
      },
      {
        id: "S02", name: "Nora Vance", role: "Shipping Competitor",
        charId: "elena", age: 38,
        alibi: "I was in the Club Car from 11:15 PM onward enjoying spirits with passengers.",
        motive: "We had commercial rivalry, but I fight in court, not with poisons.",
        greeting: "Good evening. Sterling made enemies everywhere, Detective.",
        tell: "Calm, poised posture; keeps her signed bar receipts folded neatly in her clutch.",
        secret: "Nora warned others against dealing with Obsidian Hourglass antiquities brokers.",
        isCulprit: false,
        testimonies: [
          {
            text: "I stayed in the Club Car lounge from 11:15 PM until the emergency whistle sounded.",
            pressText: "Nora produces her signed bar receipts: 'Ask the steward—commercial rivalry is fought in Chancery Court, not with poison.'",
            pressExpr: "neutral"
          }
        ],
        contradictions: {
          "E03": { isDecisive: true, cutIn: "HOLD IT!", title: "Audit Letter Cleared", expr: "thoughtful", points: 35, heartRate: 118, res: "Nora smiles coolly: 'My dispute was strictly corporate, handled by attorneys—I wasn't the one stealing £60,000 from him.'" }
        },
        contradiction: { evId: "E03", res: "Nora smiles coolly: 'My dispute was strictly corporate, handled by attorneys—I wasn't the one stealing £60,000 from him.'" }
      },
      {
        id: "S03", name: "Dr. Alistair Finch", role: "Physician",
        charId: "vance", age: 61,
        alibi: "I was reading clinical journals in Compartment 4-D until the emergency whistle blew.",
        motive: "Sterling sued my hospital board years ago, but that was settled.",
        greeting: "I attempted resuscitation, Detective, but cyanide arrests cellular life in seconds.",
        tell: "Steady hands; carries an untouched medical satchel with intact manufacturer wax seals.",
        secret: "Dr. Finch was once pressured by the Obsidian Hourglass to supply unlisted poison, but refused.",
        isCulprit: false,
        testimonies: [
          {
            text: "I remained inside Compartment 4-D all night—and none of my medical drugs left my satchel!",
            pressText: "Dr. Finch adjusts his collar: 'Feel free to inspect my travelling satchel, Detective. Every Edinburgh wax seal is intact.'",
            pressExpr: "worried",
            contradictionEvIds: ["E04"]
          }
        ],
        contradictions: {
          "E04": { isDecisive: true, cutIn: "HOLD IT!", title: "Sealed Medical Ampoules", expr: "surprised", points: 35, heartRate: 114, res: "Dr. Finch opens his satchel cleanly: 'Every single ampoule wax seal is unbroken from Edinburgh! My medicine was not used—meaning the killer brought poison aboard in secret!'" }
        },
        contradiction: { evId: "E04", res: "Dr. Finch displays his satchel: 'Every single ampoule wax seal is unbroken from Edinburgh! My medicine was not used.'" }
      },
      {
        id: "W01", name: "Conductor Morris", role: "Train Conductor (Witness)",
        charId: "bert", age: 45,
        isWitness: true,
        testimony: "At 11:40 PM, I delivered chamomile tea to Compartment 4-A. A gentleman opened the door wearing distinctive gold eagle cufflinks, took the tray, and said Mr. Sterling was resting.",
        greeting: "A terrible night on my train, Detective. I pride myself on passenger safety.",
        tell: "Earnest demeanor, tapping his timetable.",
        secret: "Morris noticed Gray sweating profusely in the corridor minutes before the train entered the tunnel.",
        isCulprit: false
      }
    ],
    timeline: [
      { id: "T1", time: "11:15 PM", desc: "Nora Vance enters the Club Car lounge, verified by fellow passengers.", contradictory: false },
      { id: "T2", time: "11:30 PM", desc: "Julian Gray claims he entered Compartment 4-C and was fast asleep.", contradictory: false },
      { id: "T3", time: "11:38 PM", desc: "Conductor Morris brews fresh chamomile tea in the galley pantry.", contradictory: false },
      { id: "T4", time: "11:40 PM", desc: "Tea delivered to 4-A door; a man wearing gold eagle cufflinks accepts the tray (Contradicts Gray's 11:30 PM sleep claim!).", contradictory: true },
      { id: "T5", time: "11:48 PM", desc: "Express train enters Blackwood Mountain Tunnel.", contradictory: false },
      { id: "T6", time: "11:55 PM", desc: "Emergency bell rung; Victor Sterling found dead.", contradictory: false }
    ],
    deductions: [
      { id1: "E02", id2: "E08", title: "Impersonation at the Door", insight: "The cufflink torn in the runner at 11:40 PM proves the killer received the tea from the conductor." },
      { id1: "E01", id2: "E03", title: "Lethal Embezzlement Cover-Up", insight: "The £60,000 theft audit letter gave Julian Gray an urgent life-or-death motive." },
      { id1: "E03", id2: "E09", title: "Railway Laundering Conspiracy", insight: "Gray's embezzlement was directed by the Obsidian Hourglass syndicate to fund dock operations." }
    ],
    eliminations: [
      { id: "S02", name: "Nora Vance", reason: "Eliminated: Club Car register and passengers confirm she never left the lounge." },
      { id: "S03", name: "Dr. Finch", reason: "Eliminated: Medical satchel wax seals remain unbroken on all drugs." }
    ]
  },
  3: {
    id: "CASE-03",
    title: "Case #3: The Locked Room Incident",
    tagline: "Clockmaker Thaddeus Thorne shot behind a door bolted from the inside.",
    briefing: "Master horologist Thaddeus Thorne was found dead of a gunshot wound in his high-tower workshop. The heavy oak door was bolted with a solid iron slide bolt from the inside, and windows were barred with wrought iron. Staged as a suicide, forensic ballistics and clockwork physics prove murder!",
    culpritId: "S01", // Cornelius Thorne
    decisiveEvidenceId: "E02", // Ballpoint Signature on Note
    motiveKeyword: "PATENT",
    solution: "Nephew Cornelius Thorne was being disinherited. He shot his uncle at 8:15 PM, typed a suicide note, signed it with a modern ballpoint pen, and rigged high-tensile piano wire around the slide bolt and clock pendulum chime weight with an ice block. At 9:00 PM, while Cornelius was visible drinking in the tavern, the clock chimed, the weight dropped, and the bolt slammed shut—leaving the Obsidian Hourglass decoder blueprint stolen for his gambling syndicate creditors.",
    ambience: "clock",
    flow: {
      act1Clues: ['E01', 'E02', 'E09'],
      act2Clues: ['E03', 'E04'],
      act3SceneClues: ['E05', 'E08'],
      labClues: ['E02', 'E01'],
      labTargetName: 'Forged Suicide Note (E02)',
      scene2Label: 'the Grandfather Clock',
      scene3Label: 'Manor Parlor & Safe',
      redHerringId: 'S02',
      redHerringIdx: 1,
      redHerringName: 'Miriam Black',
      redHerringProofHint: 'Present E08 Omnibus Ticket',
      culpritIdx: 0,
      culpritName: 'Cornelius Thorne',
      culpritProofHint: 'Present E02 Note or E01 Bolt',
      timelineHint: 'T5',
      act2Title: 'WHEELS WITHIN WHEELS',
      act2Quote: '"When an alibi depends on a chime, check what pulled the weight."',
      act3Title: 'THE NINE O\'CLOCK CHIME',
      act3Quote: '"Every locked room hides an accomplice made of brass and ice."',
      act4Title: 'PENDULUM OF TRUTH',
      act4Quote: '"Modern ballpoint ink cannot forge an antiquarian\'s hand."'
    },
    scenes: [
      {
        id: "SCENE_01",
        name: "The Bolted Study",
        bg: "assets/backgrounds/scene_workshop.png",
        hotspots: [
          { x: 68, y: 72, name: "Thorne's Desk & Suicide Note", desc: "A typed suicide note signed with cheap ballpoint ink. Thorne only wrote in Prussian blue fountain ink.", evId: "E02" },
          { x: 16, y: 60, name: "Heavy Interior Slide Bolt", desc: "A friction groove and melted water droplet on the brass slide bolt.", evId: "E01" },
          { x: 94, y: 66, name: "Concealed Safe Blueprint", desc: "A blueprint of 'The Great Clock of Alexandria' designed to decode astronomical sapphire ciphers!", evId: "E09" }
        ]
      },
      {
        id: "SCENE_02",
        name: "Grandfather Clock & Workshop",
        bg: "assets/backgrounds/scene_workshop.png",
        hotspots: [
          { x: 31, y: 50, name: "Clock Pendulum Escapement", desc: "Scratches on the 20-lb chime weight matching high-tensile wire.", evId: "E03" },
          { x: 48, y: 88, name: "Apprentice's Tool Chest", desc: "Spool of high-tensile piano wire matching the bolt groove.", evId: "E04" }
        ]
      },
      {
        id: "SCENE_03",
        name: "Manor Parlor & Safe",
        bg: "assets/backgrounds/scene_parlour.png",
        hotspots: [
          { x: 58, y: 74, name: "Disinheritance Will Draft", desc: "Legal draft revoking Cornelius's inheritance and patent ownership.", evId: "E05" },
          { x: 82, y: 60, name: "Crossroads Omnibus Ticket", desc: "Ticket stub verifying Locksmith Miriam Black departed on the 8:30 PM bus.", evId: "E08" }
        ]
      }
    ],
    evidence: {
      "E01": { id: "E01", name: "Friction-Grooved Slide Bolt", cat: "MECHANICAL", rel: "CRITICAL PROOF", desc: "Shows tension wire pulled the bolt shut when the clock struck." },
      "E02": { id: "E02", name: "Ballpoint-Signed Suicide Note", cat: "DOCUMENT", rel: "DECISIVE EVIDENCE", desc: "Signed with modern ballpoint ink found in Cornelius's satchel." },
      "E03": { id: "E03", name: "Clockwork Chime Weight Scratches", cat: "PHYSICAL", rel: "SUPPORTING PROOF", desc: "Marks where wire was tied to the descending 9:00 PM weight." },
      "E04": { id: "E04", name: "Spool of Piano Wire", cat: "PHYSICAL", rel: "CRITICAL PROOF", desc: "Tensile wire from Cornelius's tool chest." },
      "E05": { id: "E05", name: "Disinheritance Will Draft", cat: "LEGAL", rel: "MOTIVE EVIDENCE", desc: "Revoked Cornelius's rights to the patent fortune." },
      "E08": { id: "E08", name: "Omnibus Ticket Stub", cat: "DOCUMENT", rel: "ELIMINATION EVIDENCE", desc: "Confirms Miriam departed on the 8:30 PM bus." },
      "E09": { id: "E09", name: "Alexandria Clockwork Blueprint", cat: "CONSPIRACY", rel: "HIDDEN SECRET", desc: "Schematics for a planetary gear decoder matching the Star of Alexandria cipher from Case #1." }
    },
    suspects: [
      {
        id: "S01", name: "Cornelius Thorne", role: "Nephew & Apprentice",
        charId: "cruz", age: 27,
        alibi: "I was drinking at the Black Bull Tavern from 8:30 PM to 9:45 PM. Ten patrons saw me when the shot allegedly went off!",
        motive: "Uncle was my mentor. I stood to inherit his horological fortune.",
        greeting: "My uncle took his own life, Detective! Why torture our grieving family?",
        tell: "Keeps checking his wristwatch; modern blue ballpoint pen clipped inside coat pocket.",
        secret: "Cornelius promised the syndicate his uncle's decoder blueprint in exchange for cancelling his gambling markers.",
        isCulprit: true,
        testimonies: [
          {
            text: "Uncle Thaddeus bolted his study from the inside and left a signed farewell note on his desk!",
            pressText: "Cornelius glances down at his coat pocket: 'Everyone knows he wrote his own farewell—why would anyone forge a signature?'",
            pressExpr: "nervous",
            contradictionEvIds: ["E02"]
          },
          {
            text: "I was drinking at the Black Bull Tavern from 8:30 PM to 9:45 PM when the fatal lock engaged!",
            pressText: "His jaw locks: 'Ten witnesses saw my pint glass on the bar! You cannot put me inside a bolted tower room at 9:00 PM!'",
            pressExpr: "angry",
            contradictionEvIds: ["E01"]
          }
        ],
        contradictions: {
          "E02": {
            isDecisive: true, cutIn: "OBJECTION!", title: "Ballpoint-Signed Suicide Note", expr: "broken", points: 50, heartRate: 164,
            res: "Cornelius blanches as you present the ballpoint ink spectroscopy:\n'Your uncle wrote ONLY in antique Prussian fountain ink! You signed this fake note with your ballpoint!'\nCornelius drops to his knees: 'He was cutting me out of the patent on Monday! I shot him at 8:15 and rigged piano wire from the bolt to the 9:00 PM clock chime weight so it locked itself while I drank openly at the tavern!'"
          },
          "E01": {
            isDecisive: true, cutIn: "TAKE THAT!", title: "Friction-Grooved Slide Bolt", expr: "broken", points: 45, heartRate: 158,
            res: "You slam down the bolt forensics: 'A friction groove and melted ice puddle beneath the brass bolt prove a taut wire pulled the lock shut at 9:00 PM!' Cornelius stammers in panic!"
          }
        },
        contradiction: {
          evId: "E02",
          res: "Cornelius blanches as you present the ballpoint ink analysis: 'Your uncle wrote only in antique Prussian fountain ink! You signed this note with your ballpoint!' Cornelius breaks down: 'He was disinheriting me on Monday! I rigged the wire to the clock weight so the door locked itself at 9:00 PM while I drank openly at the tavern!'"
        }
      },
      {
        id: "S02", name: "Miriam Black", role: "Master Locksmith",
        charId: "elena", age: 42,
        alibi: "I left the manor at 8:15 PM and caught the 8:30 PM omnibus at the crossroads.",
        motive: "We had royalties disputes, but dead men don't sign royalty checks.",
        greeting: "A slide bolt is child's play, Detective, but it can only be thrown from inside without a mechanism.",
        tell: "Hands calloused from locksmithing; keeps her stamped omnibus ticket handy.",
        secret: "Miriam knew Thaddeus was terrified the Obsidian Hourglass was tracking his astronomical decoder blueprints.",
        isCulprit: false,
        testimonies: [
          {
            text: "I left Thorne Manor right after 8:15 PM—nobody could mistake my 8:30 PM omnibus departure!",
            pressText: "Miriam taps her stamped ticket firmly: 'Check the turnpike timestamp if you doubt a locksmith's word.'",
            pressExpr: "annoyed",
            contradictionEvIds: ["E08"]
          }
        ],
        contradictions: {
          "E08": { isDecisive: true, cutIn: "HOLD IT!", title: "Omnibus Ticket Stub", expr: "thoughtful", points: 35, heartRate: 112, res: "Miriam presents her stamped fare: 'The omnibus conductor punched my ticket at 8:30 PM—thirty minutes before the 9:00 PM clock chime locked the room! Look at the clock mechanism instead!'" }
        },
        contradiction: { evId: "E08", res: "Miriam presents her ticket: 'The omnibus driver stamped my fare at 8:30 PM—before the 9:00 PM locked-room shot!'" }
      },
      {
        id: "W01", name: "Constable Higgins", role: "Village Officer (Witness)",
        charId: "higgins", age: 50,
        isWitness: true,
        testimony: "At 9:15 PM, we broke through the study window. The door bolt was thrown solid from inside, and a small puddle of water lay beneath the brass casing.",
        greeting: "Never seen a locked room like it, Inspector. Bolted solid from the inside.",
        tell: "Adjusts his monocle indignantly.",
        secret: "Higgins remembers finding melted ice cubes in the workshop wastebasket.",
        isCulprit: false
      }
    ],
    timeline: [
      { id: "T1", time: "08:00 PM", desc: "Locksmith Miriam Black finishes consulting with Thaddeus on door locks.", contradictory: false },
      { id: "T2", time: "08:15 PM", desc: "Murder occurs; Cornelius types fake note and loops wire through bolt into ice block on chime weight.", contradictory: false },
      { id: "T3", time: "08:30 PM", desc: "Miriam departs on the crossroads omnibus, verified by ticket.", contradictory: false },
      { id: "T4", time: "08:45 PM", desc: "Cornelius arrives at Black Bull Tavern, ordering drinks to fake presence.", contradictory: false },
      { id: "T5", time: "09:00 PM", desc: "Clock chimes 9:00; 20-lb weight drops, pulling deadbolt shut while Cornelius drinks at tavern (Rigged automated trigger!).", contradictory: true },
      { id: "T6", time: "09:15 PM", desc: "Constable Higgins forces window; finds melted puddle beneath bolt.", contradictory: false }
    ],
    deductions: [
      { id1: "E01", id2: "E03", title: "Automated Mechanical Lock", insight: "Tension wire linked the slide bolt to the clock's 9:00 PM chime weight." },
      { id1: "E02", id2: "E05", title: "Forged Suicide & Disinheritance", insight: "The ballpoint forged note and will draft expose Cornelius's panic over being cut off." },
      { id1: "E01", id2: "E09", title: "The Astronomical Decoder Link", insight: "Thorne's murder was orchestrated to steal the astronomical clockwork capable of resolving the Star of Alexandria cipher!" }
    ],
    eliminations: [
      { id: "S02", name: "Miriam Black", reason: "Eliminated: Ticket stub verifies departure on 8:30 PM omnibus." }
    ]
  },
  4: {
    id: "CASE-04",
    title: "Case #4 (Bonus): The Midnight Museum Heist",
    tagline: "Nizam's Royal Neelam ('Star of Alexandria') vanishes during a 4-minute blackout.",
    briefing: "At 1:15 AM inside Rowan Heritage Museum, the power cut out for exactly four minutes. When backup generators kicked in, the armored glass vault stood shattered and the 45-carat Star of Alexandria sapphire was stolen! No exterior doors were forced—the culprit is an insider.",
    culpritId: "S02", // Marcus Cruz
    decisiveEvidenceId: "E03", // Electronic Access Log Tape
    motiveKeyword: "DEBT",
    solution: "Night Guard Marcus Cruz owed £25,000 in gambling debts to the Obsidian Hourglass syndicate due at dawn. Cruz severed the fiber optic sensor, flipped the basement breaker at 1:14 AM, and dissolved the vault adhesive with stolen mineral spirits. To fake an alibi, he used Curator Vance's stolen spare badge at the North Wing reader at 1:15 AM—only three minutes after swiping the locked basement substation!",
    ambience: "clock",
    flow: {
      act1Clues: ['E01', 'E02', 'E06'],
      act2Clues: ['E03', 'E04', 'E08'],
      act3SceneClues: ['E05', 'E09', 'E07'],
      labClues: ['E01', 'E04'],
      labTargetName: 'Cut Fiber Optic Cable (E01)',
      scene2Label: 'the Basement Substation',
      scene3Label: 'Guard Locker Room',
      redHerringId: 'S01',
      redHerringIdx: 0,
      redHerringName: 'Curator Arthur Vance',
      redHerringProofHint: 'Present E03 Access Log Tape',
      culpritIdx: 1,
      culpritName: 'Marcus Cruz',
      culpritProofHint: 'Present E03 Server Access Tape',
      timelineHint: 'T5',
      act2Title: 'FOUR MINUTES OF DARKNESS',
      act2Quote: '"No door was forced—so the thief held a museum keycard."',
      act3Title: 'THE IMPOSSIBLE SPRINT',
      act3Quote: '"A server clock never forgets who stood at the breaker."',
      act4Title: 'THE OBSIDIAN RECKONING',
      act4Quote: '"Four cases. One crimson seal. Tonight the syndicate falls."'
    },
    scenes: [
      {
        id: "SCENE_01",
        name: "The Sapphire Display Vault",
        bg: "assets/backgrounds/scene_vault.png",
        hotspots: [
          { x: 50, y: 55, name: "Shattered Display Pedestal", desc: "Armored pedestal opened cleanly; the fiber optic tripwire was severed at a precision 45-degree angle.", evId: "E01" },
          { x: 49, y: 86, name: "Vault Marble Mud Traces", desc: "Dried riverbed mud flakes showing a size 10 cross-hatch combat boot print.", evId: "E02" },
          { x: 14, y: 72, name: "Forgotten Monogrammed Umbrella", desc: "A silk umbrella monogrammed 'C.S.' left beside a marble column during the earlier private tour.", evId: "E06" }
        ]
      },
      {
        id: "SCENE_02",
        name: "Basement Electrical Substation",
        bg: "assets/backgrounds/scene_substation.png",
        hotspots: [
          { x: 27, y: 54, name: "Security Access Terminal", desc: "Audit log tape showing Vance's stolen spare badge swiped Basement (1:12 AM) and North Wing (1:15 AM)!", evId: "E03" },
          { x: 58, y: 58, name: "Disposal Chute & Laundry Bin", desc: "An oily workshop rag soaked in pungent industrial mineral spirits.", evId: "E04" },
          { x: 89, y: 58, name: "Maintenance Chemical Logbook", desc: "Logbook signed by Elena Rostova at 10:00 PM reporting missing mineral spirits.", evId: "E08" }
        ]
      },
      {
        id: "SCENE_03",
        name: "Security Guard Locker Room",
        bg: "assets/backgrounds/scene_locker.png",
        hotspots: [
          { x: 37, y: 46, name: "Locker #4 (Marked: M. Cruz)", desc: "Threatening £25,000 Syndicate debt demand addressed to Marcus Cruz due Friday morning.", evId: "E05" },
          { x: 68, y: 54, name: "Curator's Mail Cubby", desc: "Insurance appraisal catalog stamped with the crimson Obsidian Hourglass mark!", evId: "E09" },
          { x: 28, y: 83, name: "Mud-Caked Tactical Boots", desc: "Size 10 cross-hatch combat boots tucked under the bench.", evId: "E07" }
        ]
      }
    ],
    evidence: {
      "E01": { id: "E01", name: "Cut Fiber Optic Cable", cat: "FORENSIC", rel: "SUPPORTING PROOF", desc: "Surgical 45-degree bypass cut requiring intimate familiarity with museum junction boxes." },
      "E02": { id: "E02", name: "Tactical Boot Mudprint", cat: "PHYSICAL", rel: "CONTRADICTION PROOF", desc: "Size 10 cross-hatch combat boot print in dried riverbed mud matching night guard boots." },
      "E03": { id: "E03", name: "Electronic Access Log Tape", cat: "DOCUMENT", rel: "DECISIVE EVIDENCE", desc: "Server tape showing Curator Vance's spare card opened Basement (1:12 AM) & North Wing (1:15 AM)—impossible travel!" },
      "E04": { id: "E04", name: "Solvent-Soaked Rag", cat: "CHEMICAL", rel: "SUPPORTING PROOF", desc: "Workshop cloth soaked in mineral spirits used to soften vault display sealant silently." },
      "E05": { id: "E05", name: "Syndicate Debt Ledger", cat: "DOCUMENT", rel: "MOTIVE EVIDENCE", desc: "Obsidian Hourglass debt demand forcing Cruz to settle £25,000 before Friday dawn." },
      "E06": { id: "E06", name: "Silk Monogrammed Umbrella", cat: "PHYSICAL", rel: "RED HERRING", desc: "Harmless umbrella left behind by Lady Catherine at 11:15 PM." },
      "E07": { id: "E07", name: "Muddy Guard Boots", cat: "PHYSICAL", rel: "SUPPORTING PROOF", desc: "Standard-issue tactical boots belonging to Guard Shift B under the locker bench." },
      "E08": { id: "E08", name: "Solvent Theft Log Sheet", cat: "DOCUMENT", rel: "ELIMINATION EVIDENCE", desc: "Elena Rostova's 10:00 PM report flagging stolen solvent hours before the blackout." },
      "E09": { id: "E09", name: "Obsidian Sapphire Cipher Note", cat: "CONSPIRACY", rel: "HIDDEN SECRET", desc: "Encrypted syndicate valuation sheet targeting the astronomical coordinates micro-etched on Nizam's Royal Neelam!" }
    },
    suspects: [
      {
        id: "S01", name: "Arthur Vance", role: "Head Museum Curator",
        charId: "vance", age: 58,
        alibi: "I was locked inside my third-floor office cataloging acquisitions from 11:30 PM until sirens rang.",
        motive: "I have devoted thirty years to heritage preservation, Detective.",
        greeting: "A cultural catastrophe! Please find the sapphire before it leaves London!",
        tell: "Adjusts spectacles nervously; third-floor office telemetry verifies he never left.",
        secret: "Vance noticed his spare backup keycard had been lifted from his unlocked desk drawer yesterday.",
        isCulprit: false,
        testimonies: [
          {
            text: "I locked myself inside my third-floor office at 11:30 PM—nobody saw me near the basement!",
            pressText: "Vance wipes his brow: 'My third-floor office door was bolted from within—yet somehow my spare badge key seems missing!'",
            pressExpr: "worried",
            contradictionEvIds: ["E03"]
          }
        ],
        contradictions: {
          "E03": { isDecisive: true, cutIn: "HOLD IT!", title: "Stolen Spare Keycard Exposed", expr: "surprised", points: 35, heartRate: 126, res: "Vance checks his drawer in horror: 'My spare keycard IS gone! Someone lifted it from my desk and swiped both the Basement at 1:12 AM and North Wing at 1:15 AM to fake an alibi!'" }
        },
        contradiction: { evId: "E03", res: "Vance checks his drawer in horror: 'My spare keycard! Someone stole it and swiped it in the basement and North Wing to frame me!'" }
      },
      {
        id: "S02", name: "Marcus Cruz", role: "Night Security Officer",
        charId: "cruz", age: 34,
        alibi: "I was patrolling the North Wing from 1:10 AM to 1:20 AM! My 1:15 AM card swipe proves I was nowhere near the vault or basement!",
        motive: "I am just an honest night guard working double shifts to pay bills.",
        greeting: "Evening, Inspector. Power dropped out of nowhere—must have been an external grid fault.",
        tell: "Mud flecks on trouser cuffs; avoids looking toward Locker #4.",
        secret: "The Obsidian Hourglass threatened Cruz's life over £25,000 in gambling markers unless he stole the sapphire cipher.",
        isCulprit: true,
        testimonies: [
          {
            text: "I was patrolling upstairs in the North Wing between 1:10 and 1:20 AM—my badge swipe proves it!",
            pressText: "Cruz shifts his boots defensively: 'Server logs don't lie, Inspector! Look at my 1:15 AM North Wing timestamp!'",
            pressExpr: "angry",
            contradictionEvIds: ["E03", "E02"]
          },
          {
            text: "An honest guard wouldn't know the first thing about black-market sapphire ciphers or Obsidian Hourglass debts!",
            pressText: "Cruz glares toward Locker #4: 'Leave my personal locker out of this! I work double shifts for honest pay!'",
            pressExpr: "nervous",
            contradictionEvIds: ["E05"]
          }
        ],
        contradictions: {
          "E03": {
            isDecisive: true, cutIn: "OBJECTION!", title: "Electronic Access Log Tape", expr: "broken", points: 50, heartRate: 170,
            res: "Cruz goes rigid as you thrust forward the server printout:\n'Vance's stolen spare card unlocked the Basement Substation at 1:12 AM—then clocked YOUR North Wing patrol route at 1:15 AM! No innocent guard could sprint three locked floors during a blackout!'\nCruz slumps into the chair: 'Dammit! The Syndicate gave me until dawn for twenty-five grand! I cut the power, swiped the badge on the run, and lifted the gem!'"
          },
          "E02": {
            isDecisive: false, cutIn: "HOLD IT!", title: "Tactical Boot Mudprint", expr: "nervous", points: 35, heartRate: 145,
            res: "Cruz pulls his boots back under his chair: 'A size 10 cross-hatch print?! Half the security staff wears standard tactical boots!'"
          },
          "E05": {
            isDecisive: false, cutIn: "TAKE THAT!", title: "Syndicate Debt Ledger", expr: "nervous", points: 35, heartRate: 152,
            res: "Cruz sweats profusely: 'Keep your voice down! Those people collect in blood—that still doesn't prove I cut the museum power!'"
          }
        },
        contradiction: {
          evId: "E03",
          res: "Cruz freezes as you present the access log: 'Vance's stolen badge opened the Basement at 1:12 AM and clocked your North Wing route at 1:15 AM!' Cruz confesses to the heist!"
        }
      },
      {
        id: "S03", name: "Elena Rostova", role: "Guest Art Restorer",
        charId: "elena", age: 36,
        alibi: "I was in the mezzanine restoration studio until 1:00 AM, then took tea in the break room.",
        motive: "My international career rests on safeguarding antiquities, not stealing them.",
        greeting: "Detective, a thief using stolen restoration solvents makes my stomach turn.",
        tell: "Calm, meticulous posture; oil paint stain on sleeve.",
        secret: "Elena logged the stolen mineral spirits can at 10:00 PM sharp.",
        isCulprit: false,
        contradiction: { evId: "E08", res: "Elena points firmly to the clipboard: 'I flagged the missing solvent at 10:00 PM—three hours before Cruz blacked out the grid!'" }
      },
      {
        id: "W01", name: "Old Bert", role: "Museum Night Janitor (Witness)",
        charId: "bert", age: 64,
        isWitness: true,
        testimony: "Right as the lights died at 1:14 AM, someone wearing heavy combat boots sprinted past the basement breaker room reeking of sharp chemical solvent!",
        greeting: "Something crooked went down in the cellar tonight, Inspector! Mark my words!",
        tell: "Grips his broom tightly, nodding emphatically.",
        secret: "Bert saw Cruz pocketing a spare brass keycard earlier during shift change.",
        isCulprit: false
      }
    ],
    timeline: [
      { id: "T1", time: "10:00 PM", desc: "Restorer Elena Rostova logs missing industrial solvent can in the maintenance book.", contradictory: false },
      { id: "T2", time: "11:15 PM", desc: "Patron Lady Catherine exits via main gatehouse; Curator Vance locks himself on 3rd floor.", contradictory: false },
      { id: "T3", time: "01:12 AM", desc: "Vance's stolen spare keycard unlocks Basement Substation door (minutes before blackout!).", contradictory: false },
      { id: "T4", time: "01:14 AM", desc: "Main circuit breaker thrown; Old Bert hears heavy combat boots sprinting past breaker room.", contradictory: false },
      { id: "T5", time: "01:15 AM", desc: "Cruz claims he was peacefully in North Wing, yet Vance's stolen badge swipes both Basement (1:12) and North Wing (1:15)!", contradictory: true },
      { id: "T6", time: "01:18 AM", desc: "Backup lights engage; Star of Alexandria vault found emptied.", contradictory: false }
    ],
    deductions: [
      { id1: "E01", id2: "E03", title: "Calculated Security Bypass", insight: "The clean 45-degree fiber cut and stolen keycard relay prove an insider staged both the blackout and his own alibi." },
      { id1: "E02", id2: "E05", title: "Guard Boots & Syndicate Coercion", insight: "The £25,000 Obsidian Hourglass debt forced Guard Cruz to enter the vault in tactical boots." },
      { id1: "E04", id2: "E08", title: "Premeditated Solvent Theft", insight: "The solvent-soaked rag matches the spirits Elena reported stolen at 10:00 PM." }
    ],
    eliminations: [
      { id: "S01", name: "Arthur Vance", reason: "Eliminated: Locked inside 3rd-floor office; his stolen spare keycard was used by Cruz." },
      { id: "S03", name: "Elena Rostova", reason: "Eliminated: Logged solvent theft at 10:00 PM and remained in mezzanine studio." }
    ]
  }
};

// =========================================================================
// 3. ACHIEVEMENTS SYSTEM
// =========================================================================
const ACHIEVEMENTS_LIST = [
  { id: "first_clue", icon: "🔍", title: "First Footprint", desc: "Discover your first piece of forensic evidence." },
  { id: "hidden_clue", icon: "👁️", title: "Keen Eye", desc: "Discover a secret Obsidian Hourglass conspiracy clue." },
  { id: "objection", icon: "⚡", title: "OBJECTION!", desc: "Shatter a suspect's false alibi with physical proof." },
  { id: "clue_deduction", icon: "🧵", title: "Master of Deductions", desc: "Connect two pieces of evidence on the Clue Board." },
  { id: "timeline_sleuth", icon: "⏳", title: "Chronological Precision", desc: "Isolate a timeline contradiction during reconstruction." },
  { id: "case_solved", icon: "⚖️", title: "Justice Delivered", desc: "Conclude any case with a Flawless Grade S verdict." },
  { id: "conspiracy", icon: "🏛️", title: "The Obsidian Hourglass", desc: "Unveil the overarching syndicate conspiracy." },
  { id: "master_sleuth", icon: "👑", title: "Flawless Detective", desc: "Solve all three cases with Master Sleuth Grade S." },
  { id: "forensic_chemist", icon: "🧪", title: "Forensic Alchemist", desc: "Execute a chemical, spectroscopy, or metallurgical assay in the Lab." },
  { id: "mind_palace_epiphany", icon: "🧠", title: "Cognitive Nexus", desc: "Synthesize a breakthrough Epiphany in the Mind Palace." }
];

class AchievementManager {
  constructor() {
    this.unlocked = new Set();
    this.load();
  }
  load() {
    try {
      const raw = localStorage.getItem('case_closed_achievements');
      if (raw) {
        this.unlocked = new Set(JSON.parse(raw));
      }
    } catch (e) {}
  }
  save() {
    try {
      localStorage.setItem('case_closed_achievements', JSON.stringify(Array.from(this.unlocked)));
    } catch (e) {}
  }
  unlock(achId, app) {
    if (!this.unlocked.has(achId)) {
      this.unlocked.add(achId);
      this.save();
      const ach = ACHIEVEMENTS_LIST.find(a => a.id === achId);
      if (ach && app) {
        app.audio.playHiddenClue();
        app.showToast(`🏆 TROPHY UNLOCKED: [${ach.title}] — ${ach.desc}`, 4500);
      }
    }
  }
  isUnlocked(achId) {
    return this.unlocked.has(achId);
  }
  has(achId) {
    return this.isUnlocked(achId);
  }
}

// =========================================================================
// 4. GAME STATE
// =========================================================================
class GameState {
  constructor() {
    this.caseNum = 1;
    this.act = 1;
    this.beat = 'study_inspect';
    this.freeMode = false;
    this.unlockedTools = new Set(['journal']);
    this.unlockedScenes = new Set(['SCENE_01']);
    this.statementIdx = 0;
    this.dialogueAuto = false;
    this.dialogueHistory = [];
    this.score = 100;
    this.energy = 100;
    this.discoveredEvidence = new Set();
    this.brokenAlibis = new Set();
    this.examinedHotspots = new Set();
    this.unlockedDeductions = new Set();
    this.timelineDiscovered = new Set();
    this.leads = [];
    this.activeSuspect = null;
    this.cluePin1 = null;
    this.cluePin2 = null;
    this.accusedSuspect = null;
    this.accusedEvidence = null;
    this.accusedMotive = null;
    this.settings = {
      reducedMotion: false,
      screenShake: true,
      textSpeed: 22
    };
    this.forensicReports = new Map();
    this.selectedForensicSpecimen = null;
    this.selectedForensicAssay = 'chemical';
    this.suspectHeartRates = { S01: 96, S02: 72, S03: 84, S04: 70 };
    this.mindPalacePin1 = null;
    this.mindPalacePin2 = null;
    this.forgedEpiphanies = new Set();
  }
}

// =========================================================================
// 5. MAIN WEB GAME APPLICATION
// =========================================================================
class WebGameApp {
  constructor() {
    this.audio = new AudioEngine();
    this.achievements = new AchievementManager();
    this.state = new GameState();
    this.dialogueQueue = [];
    this.currentDialogue = null;
    this.typewriterTimer = null;
    this.displayedChars = 0;
    this.currentSceneIdx = 0;

    this.ambientAnimId = null;
    this.rainDrops = [];

    this.initDOM();
    this.bindEvents();
    this.initAmbientCanvas();
    this.updateCampaignBadges();
    this.showScreen('menu-screen');
    this.audio.playBGM('menu');
  }

  initDOM() {
    this.bgEl = document.getElementById('scene-bg');
    this.portraitEl = document.getElementById('character-portrait');
    this.dialogueWrap = document.getElementById('dialogue-wrap');
    this.dialogueName = document.getElementById('dialogue-name');
    this.dialogueText = document.getElementById('dialogue-text');
    this.dialogueAdvance = document.getElementById('dialogue-advance');
    this.toastEl = document.getElementById('toast');
    this.objectionEl = document.getElementById('objection-banner');
    this.modalEl = document.getElementById('modal-overlay');
    this.modalContent = document.getElementById('modal-content');

    this.speedlinesEl = document.getElementById('speedlines-overlay');
    this.cutinEl = document.getElementById('anime-cutin');
    this.cutinImg = document.getElementById('cutin-img');
    this.cutinText = document.getElementById('cutin-text');

    this.settingsModal = document.getElementById('settings-modal');
    this.achievementsModal = document.getElementById('achievements-modal');
    this.clueCanvas = document.getElementById('clueboard-canvas');

    // Forensic Lab & Mind Palace & EKG DOM references
    this.ekgCanvas = document.getElementById('ekg-canvas');
    this.ekgCtx = this.ekgCanvas ? this.ekgCanvas.getContext('2d') : null;
    this.ekgAnimId = null;
    this.ekgPhase = 0;
    this.mindPalaceCanvas = document.getElementById('mindpalace-canvas');
    this.mindPalaceCtx = this.mindPalaceCanvas ? this.mindPalaceCanvas.getContext('2d') : null;
  }

  bindEvents() {
    // Menu buttons
    document.getElementById('btn-new-game').onclick = () => {
      this.audio.resume();
      this.showScreen('case-select-screen');
    };
    document.getElementById('btn-continue').onclick = () => {
      this.audio.resume();
      this.loadGame();
    };
    document.getElementById('btn-how-to-play').onclick = () => this.showScreen('how-to-play-screen');
    document.getElementById('btn-credits').onclick = () => this.showScreen('credits-screen');

    document.getElementById('btn-menu-achievements').onclick = () => this.openAchievements();
    document.getElementById('btn-menu-settings').onclick = () => this.openSettings();

    // HUD Quick Controls
    document.getElementById('btn-hud-audio').onclick = () => {
      const isMuted = this.audio.toggleMute();
      document.getElementById('btn-hud-audio').innerText = isMuted ? '🔇' : '🎵';
      this.showToast(isMuted ? "Audio Muted" : "Audio Active", 2000);
    };
    document.getElementById('btn-hud-journal').onclick = () => this.openJournal();
    document.getElementById('btn-hud-settings').onclick = () => this.openSettings();
    const fHud = document.getElementById('btn-hud-forensics');
    if (fHud) fHud.onclick = () => this.openForensicLab();
    const mHud = document.getElementById('btn-hud-mindpalace');
    if (mHud) mHud.onclick = () => this.openMindPalace();

    const fHub = document.getElementById('btn-hub-forensics');
    if (fHub) fHub.onclick = () => this.openForensicLab();
    const mHub = document.getElementById('btn-hub-mindpalace');
    if (mHub) mHub.onclick = () => this.openMindPalace();

    const fBack = document.getElementById('btn-forensics-back');
    if (fBack) fBack.onclick = () => this.openInvestigation();
    const mBack = document.getElementById('btn-mindpalace-back');
    if (mBack) mBack.onclick = () => this.openInvestigation();

    // Forensic assay selection
    document.querySelectorAll('.assay-card').forEach(card => {
      card.onclick = () => {
        document.querySelectorAll('.assay-card').forEach(c => c.classList.remove('active'));
        card.classList.add('active');
        this.state.selectedForensicAssay = card.dataset.assay;
      };
    });

    const runAssayBtn = document.getElementById('btn-run-assay');
    if (runAssayBtn) runAssayBtn.onclick = () => this.executeForensicAssay();

    const synthBtn = document.getElementById('btn-synthesize-epiphany');
    if (synthBtn) synthBtn.onclick = () => this.synthesizeMindEpiphany();

    // Case Selection
    document.getElementById('btn-case-1').onclick = () => this.startCase(1);
    document.getElementById('btn-case-2').onclick = () => this.startCase(2);
    document.getElementById('btn-case-3').onclick = () => this.startCase(3);
    const btnCase4 = document.getElementById('btn-case-4');
    if (btnCase4) btnCase4.onclick = () => this.startCase(4);
    document.getElementById('btn-case-back').onclick = () => {
      this.showScreen('menu-screen');
      this.audio.playBGM('menu');
    };

    // Navigation Back buttons
    document.getElementById('btn-htp-back').onclick = () => this.showScreen('menu-screen');
    document.getElementById('btn-credits-back').onclick = () => this.showScreen('menu-screen');

    // Dialogue click-to-advance & keyboard
    this.dialogueWrap.onclick = () => this.handleDialogueClick();
    document.addEventListener('keydown', (e) => {
      if (e.code === 'Space' || e.code === 'Enter') {
        if (this.modalEl.style.display !== 'none') {
          this.closeModal();
        } else if (this.dialogueWrap.style.display !== 'none') {
          this.handleDialogueClick();
        }
      }
    });

    // Hub Action Buttons & Guided Case File Drawer
    document.getElementById('btn-nav-interrogate').onclick = () => this.openInterrogation();
    document.getElementById('btn-nav-clueboard').onclick = () => this.openClueBoard();
    document.getElementById('btn-nav-timeline').onclick = () => this.openTimeline();
    document.getElementById('btn-nav-journal').onclick = () => this.openJournal();
    document.getElementById('btn-nav-accuse').onclick = () => this.openAccusation();
    document.getElementById('btn-hub-menu').onclick = () => {
      this.showScreen('menu-screen');
      this.audio.playBGM('menu');
    };
    document.getElementById('btn-hub-save').onclick = () => this.saveGame();
    document.getElementById('btn-hub-hint').onclick = () => this.requestHint();

    // Case File Drawer bindings
    const closeDrawer = () => {
      const dr = document.getElementById('casefile-drawer');
      if (dr) dr.classList.remove('open');
    };
    const btnCaseFile = document.getElementById('btn-hud-casefile');
    if (btnCaseFile) btnCaseFile.onclick = () => this.toggleCaseFileDrawer();
    const btnCloseDrawer = document.getElementById('btn-close-drawer');
    if (btnCloseDrawer) btnCloseDrawer.onclick = closeDrawer;

    const dTime = document.getElementById('btn-drawer-timeline');
    if (dTime) dTime.onclick = () => { closeDrawer(); this.openTimeline(); };
    const dClue = document.getElementById('btn-drawer-clueboard');
    if (dClue) dClue.onclick = () => { closeDrawer(); this.openClueBoard(); };
    const dInter = document.getElementById('btn-drawer-interrogate');
    if (dInter) dInter.onclick = () => { closeDrawer(); this.openInterrogation(); };
    const dSave = document.getElementById('btn-drawer-save');
    if (dSave) dSave.onclick = () => { this.saveGame(); closeDrawer(); };
    const dAch = document.getElementById('btn-drawer-achievements');
    if (dAch) dAch.onclick = () => { closeDrawer(); this.openAchievements(); };
    const dMenu = document.getElementById('btn-drawer-menu');
    if (dMenu) dMenu.onclick = () => { closeDrawer(); this.showScreen('menu-screen'); this.audio.playBGM('menu'); };
    const dFree = document.getElementById('btn-drawer-freemode');
    if (dFree) dFree.onclick = () => {
      this.state.freeMode = !this.state.freeMode;
      dFree.innerText = `🧭 Free Exploration: ${this.state.freeMode ? 'ON' : 'OFF'}`;
      this.renderGuidedHUD();
      if (document.getElementById('investigation-screen')?.classList.contains('active')) {
        this.renderSceneTabs();
      }
      this.showToast(this.state.freeMode ? 'Free Exploration Mode Enabled' : 'Guided Story Mode Active', 2500);
    };

    // Dialogue Mini Controls (AUTO / LOG / SKIP)
    const btnAuto = document.getElementById('btn-dlg-auto');
    if (btnAuto) btnAuto.onclick = () => {
      this.state.dialogueAuto = !this.state.dialogueAuto;
      btnAuto.classList.toggle('active', this.state.dialogueAuto);
      this.showToast(this.state.dialogueAuto ? 'Auto-Advance ON' : 'Auto-Advance OFF', 1600);
    };
    const btnLog = document.getElementById('btn-dlg-log');
    if (btnLog) btnLog.onclick = () => this.openDialogueLog();
    const btnCloseLog = document.getElementById('btn-close-log');
    if (btnCloseLog) btnCloseLog.onclick = () => { document.getElementById('dialogue-log-modal').style.display = 'none'; };
    const btnSkip = document.getElementById('btn-dlg-skip');
    if (btnSkip) btnSkip.onclick = () => this.skipDialogueQueue();

    // Hook Case File Drawer tool buttons to close drawer cleanly
    const fHudOld = document.getElementById('btn-hud-forensics');
    if (fHudOld) fHudOld.onclick = () => { closeDrawer(); this.openForensicLab(); };
    const mHudOld = document.getElementById('btn-hud-mindpalace');
    if (mHudOld) mHudOld.onclick = () => { closeDrawer(); this.openMindPalace(); };
    const jHudOld = document.getElementById('btn-hud-journal');
    if (jHudOld) jHudOld.onclick = () => { closeDrawer(); this.openJournal(); };
    const sHudOld = document.getElementById('btn-hud-settings');
    if (sHudOld) sHudOld.onclick = () => { closeDrawer(); this.openSettings(); };

    // Journal & Timeline Back
    document.getElementById('btn-journal-back').onclick = () => this.openInvestigation();
    document.getElementById('btn-timeline-back').onclick = () => this.openInvestigation();

    // Journal Navigation Tabs
    document.getElementById('tab-journal-dossiers').onclick = () => this.switchJournalTab('dossiers');
    document.getElementById('tab-journal-evidence').onclick = () => this.switchJournalTab('evidence');
    document.getElementById('tab-journal-leads').onclick = () => this.switchJournalTab('leads');

    // Settings Modal
    document.getElementById('btn-close-settings').onclick = () => this.closeSettings();
    document.getElementById('slider-master-vol').oninput = (e) => {
      const v = e.target.value / 100;
      this.audio.setMasterVolume(v);
      document.getElementById('val-master-vol').innerText = `${e.target.value}%`;
    };
    document.getElementById('slider-music-vol').oninput = (e) => {
      const v = e.target.value / 100;
      this.audio.setMusicVolume(v);
      document.getElementById('val-music-vol').innerText = `${e.target.value}%`;
    };
    document.getElementById('slider-sfx-vol').oninput = (e) => {
      const v = e.target.value / 100;
      this.audio.setSFXVolume(v);
      document.getElementById('val-sfx-vol').innerText = `${e.target.value}%`;
    };
    document.getElementById('slider-ambience-vol').oninput = (e) => {
      const v = e.target.value / 100;
      this.audio.setAmbienceVolume(v);
      document.getElementById('val-ambience-vol').innerText = `${e.target.value}%`;
    };
    document.getElementById('toggle-mute').onchange = (e) => {
      if (this.audio.isMuted !== e.target.checked) {
        this.audio.toggleMute();
      }
    };
    document.getElementById('toggle-screen-shake').onchange = (e) => {
      this.state.settings.screenShake = e.target.checked;
    };
    document.getElementById('toggle-reduced-motion').onchange = (e) => {
      this.state.settings.reducedMotion = e.target.checked;
      document.body.classList.toggle('reduced-motion', e.target.checked);
    };

    // Achievements Modal
    document.getElementById('btn-close-achievements').onclick = () => this.closeAchievements();

    // Epilogue buttons
    document.getElementById('btn-verdict-epilogue').onclick = () => this.openEpilogue();
    document.getElementById('btn-epilogue-menu').onclick = () => {
      this.showScreen('menu-screen');
      this.audio.playBGM('menu');
    };

    // Modal Close
    this.modalEl.onclick = () => this.closeModal();
  }

  // -------------------------------------------------------------
  // Ambient Canvas Graphics (Rain & Atmospheric Dust)
  // -------------------------------------------------------------
  initAmbientCanvas() {
    const canvas = document.getElementById('ambient-canvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const resize = () => {
      canvas.width = canvas.parentElement.clientWidth || 1280;
      canvas.height = canvas.parentElement.clientHeight || 720;
    };
    resize();
    window.addEventListener('resize', resize);

    this.rainDrops = [];
    for (let i = 0; i < 68; i++) {
      this.rainDrops.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        len: 12 + Math.random() * 18,
        speed: 10 + Math.random() * 12
      });
    }
    this.dustMotes = [];
    for (let i = 0; i < 24; i++) {
      this.dustMotes.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: 1.0 + Math.random() * 1.8,
        vx: (Math.random() - 0.5) * 0.4,
        vy: -0.15 - Math.random() * 0.35,
        alpha: 0.15 + Math.random() * 0.35
      });
    }

    const lightningEl = document.getElementById('lightning-overlay');
    const loop = () => {
      if (!this.state.settings.reducedMotion) {
        ctx.clearRect(0, 0, canvas.width, canvas.height);

        // Soft floating amber dust motes
        for (let m of this.dustMotes) {
          ctx.fillStyle = `rgba(244, 196, 66, ${m.alpha})`;
          ctx.beginPath();
          ctx.arc(m.x, m.y, m.r, 0, Math.PI * 2);
          ctx.fill();
          m.x += m.vx;
          m.y += m.vy;
          if (m.y < -5) m.y = canvas.height + 5;
          if (m.x < 0) m.x = canvas.width;
          if (m.x > canvas.width) m.x = 0;
        }

        // Rain streaks during stormy cases or menu
        const curCase = CASE_DATA[this.state.caseNum];
        const isRain = !curCase || curCase.ambience === 'rain' || document.getElementById('menu-screen')?.classList.contains('active');
        if (isRain) {
          ctx.strokeStyle = 'rgba(148, 163, 184, 0.22)';
          ctx.lineWidth = 1.2;
          ctx.beginPath();
          for (let drop of this.rainDrops) {
            ctx.moveTo(drop.x, drop.y);
            ctx.lineTo(drop.x - 3, drop.y + drop.len);
            drop.y += drop.speed;
            drop.x -= 1.5;
            if (drop.y > canvas.height) {
              drop.y = -drop.len;
              drop.x = Math.random() * canvas.width;
            }
          }
          ctx.stroke();

          // Subtle occasional thunderstorm flash
          if (lightningEl && Math.random() < 0.002) {
            lightningEl.classList.add('flash');
            setTimeout(() => lightningEl.classList.remove('flash'), 90);
          }
        }
      }
      this.ambientAnimId = requestAnimationFrame(loop);
    };
    loop();
  }

  showChapterBanner(sub, title, quote, onDone) {
    if (typeof quote === 'function') { onDone = quote; quote = ''; }
    const el = document.getElementById('chapter-overlay');
    if (!el || this.state.settings.reducedMotion) {
      if (onDone) onDone();
      return;
    }
    document.getElementById('chapter-sub').innerText = sub;
    document.getElementById('chapter-title').innerText = title;
    const qEl = document.getElementById('chapter-quote');
    if (qEl) qEl.innerText = quote || '';
    el.classList.add('active');
    setTimeout(() => {
      el.classList.remove('active');
      if (onDone) onDone();
    }, 1700);
  }

  toggleCaseFileDrawer() {
    const dr = document.getElementById('casefile-drawer');
    if (!dr) return;
    dr.classList.toggle('open');
    this.renderGuidedHUD();
  }

  openDialogueLog() {
    const list = document.getElementById('dialogue-log-list');
    const modal = document.getElementById('dialogue-log-modal');
    if (!list || !modal) return;
    list.innerHTML = '';
    const hist = this.state.dialogueHistory || [];
    if (hist.length === 0) {
      list.innerHTML = '<p style="color:var(--text-dim);">No dialogue recorded yet.</p>';
    } else {
      hist.slice(-30).forEach(entry => {
        const div = document.createElement('div');
        div.style.padding = '8px 12px';
        div.style.background = 'rgba(30,41,59,0.65)';
        div.style.borderLeft = '3px solid var(--gold)';
        div.style.borderRadius = '4px';
        div.innerHTML = `<strong style="color:var(--gold-light); font-size:0.85rem;">${entry.speaker}</strong><p style="color:#e2e8f0; font-size:0.9rem; margin-top:2px;">${entry.text}</p>`;
        list.appendChild(div);
      });
    }
    modal.style.display = 'flex';
  }

  skipDialogueQueue() {
    clearTimeout(this.typewriterTimer);
    this.typewriterTimer = null;
    clearTimeout(this._autoAdvanceTimer);
    let cb = this.currentDialogue ? this.currentDialogue.onFinish : null;
    while (this.dialogueQueue.length > 0) {
      const next = this.dialogueQueue.shift();
      if (next.onFinish) cb = next.onFinish;
    }
    this.hideDialogue();
    if (cb) cb();
  }

  updateCampaignBadges() {
    let solvedCases = [];
    try { solvedCases = JSON.parse(localStorage.getItem('case_closed_solved') || '[]'); } catch (e) {}
    const menuBadge = document.getElementById('menu-campaign-badge');
    if (menuBadge) {
      menuBadge.innerText = `Campaign Progress: ${solvedCases.length} / 4 Cases Mastered`;
    }
    for (let i = 1; i <= 4; i++) {
      const isSolved = solvedCases.includes(i);
      const b = document.getElementById(`case-badge-${i}`);
      if (b) {
        if (isSolved) {
          b.innerText = '✓ SOLVED • RANK S';
          b.classList.add('solved');
        } else {
          b.classList.remove('solved');
          b.innerText = i === 1 ? 'START HERE' : (i === 4 ? 'FINALE' : 'UNSOLVED');
        }
      }
      const arcNode = document.getElementById(`arc-node-${i}`);
      if (arcNode) arcNode.classList.toggle('solved', isSolved);
      const arcLine = document.getElementById(`arc-line-${i}`);
      if (arcLine) arcLine.classList.toggle('active', isSolved);
    }
    const arcLabel = document.getElementById('arc-progress-label');
    if (arcLabel) arcLabel.innerText = `${solvedCases.length} / 4 Cases Closed`;
    const epBtn = document.getElementById('btn-arc-epilogue');
    if (epBtn) {
      const unlocked = solvedCases.length >= 3;
      epBtn.disabled = !unlocked;
      epBtn.classList.toggle('unlocked', unlocked);
      epBtn.onclick = unlocked ? () => this.openEpilogue() : null;
    }
  }

  showToast(msg, duration = 3000) {
    this.toastEl.innerText = msg;
    this.toastEl.classList.add('show');
    clearTimeout(this._toastTimer);
    this._toastTimer = setTimeout(() => {
      this.toastEl.classList.remove('show');
    }, duration);
  }

  shakeScreen() {
    if (this.state.settings.reducedMotion || !this.state.settings.screenShake) return;
    const container = document.getElementById('game-container');
    container.classList.remove('shake');
    void container.offsetWidth; // Trigger reflow
    container.classList.add('shake');
    setTimeout(() => container.classList.remove('shake'), 450);
  }

  triggerAnimeCutIn(charId, text = "OBJECTION!") {
    this.cutinText.innerText = text;
    const imgName = charId === 'detective' ? 'detective_pointing' : `${charId}_angry`;
    this.cutinImg.style.backgroundImage = `url('assets/characters/${imgName}.png')`;
    this.speedlinesEl.classList.add('active');
    this.cutinEl.classList.add('active');
    this.shakeScreen();

    setTimeout(() => {
      this.cutinEl.classList.remove('active');
      this.speedlinesEl.classList.remove('active');
    }, 1400);
  }

  showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const target = document.getElementById(screenId);
    if (target) target.classList.add('active');

    // Backdrops
    if (screenId === 'interrogation-screen') {
      this.dialogueWrap.classList.add('shifted');
    } else {
      this.dialogueWrap.classList.remove('shifted');
    }
    if (['menu-screen', 'case-select-screen', 'how-to-play-screen', 'credits-screen'].includes(screenId)) {
      this.setBg('assets/backgrounds/main_menu.png');
      this.hidePortrait();
      this.hideDialogue();
      document.getElementById('hud-bar').style.display = 'none';
      if (screenId === 'menu-screen' || screenId === 'case-select-screen') {
        this.updateCampaignBadges();
      }
    } else {
      document.getElementById('hud-bar').style.display = 'flex';
    }
  }

  setBg(src) {
    this.bgEl.style.backgroundImage = `url('${src}')`;
  }

  showPortrait(charId, expression = 'neutral') {
    const src = `assets/characters/${charId}_${expression}.png`;
    this.portraitEl.src = src;
    this.portraitEl.style.display = 'block';
    this.portraitEl.classList.remove('animate-in');
    void this.portraitEl.offsetWidth;
    this.portraitEl.classList.add('animate-in');
  }

  hidePortrait() {
    this.portraitEl.style.display = 'none';
  }

  updateHUD() {
    const curCase = CASE_DATA[this.state.caseNum];
    document.getElementById('hud-case-title').innerText = curCase.title;
    document.getElementById('hud-score').innerText = `${this.state.score} pts`;
    document.getElementById('hud-energy-text').innerText = `Energy ${this.state.energy}/100`;
    document.getElementById('hud-energy-fill').style.width = `${Math.max(0, Math.min(100, this.state.energy))}%`;
    this.renderGuidedHUD();
  }

  getCurrentObjectiveText() {
    const curCase = CASE_DATA[this.state.caseNum];
    const disc = this.state.discoveredEvidence;
    const flow = curCase ? curCase.flow : null;
    if (!flow) return 'Inspect Crime Scene Hotspots';

    let b = this.state.beat;
    if (b === 'interrogate_evelyn') b = 'interrogate_redherring';
    if (b === 'interrogate_bell') b = 'interrogate_culprit';

    if (b === 'study_inspect') {
      const have = flow.act1Clues.filter(id => disc.has(id)).length;
      const scName = curCase.scenes[0]?.name || 'Scene 1';
      return have < flow.act1Clues.length
        ? `Examine ${scName} Hotspots (${have}/${flow.act1Clues.length})`
        : `Scene Clues Secured — Move to ${flow.scene2Label} →`;
    }
    if (b === 'parlour_inspect') {
      const have = flow.act2Clues.filter(id => disc.has(id)).length;
      return have < flow.act2Clues.length
        ? `Search ${flow.scene2Label} (${have}/${flow.act2Clues.length})`
        : `Analyze ${flow.labTargetName} in the Forensic Lab →`;
    }
    if (b === 'lab_test') {
      const labDone = (this.state.caseNum === 1) ? disc.has('E07') : this.state.unlockedScenes.has('SCENE_03');
      return labDone
        ? `Assay Complete! Search ${flow.scene3Label} →`
        : `Test ${flow.labTargetName} in the Forensic Lab`;
    }
    if (b === 'terrace_inspect') {
      const have = flow.act3SceneClues.filter(id => disc.has(id)).length;
      return have < flow.act3SceneClues.length
        ? `Investigate ${flow.scene3Label} (${have}/${flow.act3SceneClues.length})`
        : `All Room Evidence Logged! Connect Facts on Clue Board →`;
    }
    if (b === 'clueboard') {
      return this.state.unlockedDeductions.size >= 1
        ? `Theory Formed! Cross-Examine ${flow.redHerringName} →`
        : `Connect two clues on the Clue Board to form your theory`;
    }
    if (b === 'interrogate_redherring') {
      return this.state.brokenAlibis.has(flow.redHerringId)
        ? `${flow.redHerringName} Cleared! Reconstruct the Crime Timeline →`
        : `Press & Clear ${flow.redHerringName} (${flow.redHerringProofHint})`;
    }
    if (b === 'timeline') {
      const timeDone = (this.state.caseNum === 1) ? disc.has('E08') : (this.state.timelineDiscovered.size > 0);
      return timeDone
        ? `Timeline Locked! Expose ${flow.culpritName} in Interrogation →`
        : `Pinpoint Timestamp ${flow.timelineHint} on the Crime Timeline`;
    }
    if (b === 'interrogate_culprit') {
      return this.state.brokenAlibis.has(curCase.culpritId)
        ? `${flow.culpritName} Shattered! Enter High Magistrate's Court →`
        : `Expose ${flow.culpritName}'s Lie (${flow.culpritProofHint})`;
    }
    return `Deliver Final Verdict in Court!`;
  }

  renderGuidedHUD() {
    const curCase = CASE_DATA[this.state.caseNum];
    if (!curCase) return;

    const actBadge = document.getElementById('hud-act-badge');
    const objText = document.getElementById('hud-objective-text');
    const legacyNav = document.getElementById('legacy-nav-bar');
    const guidedBtn = document.getElementById('btn-guided-next');
    const dEv = document.getElementById('drawer-ev-count');
    const dObj = document.getElementById('drawer-obj-text');
    const dFree = document.getElementById('btn-drawer-freemode');

    const obj = this.getCurrentObjectiveText();
    if (actBadge) actBadge.innerText = `EP ${this.state.caseNum} • ACT ${this.state.act}`;
    if (objText) objText.innerText = obj;
    if (dObj) dObj.innerText = obj;
    if (dEv) dEv.innerText = `${this.state.discoveredEvidence.size} / ${Object.keys(curCase.evidence).length}`;
    if (dFree) dFree.innerText = `🧭 Free Exploration: ${this.state.freeMode ? 'ON' : 'OFF'}`;

    if (legacyNav) {
      legacyNav.style.display = this.state.freeMode ? 'flex' : 'none';
    }

    // Sync Drawer Unlocked Visual States
    const unlockMap = {
      'btn-hud-journal': 'journal',
      'btn-hud-forensics': 'lab',
      'btn-drawer-clueboard': 'clueboard',
      'btn-hud-mindpalace': 'clueboard',
      'btn-drawer-interrogate': 'interrogate',
      'btn-drawer-timeline': 'timeline'
    };
    Object.entries(unlockMap).forEach(([id, tool]) => {
      const btn = document.getElementById(id);
      if (btn) {
        const isUn = this.state.freeMode || this.state.unlockedTools.has(tool);
        btn.classList.toggle('locked-tool', !isUn);
      }
    });

    if (!guidedBtn) return;
    guidedBtn.style.display = 'none';
    guidedBtn.onclick = null;

    const disc = this.state.discoveredEvidence;
    const flow = curCase.flow;
    if (flow && !this.state.freeMode) {
      let b = this.state.beat;
      if (b === 'interrogate_evelyn') b = 'interrogate_redherring';
      if (b === 'interrogate_bell') b = 'interrogate_culprit';

      const labDone = (this.state.caseNum === 1) ? disc.has('E07') : this.state.unlockedScenes.has('SCENE_03');
      const timeDone = (this.state.caseNum === 1) ? disc.has('E08') : (this.state.timelineDiscovered.size > 0);

      if (b === 'study_inspect' && flow.act1Clues.every(id => disc.has(id))) {
        this.setGuidedCTA(`Move to ${flow.scene2Label} →`, () => this.advanceToAct2());
      } else if (b === 'parlour_inspect' && flow.act2Clues.every(id => disc.has(id))) {
        this.state.unlockedTools.add('lab');
        this.setGuidedCTA(`⚡ Analyze ${flow.labTargetName} in Lab →`, () => { this.state.beat = 'lab_test'; this.openForensicLab(); });
      } else if (b === 'lab_test' && labDone) {
        this.state.unlockedScenes.add('SCENE_03');
        this.setGuidedCTA(`🔍 Search ${flow.scene3Label} →`, () => { this.state.beat = 'terrace_inspect'; this.currentSceneIdx = 2; this.openInvestigation(); });
      } else if (b === 'terrace_inspect' && flow.act3SceneClues.every(id => disc.has(id))) {
        this.state.unlockedTools.add('clueboard');
        this.setGuidedCTA('🧵 Connect Clues on Clue Board →', () => { this.state.beat = 'clueboard'; this.openClueBoard(); });
      } else if (b === 'clueboard' && this.state.unlockedDeductions.size >= 1) {
        this.state.unlockedTools.add('interrogate');
        this.setGuidedCTA(`🗣️ Confront ${flow.redHerringName} →`, () => {
          this.state.beat = 'interrogate_redherring';
          this.state.act = 3;
          this.showChapterBanner(`EPISODE ${this.state.caseNum} • ACT III`, flow.act3Title, flow.act3Quote, () => {
            this.state.activeSuspect = curCase.suspects[flow.redHerringIdx];
            this.openInterrogation();
          });
        });
      } else if (b === 'interrogate_redherring' && this.state.brokenAlibis.has(flow.redHerringId)) {
        this.state.unlockedTools.add('timeline');
        this.setGuidedCTA('⏳ Reconstruct Crime Timeline →', () => { this.state.beat = 'timeline'; this.openTimeline(); });
      } else if (b === 'timeline' && timeDone) {
        this.setGuidedCTA(`⚡ Expose ${flow.culpritName} →`, () => {
          this.state.beat = 'interrogate_culprit';
          this.state.activeSuspect = curCase.suspects[flow.culpritIdx];
          this.openInterrogation();
        });
      } else if (b === 'interrogate_culprit' && this.state.brokenAlibis.has(curCase.culpritId)) {
        this.state.unlockedTools.add('courtroom');
        this.setGuidedCTA(`⚖️ Enter Courtroom (Indict ${flow.culpritName}!) →`, () => {
          this.state.beat = 'courtroom';
          this.state.act = 4;
          this.showChapterBanner(`EPISODE ${this.state.caseNum} • ACT IV`, flow.act4Title, flow.act4Quote, () => this.openAccusation());
        });
      }
    } else {
      const culpritBroken = this.state.brokenAlibis.has(curCase.culpritId);
      if (culpritBroken) {
        this.setGuidedCTA('⚖️ Enter Courtroom (Accuse!) →', () => this.openAccusation());
      } else if (disc.size >= 3) {
        this.setGuidedCTA('🗣️ Cross-Examine Suspects →', () => this.openInterrogation());
      }
    }
  }

  setGuidedCTA(label, callback) {
    const guidedBtn = document.getElementById('btn-guided-next');
    if (!guidedBtn) return;
    guidedBtn.innerText = label;
    guidedBtn.style.display = 'inline-flex';
    guidedBtn.onclick = callback;
  }

  advanceToAct2() {
    const curCase = CASE_DATA[this.state.caseNum];
    const flow = curCase.flow;
    this.state.act = 2;
    this.state.beat = 'parlour_inspect';
    this.state.unlockedScenes.add('SCENE_02');
    this.state.unlockedTools.add('lab');
    this.currentSceneIdx = 1;
    this.showChapterBanner(`EPISODE ${this.state.caseNum} • ACT II`, flow.act2Title, flow.act2Quote, () => {
      this.openInvestigation();
      if (this.state.caseNum === 1) {
        this.startDialogue([
          { speaker: "Butler James Higgins", charId: "higgins", expr: "nervous", text: "Detective... please keep your voice down. At 11:25 PM I saw Lady Evelyn slip out of the Study clutching her shawl—and seconds later she burned papers in this very Parlour hearth!" },
          { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "Let us inspect that fireplace grate and the sideboard bar cart right now." }
        ]);
      } else if (this.state.caseNum === 2) {
        this.startDialogue([
          { speaker: "Conductor Morris", charId: "bert", expr: "earnest", text: "The Galley Pantry is sealed since 11:38 PM, Inspector! Check the Service Clipboard—my chamomile tea left the galley completely pure!" },
          { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "Then poison was slipped in at Compartment 4-A's door. Inspect the Galley records and check the teacup in our Forensic Lab!" }
        ]);
      } else if (this.state.caseNum === 3) {
        this.startDialogue([
          { speaker: "Constable Higgins", charId: "higgins", expr: "earnest", text: "Look at the eight-foot Grandfather Clock outside the Study, Inspector—its pendulum struck nine minutes before we forced that bolted door!" },
          { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "Inspect the chime escapement reel and tool chest, then run spectroscopy on Thorne's ballpoint note!" }
        ]);
      } else {
        this.startDialogue([
          { speaker: "Old Bert", charId: "bert", expr: "worried", text: "Down here in the Basement Substation, Inspector! At 1:14 AM heavy combat boots sprinted right past the main breaker!" },
          { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "Audit the Security Access Terminal and chemical disposal bin—every stolen Obsidian Hourglass minute is recorded here." }
        ]);
      }
    });
  }

  startCase(num) {
    this.state = new GameState();
    this.state.caseNum = num;
    this.state.act = 1;
    this.state.beat = 'study_inspect';
    this.state.unlockedScenes = new Set(['SCENE_01']);
    this.state.unlockedTools = new Set(['journal']);
    this.currentSceneIdx = 0;
    this.showScreen('briefing-screen');
    this.setBg('assets/backgrounds/briefing_room.png');
    this.showPortrait('detective', 'thinking');

    const curCase = CASE_DATA[num];
    this.audio.playBGM('investigation');
    this.audio.startAmbience(curCase.ambience || 'rain');

    let script = [];
    if (num === 1) {
      script = [
        { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "Some houses are built to shelter their inhabitants. Sterling Manor was built to hide their sins..." },
        { speaker: "Butler James Higgins", charId: "higgins", expr: "worried", text: "Thank heaven you reached the gates, Detective! Lord Alistair collapsed dead in the locked Study—scarcely ten minutes after Mr. Croft threatened him!" },
        { speaker: "Vincent Croft", charId: "croft", expr: "angry", text: "Mind your tongue, old man! Raising my voice at eleven o'clock isn't murder—I walked out the front portico before the rain hit!" },
        { speaker: "Lady Evelyn Sterling", charId: "sterling", expr: "neutral", text: "Spare us your theatrics, Vincent. Let Scotland Yard inspect the Study before anyone 'misplaces' the truth." },
        { speaker: "Dr. Arthur Bell", charId: "bell", expr: "earnest", text: "I drove up from the village at 11:45 PM, bone dry. Tragically, Alistair's weak heart gave out—no need for a police spectacle..." },
        { speaker: "Detective Sherlock", charId: "detective", expr: "pointing", text: "A convenient cardiac arrest during an argument—and a doctor eager to skip an autopsy? Three clues await inside that Study. Nobody leaves!",
          onFinish: () => this.showChapterBanner("EPISODE 1 • ACT I", "THE STORM AT STERLING MANOR", '"Every locked door hides someone who wanted the key."', () => this.openInvestigation()) }
      ];
    } else if (num === 2) {
      script = [
        { speaker: "Conductor Morris", charId: "bert", expr: "earnest", text: "Inspector! We barred all carriage vestibules the instant Victor Sterling collapsed in Compartment 4-A! Zero stops between Wyvern and Glenridge!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "Dr. Bell warned us of the Obsidian Hourglass courier aboard this Midnight Express... Bitter almonds in his tea, and gold eagle cufflinks at 11:40 PM?" },
        { speaker: "Julian Gray", charId: "cruz", expr: "nervous", text: "Mr. Sterling was like a father to me! Why would anyone aboard Carriage #4 poison him?!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "pointing", text: "Carriage #4 is sealed by steel rails and darkness. Inspect Compartment 4-A first to unmask the courier!",
          onFinish: () => this.showChapterBanner("EPISODE 2 • ACT I", "THE LAST TRAIN MYSTERY", '"No stops until Glenridge—the killer is riding with us."', () => this.openInvestigation()) }
      ];
    } else if (num === 3) {
      script = [
        { speaker: "Constable Higgins", charId: "higgins", expr: "earnest", text: "Inspector, we had to ram down the heavy oak door! The interior brass slide bolt was thrown solid—it looks like an open-and-shut suicide!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "A puddle of melted ice beneath a locked interior bolt, a grandfather clock chiming at nine, and a modern ballpoint signature on an antiquarian's note?" },
        { speaker: "Cornelius Thorne", charId: "cruz", expr: "neutral", text: "I was drinking at the Black Bull Tavern with ten witnesses! How could anyone murder a man inside a bolted room?!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "pointing", text: "Every locked room is a horological riddle. Begin inside the Bolted Study!",
          onFinish: () => this.showChapterBanner("EPISODE 3 • ACT I", "THE LOCKED ROOM INCIDENT", '"Time itself can be rigged to pull a trigger."', () => this.openInvestigation()) }
      ];
    } else {
      script = [
        { speaker: "Curator Arthur Vance", charId: "vance", expr: "worried", text: "Disaster, Detective! At 1:15 AM, Rowan Heritage Museum blacked out for four minutes—and the 45-carat Star of Alexandria vanished!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "Every Obsidian Hourglass thread leads here: no forced doors, a surgical 45-degree fiber cut, and a basement breaker flipped from within..." },
        { speaker: "Marcus Cruz", charId: "cruz", expr: "neutral", text: "Don't look at me, Inspector—my 1:15 AM North Wing badge swipe proves I was patrolling upstairs!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "pointing", text: "Server telemetry never lies. Inspect the Sapphire Display Vault first to dismantle the Syndicate!",
          onFinish: () => this.showChapterBanner("EPISODE 4 • ACT I", "THE MIDNIGHT MUSEUM HEIST", '"Four cases. One crimson seal. Tonight it ends."', () => this.openInvestigation()) }
      ];
    }

    this.startDialogue(script);
  }

  startDialogue(entries) {
    this.dialogueQueue = [...entries];
    this.dialogueWrap.style.display = 'block';
    this.nextDialogue();
  }

  nextDialogue() {
    clearTimeout(this.typewriterTimer);
    clearTimeout(this._autoAdvanceTimer);
    this.typewriterTimer = null;

    if (this.dialogueQueue.length === 0) {
      this.hideDialogue();
      return;
    }
    this.currentDialogue = this.dialogueQueue.shift();
    this.dialogueName.innerText = this.currentDialogue.speaker || "Investigator";
    if (this.currentDialogue.charId) {
      this.showPortrait(this.currentDialogue.charId, this.currentDialogue.expr || 'neutral');
    }
    if (this.state && Array.isArray(this.state.dialogueHistory)) {
      this.state.dialogueHistory.push({
        speaker: this.currentDialogue.speaker || "Investigator",
        text: this.currentDialogue.text
      });
    }

    this.displayedChars = 0;
    this.dialogueText.innerText = '';
    this.dialogueAdvance.style.display = 'none';

    const fullText = this.currentDialogue.text;
    const stepType = () => {
      if (this.displayedChars < fullText.length) {
        this.displayedChars++;
        const ch = fullText[this.displayedChars - 1];
        this.dialogueText.innerText = fullText.slice(0, this.displayedChars);
        if (this.displayedChars % 2 === 0) {
          this.audio.playTypewriter();
        }
        let delay = this.state.settings.textSpeed || 20;
        if (ch === ',') delay = 95;
        else if (ch === '.' || ch === '!' || ch === '?' || ch === '—') delay = 190;
        this.typewriterTimer = setTimeout(stepType, delay);
      } else {
        this.typewriterTimer = null;
        this.dialogueAdvance.style.display = 'block';
        if (this.currentDialogue.onFinish) {
          this.currentDialogue.onFinish();
        } else if (this.state.dialogueAuto) {
          this._autoAdvanceTimer = setTimeout(() => this.nextDialogue(), 1450);
        }
      }
    };
    this.typewriterTimer = setTimeout(stepType, this.state.settings.textSpeed || 20);
  }

  handleDialogueClick() {
    clearTimeout(this._autoAdvanceTimer);
    if (this.typewriterTimer) {
      clearTimeout(this.typewriterTimer);
      this.typewriterTimer = null;
      this.dialogueText.innerText = this.currentDialogue.text;
      this.dialogueAdvance.style.display = 'block';
      if (this.currentDialogue.onFinish) {
        this.currentDialogue.onFinish();
      }
    } else {
      this.nextDialogue();
    }
  }

  hideDialogue() {
    this.dialogueWrap.style.display = 'none';
    clearTimeout(this.typewriterTimer);
    clearTimeout(this._autoAdvanceTimer);
    this.typewriterTimer = null;
  }

  // -------------------------------------------------------------
  // Crime Scene Investigation & Hotspots
  // -------------------------------------------------------------
  openInvestigation() {
    this.hideDialogue();
    this.hidePortrait();
    this.showScreen('investigation-screen');
    this.updateHUD();
    this.renderSceneTabs();
    this.renderCurrentScene();
    this.updateObjectiveCompass();
  }

  updateObjectiveCompass() {
    const el = document.getElementById('objective-compass-text');
    if (!el) return;
    const curCase = CASE_DATA[this.state.caseNum];
    const discCount = this.state.discoveredEvidence.size;
    const totalEv = Object.keys(curCase.evidence).length;
    const culpritBroken = this.state.brokenAlibis.has(curCase.culpritId);

    if (discCount < 3) {
      el.innerText = `🔍 Explore pulsing hotspots across rooms (${discCount}/${totalEv} clues found) — Inspect crime scenes!`;
    } else if (!culpritBroken) {
      el.innerText = `🕵️ ${discCount}/${totalEv} Clues Found • Next: Open 'Interrogate', question suspects & click 'CONFRONT CONTRADICTION'!`;
    } else if (this.state.unlockedDeductions.size === 0) {
      el.innerText = `🧵 Alibi Broken! Next: Link clues on 'Clue Board' / 'Mind Palace', or click 'Accuse!' for Final Indictment!`;
    } else {
      el.innerText = `⚖️ Case Ready! (${discCount}/${totalEv} Clues, ${this.state.unlockedDeductions.size} Deductions) • Click 'Accuse!' to indict the culprit!`;
    }
  }

  renderSceneTabs() {
    const curCase = CASE_DATA[this.state.caseNum];
    const container = document.getElementById('scene-tabs');
    container.innerHTML = '';
    curCase.scenes.forEach((sc, idx) => {
      if (!this.state.freeMode && !this.state.unlockedScenes.has(sc.id)) {
        return; // Keep locked rooms hidden until the story naturally leads there
      }
      const btn = document.createElement('button');
      const totalHs = sc.hotspots.length;
      const doneHs = sc.hotspots.filter((_, hIdx) => this.state.examinedHotspots.has(`${sc.id}_${hIdx}`)).length;
      btn.className = `btn ${idx === this.currentSceneIdx ? 'btn-primary' : ''}`;
      btn.innerText = `${sc.name} (${doneHs}/${totalHs})`;
      btn.onclick = () => {
        this.currentSceneIdx = idx;
        this.renderSceneTabs();
        this.renderCurrentScene();
      };
      container.appendChild(btn);
    });
  }

  renderCurrentScene() {
    const curCase = CASE_DATA[this.state.caseNum];
    const scene = curCase.scenes[this.currentSceneIdx];
    this.setBg(scene.bg);

    const hotspotContainer = document.getElementById('hotspots-layer');
    hotspotContainer.innerHTML = '';

    scene.hotspots.forEach((hs, idx) => {
      const key = `${scene.id}_${idx}`;
      const isExamined = this.state.examinedHotspots.has(key);

      const el = document.createElement('div');
      el.className = 'hotspot-node';
      el.style.left = `${hs.x}%`;
      el.style.top = `${hs.y}%`;

      el.innerHTML = `
        <div class="hotspot-ring ${isExamined ? 'examined' : ''}"></div>
        <div class="hotspot-core ${isExamined ? 'examined' : ''}"></div>
        <div class="hotspot-tooltip">${hs.name} ${isExamined ? '[EXAMINED]' : ''}</div>
      `;

      el.onclick = () => this.examineHotspot(scene, hs, key);
      hotspotContainer.appendChild(el);
    });
  }

  examineHotspot(scene, hs, key) {
    this.state.examinedHotspots.add(key);
    this.renderSceneTabs();
    this.renderCurrentScene();
    this.updateObjectiveCompass();

    if (hs.evId) {
      const isNew = !this.state.discoveredEvidence.has(hs.evId);
      this.state.discoveredEvidence.add(hs.evId);
      const ev = CASE_DATA[this.state.caseNum].evidence[hs.evId];

      if (isNew && ev) {
        if (ev.cat === 'CONSPIRACY') {
          this.audio.playHiddenClue();
          this.achievements.unlock('hidden_clue', this);
        } else {
          this.audio.playChime();
          this.achievements.unlock('first_clue', this);
        }

        this.state.score += 25;
        this.state.energy = Math.max(0, this.state.energy - 10);
        this.state.leads.push(`Discovered [${ev.id}] ${ev.name} at ${scene.name}`);
        this.updateHUD();

        this.openEvidenceModal(ev);
      } else {
        this.showToast(`Already documented: ${ev ? ev.name : hs.evId}`);
      }
    } else {
      this.showToast(`Inspected: ${hs.desc}`);
    }
  }

  openEvidenceModal(ev) {
    this.modalContent.innerHTML = `
      <h3 style="color:var(--gold); font-size:1.1rem; margin-bottom:10px;">[FORENSIC EVIDENCE SECURED]</h3>
      <h1 style="color:#fff; font-size:1.6rem; margin-bottom:8px;">${ev.id} — ${ev.name}</h1>
      <p style="color:var(--cyan); font-size:0.9rem; margin-bottom:18px;">Category: ${ev.cat} | Relevance: ${ev.rel}</p>
      <p style="line-height:1.6; font-size:1.05rem; margin-bottom:24px; color:#cbd5e1;">${ev.desc}</p>
      <button class="btn btn-primary" onclick="window.gameApp.closeModal()">Continue Investigation >></button>
    `;
    this.modalEl.style.display = 'flex';
  }

  closeModal() {
    this.modalEl.style.display = 'none';
    this.renderGuidedHUD();
  }

  // -------------------------------------------------------------
  // Interrogation Screen
  // -------------------------------------------------------------
  openInterrogation() {
    this.showScreen('interrogation-screen');
    this.setBg('assets/backgrounds/interrogation_room.png');
    this.updateHUD();
    this.audio.playBGM('tension');

    const curCase = CASE_DATA[this.state.caseNum];
    const listEl = document.getElementById('suspect-list');
    listEl.innerHTML = '';

    curCase.suspects.forEach(s => {
      const btn = document.createElement('button');
      btn.className = `btn ${this.state.activeSuspect && this.state.activeSuspect.id === s.id ? 'btn-primary' : ''}`;
      btn.style.width = '100%';
      btn.style.marginBottom = '10px';
      btn.innerText = `${s.name} (${s.role})`;
      btn.onclick = () => this.selectSuspect(s);
      listEl.appendChild(btn);
    });

    if (!this.state.activeSuspect && curCase.suspects.length > 0) {
      this.selectSuspect(curCase.suspects[0]);
    } else if (this.state.activeSuspect) {
      this.selectSuspect(this.state.activeSuspect);
    }
  }

  selectSuspect(s) {
    const switched = (!this.state.activeSuspect || this.state.activeSuspect.id !== s.id);
    if (switched) this.state.statementIdx = 0;
    this.state.activeSuspect = s;
    const isBroken = this.state.brokenAlibis.has(s.id);
    this.showPortrait(s.charId, isBroken ? 'broken' : 'neutral');
    this.updateEKGForSuspect(s);

    const actionsEl = document.getElementById('interrogate-actions');
    const pagerEl = document.getElementById('testimony-pager');
    actionsEl.innerHTML = '';

    if (s.isWitness) {
      if (pagerEl) pagerEl.style.display = 'none';
      const b = document.createElement('button');
      b.className = 'btn btn-primary';
      b.innerText = 'Request Sworn Testimony';
      b.onclick = () => {
        this.showPortrait(s.charId, 'earnest');
        this.startDialogue([{ speaker: s.name, charId: s.charId, expr: 'earnest', text: s.testimony }]);
      };
      actionsEl.appendChild(b);
      this.startDialogue([{ speaker: s.name, charId: s.charId, expr: 'neutral', text: s.greeting }]);
      return;
    }

    const stmts = (s.testimonies && s.testimonies.length > 0)
      ? s.testimonies
      : [
          { text: s.alibi, pressText: `${s.name} repeats tensely: "${s.alibi}" (Tell: ${s.tell || s.secret || 'Pulse accelerating'})`, pressExpr: 'nervous' },
          { text: s.motive, pressText: `${s.name} bristles defensively: "${s.motive}"`, pressExpr: 'angry' }
        ];

    if (this.state.statementIdx >= stmts.length) this.state.statementIdx = 0;
    const curStmt = stmts[this.state.statementIdx];

    if (pagerEl) {
      pagerEl.style.display = 'flex';
      document.getElementById('stmt-counter').innerText = `Statement ${this.state.statementIdx + 1} / ${stmts.length}`;
      document.getElementById('btn-stmt-prev').onclick = () => {
        this.state.statementIdx = (this.state.statementIdx - 1 + stmts.length) % stmts.length;
        this.selectSuspect(s);
      };
      document.getElementById('btn-stmt-next').onclick = () => {
        this.state.statementIdx = (this.state.statementIdx + 1) % stmts.length;
        this.selectSuspect(s);
      };
    }

    // 1. Press Current Statement
    const bPress = document.createElement('button');
    bPress.className = 'btn';
    bPress.innerText = '🔍 Press Statement';
    bPress.onclick = () => {
      this.audio.playTypewriter();
      this.state.suspectHeartRates[s.id] = Math.min(142, (this.state.suspectHeartRates[s.id] || 82) + 12);
      this.updateEKGForSuspect(s);
      const expr = curStmt.pressExpr || 'nervous';
      this.showPortrait(s.charId, expr);
      this.startDialogue([{ speaker: s.name, charId: s.charId, expr, text: curStmt.pressText || curStmt.text }]);
    };
    actionsEl.appendChild(bPress);

    // 2. Ask Motive
    const bMotive = document.createElement('button');
    bMotive.className = 'btn';
    bMotive.innerText = 'Inquire Motive';
    bMotive.onclick = () => {
      this.showPortrait(s.charId, 'nervous');
      this.startDialogue([{ speaker: s.name, charId: s.charId, expr: 'nervous', text: s.motive }]);
    };
    actionsEl.appendChild(bMotive);

    // 3. Present Proof!
    const bConfront = document.createElement('button');
    bConfront.className = 'btn btn-danger';
    bConfront.innerText = '⚡ PRESENT PROOF!';
    bConfront.onclick = () => this.openContradictionScreen(s);
    actionsEl.appendChild(bConfront);

    this.startDialogue([{
      speaker: `${s.name} (Testimony ${this.state.statementIdx + 1}/${stmts.length})`,
      charId: s.charId,
      expr: isBroken ? 'broken' : 'neutral',
      text: switched ? `${s.greeting}\n"${curStmt.text}"` : `"${curStmt.text}"`
    }]);
  }

  // -------------------------------------------------------------
  // Contradiction Screen & Objection Anime Cut-In
  // -------------------------------------------------------------
  openContradictionScreen(s) {
    this.hideDialogue();
    this.showScreen('contradiction-screen');
    this.setBg('assets/backgrounds/interrogation_room.png');
    this.showPortrait(s.charId, 'neutral');
    this.state.selectedContraEv = null;

    const statementEl = document.getElementById('contra-statement');
    statementEl.innerHTML = `
      <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:8px; flex-wrap:wrap; gap:8px;">
        <span style="background:var(--gold); color:#000; font-size:0.85rem; font-weight:bold; padding:4px 12px; border-radius:4px;">${s.name} (${s.role})</span>
        <span style="color:var(--text-dim); font-size:0.85rem;">Observed Tell: <em style="color:#fde047;">${s.tell || s.secret || 'Guarded'}</em></span>
      </div>
      <div style="font-size:1.1rem; color:#fff; font-weight:500; line-height:1.5;">Suspect Claim: &ldquo;${s.alibi}&rdquo;</div>
    `;

    const grid = document.getElementById('contra-evidence-grid');
    const previewEl = document.getElementById('contra-preview-panel');
    const presentBtn = document.getElementById('btn-contra-present');
    grid.innerHTML = '';
    if (previewEl) previewEl.style.display = 'none';
    if (presentBtn) presentBtn.style.display = 'none';

    const curCase = CASE_DATA[this.state.caseNum];
    const catIcons = { CHEMICAL: '🧪', PHYSICAL: '🔍', DOCUMENT: '📄', FORENSIC: '🔬', CONSPIRACY: '👁️', MEDICAL: '🩺', SUBSTANCE: '⚗️', MECHANICAL: '⚙️', LEGAL: '📜' };

    if (this.state.discoveredEvidence.size === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1 / -1; background:rgba(30,41,59,0.75); border:2px dashed var(--border); border-radius:8px; padding:28px; text-align:center;">
          <h3 style="color:var(--gold); font-size:1.2rem; margin-bottom:10px;">No Evidence Discovered Yet!</h3>
          <p style="color:var(--text-dim); font-size:0.95rem; margin-bottom:16px;">
            You have not uncovered any clues in the scenes to challenge this suspect's statement.
            Search the crime scenes first for physical and forensic proof!
          </p>
          <button class="btn btn-primary" onclick="window.gameApp.openInvestigation()">Go Search Crime Scenes &raquo;</button>
        </div>
      `;
    } else {
      this.state.discoveredEvidence.forEach(eid => {
        const ev = curCase.evidence[eid];
        if (!ev) return;

        const card = document.createElement('div');
        card.className = 'btn';
        card.style.display = 'flex';
        card.style.flexDirection = 'column';
        card.style.alignItems = 'flex-start';
        card.style.padding = '12px';
        card.style.textAlign = 'left';
        card.style.cursor = 'pointer';

        const icon = catIcons[ev.cat] || '🔎';
        card.innerHTML = `
          <div style="display:flex; justify-content:space-between; width:100%; margin-bottom:2px;">
            <span style="color:var(--gold); font-size:0.78rem; font-weight:bold;">${icon} ${ev.id} &bull; ${ev.cat}</span>
            <span style="color:var(--cyan); font-size:0.68rem;">${ev.rel}</span>
          </div>
          <strong style="color:#fff; font-size:0.9rem; margin:2px 0;">${ev.name}</strong>
          <span style="color:var(--text-dim); font-size:0.74rem; line-height:1.25;">${ev.desc.slice(0, 56)}...</span>
        `;

        card.onclick = () => {
          this.state.selectedContraEv = ev;
          grid.querySelectorAll('.btn').forEach(c => c.classList.remove('contra-card-selected'));
          card.classList.add('contra-card-selected');
          if (previewEl) {
            previewEl.style.display = 'block';
            previewEl.innerHTML = `
              <div style="display:flex; justify-content:space-between; align-items:center; margin-bottom:4px;">
                <strong style="color:var(--gold-light); font-size:1.05rem;">${icon} SELECTED CLUE: [${ev.id}] ${ev.name}</strong>
                <span style="color:var(--cyan); font-size:0.8rem; font-weight:600;">${ev.cat} &bull; ${ev.rel}</span>
              </div>
              <p style="color:#e2e8f0; font-size:0.92rem; line-height:1.45;">${ev.desc}</p>
            `;
          }
          if (presentBtn) {
            presentBtn.style.display = 'inline-flex';
            presentBtn.innerText = `⚡ PRESENT [${ev.id}: ${ev.name}]!`;
            presentBtn.onclick = () => this.submitContradiction(s, ev);
          }
        };
        grid.appendChild(card);
      });
    }

    document.getElementById('btn-contra-cancel').onclick = () => this.openInterrogation();
  }

  submitContradiction(s, ev) {
    // 1. Check if evidence matches any contradiction for this suspect
    let match = null;
    if (s.contradictions && s.contradictions[ev.id]) {
      match = s.contradictions[ev.id];
    } else if (s.contradiction && s.contradiction.evId === ev.id) {
      match = {
        isDecisive: s.isCulprit || true,
        cutIn: "OBJECTION!",
        title: "Contradiction Exposed",
        res: s.contradiction.res,
        expr: s.isCulprit ? "broken" : "shocked",
        points: 40,
        heartRate: s.isCulprit ? 165 : 140
      };
    }

    if (match) {
      // SUCCESS! Play dramatic objection cut-in
      this.audio.playObjection();
      this.triggerAnimeCutIn('detective', match.cutIn || 'OBJECTION!');
      this.achievements.unlock('objection', this);

      this.state.suspectHeartRates[s.id] = match.heartRate || 150;
      this.updateEKGForSuspect(s);

      const pts = match.points || 50;
      this.state.score += pts;
      if (match.isDecisive) {
        this.state.brokenAlibis.add(s.id);
      }
      this.state.leads.push(`${s.name} confronted with [${ev.id}: ${ev.name}]!`);
      this.updateHUD();

      setTimeout(() => {
        this.openInterrogation();
        const expr = match.expr || 'broken';
        this.showPortrait(s.charId, expr);
        this.startDialogue([{ speaker: s.name, charId: s.charId, expr: expr, text: match.res }]);
        this.showToast(`CONTRADICTION EXPOSED! (+${pts} Points)`, 4000);
      }, 1400);

    } else {
      // Clue does NOT contradict this suspect
      this.audio.playTypewriter();
      this.state.score = Math.max(0, this.state.score - 15);
      this.updateHUD();
      this.state.suspectHeartRates[s.id] = Math.min(130, (this.state.suspectHeartRates[s.id] || 75) + 6);
      this.updateEKGForSuspect(s);

      let dismissText = "";
      if (this.state.caseNum === 1) {
        if (s.id === "S02") { // Dr. Bell
          dismissText = "Dr. Bell adjusts his spectacles calmly: 'That proves nothing against me, Detective! Check the Forensic Lab comparison of the brandy vs. cardiac phial—or inspect the garden mud!'";
        } else if (s.id === "S01") { // Lady Evelyn
          dismissText = "Lady Evelyn tightens her shawl: 'That does not explain what I actually did in the Parlour or Study, Detective.'";
        } else if (s.id === "S03") { // Vincent Croft
          dismissText = "Croft sneers: 'My boots are dry and I left at eleven! Stop barking up the wrong tree!'";
        }
      }
      if (!dismissText) {
        dismissText = `${s.name} shakes their head: 'That clue does not contradict my testimony, Detective. Press my statements again!'`;
      }

      this.openInterrogation();
      this.showPortrait(s.charId, 'neutral');
      this.startDialogue([{ speaker: s.name, charId: s.charId, expr: 'neutral', text: dismissText }]);
      this.showToast("That clue does not contradict this statement. (Tip: Press statements for a hint!)", 4000);
    }
  }

  // -------------------------------------------------------------
  // Clue Board & Red Thread Connections
  // -------------------------------------------------------------
  openClueBoard() {
    this.hideDialogue();
    this.hidePortrait();
    this.showScreen('clueboard-screen');
    this.setBg('assets/backgrounds/clueboard_bg.png');
    this.updateHUD();

    this.state.cluePin1 = null;
    this.state.cluePin2 = null;
    this.renderCluePins();

    document.getElementById('btn-clue-connect').onclick = () => this.connectPinnedClues();
    document.getElementById('btn-clue-return').onclick = () => this.openInvestigation();
  }

  renderCluePins() {
    const grid = document.getElementById('clue-pins-grid');
    grid.innerHTML = '';

    const curCase = CASE_DATA[this.state.caseNum];
    this.state.discoveredEvidence.forEach(eid => {
      const ev = curCase.evidence[eid];
      if (!ev) return;

      const isSelected = (this.state.cluePin1 === eid || this.state.cluePin2 === eid);

      const card = document.createElement('div');
      card.id = `clue-card-${eid}`;
      card.className = `btn ${isSelected ? 'btn-primary' : ''}`;
      card.style.display = 'flex';
      card.style.flexDirection = 'column';
      card.style.alignItems = 'flex-start';
      card.style.padding = '12px';
      card.style.border = isSelected ? '2px solid var(--gold)' : '1px solid var(--border)';

      card.innerHTML = `
        <span style="color:var(--gold); font-size:0.8rem; font-weight:bold;">${ev.id}</span>
        <strong style="color:#fff; font-size:0.95rem;">${ev.name}</strong>
      `;

      card.onclick = () => {
        if (!this.state.cluePin1) {
          this.state.cluePin1 = eid;
          this.showToast(`Pin 1: ${eid}`);
        } else if (!this.state.cluePin2 && this.state.cluePin1 !== eid) {
          this.state.cluePin2 = eid;
          this.showToast(`Pin 2: ${eid}. Click Connect!`);
        } else {
          this.state.cluePin1 = eid;
          this.state.cluePin2 = null;
        }
        this.renderCluePins();
      };

      grid.appendChild(card);
    });

    this.renderClueThreads();
  }

  renderClueThreads() {
    if (!this.clueCanvas) return;
    const canvas = this.clueCanvas;
    const ctx = canvas.getContext('2d');
    canvas.width = canvas.parentElement.clientWidth || 1280;
    canvas.height = canvas.parentElement.clientHeight || 720;
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    const curCase = CASE_DATA[this.state.caseNum];
    this.state.unlockedDeductions.forEach(key => {
      const [id1, id2] = key.split('_');
      const el1 = document.getElementById(`clue-card-${id1}`);
      const el2 = document.getElementById(`clue-card-${id2}`);
      if (el1 && el2) {
        const r1 = el1.getBoundingClientRect();
        const r2 = el2.getBoundingClientRect();
        const pR = canvas.getBoundingClientRect();

        const x1 = r1.left + r1.width / 2 - pR.left;
        const y1 = r1.top + r1.height / 2 - pR.top;
        const x2 = r2.left + r2.width / 2 - pR.left;
        const y2 = r2.top + r2.height / 2 - pR.top;

        // Draw red yarn string
        ctx.strokeStyle = '#dc2626';
        ctx.lineWidth = 3;
        ctx.shadowColor = 'rgba(239, 68, 68, 0.7)';
        ctx.shadowBlur = 8;
        ctx.beginPath();
        ctx.moveTo(x1, y1);
        ctx.quadraticCurveTo((x1 + x2) / 2, (y1 + y2) / 2 + 25, x2, y2);
        ctx.stroke();

        // Pin heads
        ctx.fillStyle = '#f4c442';
        ctx.beginPath();
        ctx.arc(x1, y1, 5, 0, Math.PI * 2);
        ctx.arc(x2, y2, 5, 0, Math.PI * 2);
        ctx.fill();
      }
    });
  }

  connectPinnedClues() {
    if (!this.state.cluePin1 || !this.state.cluePin2) {
      this.showToast("Select two clues to connect.");
      return;
    }

    const curCase = CASE_DATA[this.state.caseNum];
    const match = curCase.deductions.find(d =>
      (d.id1 === this.state.cluePin1 && d.id2 === this.state.cluePin2) ||
      (d.id1 === this.state.cluePin2 && d.id2 === this.state.cluePin1)
    );

    if (match) {
      const key = `${match.id1}_${match.id2}`;
      if (!this.state.unlockedDeductions.has(key)) {
        this.audio.playThreadConnect();
        this.audio.playChime();
        this.achievements.unlock('clue_deduction', this);

        this.state.unlockedDeductions.add(key);
        this.state.score += 35;
        this.state.leads.push(`Deduction: [${match.title}] ${match.insight}`);
        this.updateHUD();
        this.renderGuidedHUD();
        if (!this.state.freeMode && this.state.beat === 'clueboard') {
          const targetName = curCase.flow?.redHerringName || 'the suspect';
          this.showToast(`DEDUCTION UNLOCKED: ${match.title} — Return to Confront ${targetName}!`, 4500);
        } else {
          this.showToast(`DEDUCTION UNLOCKED: ${match.title}`, 4500);
        }
      } else {
        this.showToast("These clues are already connected.");
      }
    } else {
      this.showToast("No logical deduction between these clues.");
    }

    this.state.cluePin1 = null;
    this.state.cluePin2 = null;
    this.renderCluePins();
  }

  // -------------------------------------------------------------
  // Timeline Reconstruction Screen
  // -------------------------------------------------------------
  openTimeline() {
    this.hideDialogue();
    this.hidePortrait();
    this.showScreen('timeline-screen');
    this.setBg('assets/backgrounds/briefing_room.png');

    const curCase = CASE_DATA[this.state.caseNum];
    const container = document.getElementById('timeline-events-container');
    container.innerHTML = '';

    curCase.timeline.forEach(t => {
      const isDiscovered = this.state.timelineDiscovered.has(t.id);
      const card = document.createElement('div');
      card.className = `timeline-card ${isDiscovered && t.contradictory ? 'contradictory' : ''}`;
      card.innerHTML = `
        <div class="timeline-badge">${t.time}</div>
        <p style="color:#f1f5f9; font-size:1rem; margin-top:4px;">${t.desc}</p>
        ${t.contradictory ? `<span style="font-size:0.8rem; color:var(--red); font-weight:bold;">${isDiscovered ? '[CHRONOLOGICAL CONTRADICTION EXPOSED]' : '[Click to Analyze Timestamp]'}</span>` : ''}
      `;

      card.onclick = () => {
        if (t.contradictory) {
          this.state.timelineDiscovered.add(t.id);
          if (this.state.caseNum === 1) {
            this.state.discoveredEvidence.add('E08');
          }
          this.audio.playHiddenClue();
          this.achievements.unlock('timeline_sleuth', this);
          this.state.score += 25;
          this.updateHUD();
          this.renderGuidedHUD();

          const bEl = document.getElementById('timeline-breakthrough');
          bEl.style.display = 'block';
          bEl.innerHTML = this.state.caseNum === 1
            ? `★ MASTER STORM TIMELINE RECONSTRUCTED (E08 Added): Bell arrived bone-dry at 11:45 PM—10 minutes AFTER sneaking onto the storm-drenched terrace!`
            : `★ TIMELINE BREAKTHROUGH: You isolated the chronological impossibility! The suspect's timeline is physically incompatible with forensic logs! (+25 Points)`;
          this.openTimeline();
        } else {
          this.showToast(`Timestamp ${t.time}: Corroborated by forensic logs.`);
        }
      };

      container.appendChild(card);
    });
  }

  // -------------------------------------------------------------
  // Detective Journal & Suspect Dossiers
  // -------------------------------------------------------------
  openJournal() {
    this.hideDialogue();
    this.hidePortrait();
    this.showScreen('journal-screen');
    this.setBg('assets/backgrounds/briefing_room.png');
    this.switchJournalTab('dossiers');
  }

  switchJournalTab(tab) {
    document.getElementById('journal-dossiers-view').style.display = (tab === 'dossiers') ? 'block' : 'none';
    document.getElementById('journal-evidence-view').style.display = (tab === 'evidence') ? 'block' : 'none';
    document.getElementById('journal-leads-view').style.display = (tab === 'leads') ? 'block' : 'none';

    document.getElementById('tab-journal-dossiers').className = `btn ${tab === 'dossiers' ? 'btn-primary' : ''}`;
    document.getElementById('tab-journal-evidence').className = `btn ${tab === 'evidence' ? 'btn-primary' : ''}`;
    document.getElementById('tab-journal-leads').className = `btn ${tab === 'leads' ? 'btn-primary' : ''}`;

    const curCase = CASE_DATA[this.state.caseNum];

    if (tab === 'dossiers') {
      const grid = document.getElementById('dossiers-grid');
      grid.innerHTML = '';
      curCase.suspects.forEach(s => {
        const isBroken = this.state.brokenAlibis.has(s.id);
        const card = document.createElement('div');
        card.className = 'dossier-card';
        card.innerHTML = `
          <div class="dossier-header">
            <div class="dossier-avatar" style="background-image:url('assets/characters/${s.charId}_neutral.png');"></div>
            <div>
              <h3 style="color:#fff; font-size:1.15rem;">${s.name}</h3>
              <p style="color:var(--cyan); font-size:0.85rem;">Role: ${s.role} | Age: ${s.age || 'Unknown'}</p>
              <p style="color:var(--gold); font-size:0.8rem;">Status: ${isBroken ? 'ALIBI SHATTERED' : 'Person of Interest'}</p>
            </div>
          </div>
          <p style="font-size:0.9rem; color:#cbd5e1;"><strong>Alibi:</strong> "${s.alibi || s.testimony}"</p>
          <div class="dossier-secret ${isBroken ? '' : 'locked'}">
            <strong>Hidden Intel / Secret:</strong> ${isBroken ? s.secret : '[Unlocks when alibi or contradiction is broken]'}
          </div>
        `;
        grid.appendChild(card);
      });

    } else if (tab === 'evidence') {
      const grid = document.getElementById('evidence-archive-grid');
      grid.innerHTML = '';
      this.state.discoveredEvidence.forEach(eid => {
        const ev = curCase.evidence[eid];
        if (!ev) return;
        const card = document.createElement('div');
        card.className = 'evidence-archive-card';
        card.innerHTML = `
          <div style="display:flex; justify-content:space-between;">
            <strong style="color:var(--gold); font-size:0.9rem;">${ev.id}</strong>
            <span style="color:var(--cyan); font-size:0.8rem;">${ev.cat}</span>
          </div>
          <h4 style="color:#fff; font-size:1.05rem;">${ev.name}</h4>
          <p style="color:#94a3b8; font-size:0.85rem; line-height:1.4;">${ev.desc}</p>
          <span style="color:var(--gold-light); font-size:0.75rem;">Relevance: ${ev.rel}</span>
        `;
        grid.appendChild(card);
      });

    } else if (tab === 'leads') {
      const list = document.getElementById('journal-leads-list');
      list.innerHTML = '';
      if (this.state.leads.length === 0) {
        list.innerHTML = '<p style="color:var(--text-dim); padding:20px;">No investigative leads recorded yet.</p>';
      } else {
        this.state.leads.forEach(l => {
          const item = document.createElement('div');
          item.style.padding = '10px 14px';
          item.style.marginBottom = '8px';
          item.style.background = 'rgba(30, 41, 59, 0.6)';
          item.style.borderLeft = '3px solid var(--gold)';
          item.style.fontSize = '0.95rem';
          item.innerText = l;
          list.appendChild(item);
        });
      }
    }
  }

  // -------------------------------------------------------------
  // Accusation & Verdict
  // -------------------------------------------------------------
  openAccusation() {
    this.hideDialogue();
    this.hidePortrait();
    this.showScreen('accusation-screen');
    this.setBg('assets/backgrounds/courtroom.png');
    this.audio.playGavel();

    const curCase = CASE_DATA[this.state.caseNum];

    // 1. Suspects
    const suspContainer = document.getElementById('accuse-suspects');
    suspContainer.innerHTML = '';
    curCase.suspects.filter(s => !s.isWitness).forEach(s => {
      const btn = document.createElement('button');
      btn.className = `btn ${this.state.accusedSuspect === s.id ? 'btn-primary' : ''}`;
      btn.style.width = '100%';
      btn.style.marginBottom = '8px';
      btn.innerText = s.name;
      btn.onclick = () => {
        this.state.accusedSuspect = s.id;
        this.openAccusation();
      };
      suspContainer.appendChild(btn);
    });

    // 2. Evidence
    const evContainer = document.getElementById('accuse-evidence');
    evContainer.innerHTML = '';
    this.state.discoveredEvidence.forEach(eid => {
      const ev = curCase.evidence[eid];
      if (!ev) return;
      const btn = document.createElement('button');
      btn.className = `btn ${this.state.accusedEvidence === eid ? 'btn-primary' : ''}`;
      btn.style.width = '100%';
      btn.style.marginBottom = '8px';
      btn.innerText = `${ev.id}: ${ev.name}`;
      btn.onclick = () => {
        this.state.accusedEvidence = eid;
        this.openAccusation();
      };
      evContainer.appendChild(btn);
    });

    // 3. Motives
    const motives = [
      { key: "DEBT", label: "1. Financial Debt / Syndicate Coercion" },
      { key: "EMBEZZLEMENT", label: "2. Embezzlement & Asset Laundering" },
      { key: "PATENT", label: "3. Disinheritance & Clockwork Theft" },
      { key: "VENDETTA", label: "4. Personal Revenge & Envy" }
    ];
    const motContainer = document.getElementById('accuse-motives');
    motContainer.innerHTML = '';
    motives.forEach(m => {
      const btn = document.createElement('button');
      btn.className = `btn ${this.state.accusedMotive === m.key ? 'btn-primary' : ''}`;
      btn.style.width = '100%';
      btn.style.marginBottom = '8px';
      btn.innerText = m.label;
      btn.onclick = () => {
        this.state.accusedMotive = m.key;
        this.openAccusation();
      };
      motContainer.appendChild(btn);
    });

    document.getElementById('btn-submit-accusation').onclick = () => this.evaluateVerdict();
    document.getElementById('btn-accuse-cancel').onclick = () => this.openInvestigation();
  }

  evaluateVerdict() {
    if (!this.state.accusedSuspect || !this.state.accusedEvidence || !this.state.accusedMotive) {
      this.showToast("Select a suspect, decisive evidence, and criminal motive!");
      return;
    }

    const curCase = CASE_DATA[this.state.caseNum];
    const isCorrectCulprit = (this.state.accusedSuspect === curCase.culpritId);
    const hasKeyEvidence = (this.state.accusedEvidence === curCase.decisiveEvidenceId) ||
                           (this.state.caseNum === 1 && (this.state.accusedEvidence === "E02" || this.state.accusedEvidence === "E04" || this.state.accusedEvidence === "E07")) ||
                           (this.state.caseNum === 3 && (this.state.accusedEvidence === "E01" || this.state.accusedEvidence === "E02"));
    const isAlibiBroken = this.state.brokenAlibis.has(curCase.culpritId);
    const isMotiveCorrect = (this.state.accusedMotive === curCase.motiveKeyword) ||
                            (this.state.caseNum === 1 && (this.state.accusedMotive === "EMBEZZLEMENT" || this.state.accusedMotive === "DEBT")) ||
                            (this.state.caseNum === 3 && (this.state.accusedMotive === "PATENT" || this.state.accusedMotive === "INHERITANCE"));

    const isMaster = isCorrectCulprit && hasKeyEvidence && isAlibiBroken && isMotiveCorrect;

    this.showScreen('verdict-screen');
    this.setBg('assets/backgrounds/courtroom.png');
    this.audio.playGavel();

    const epilogueBtn = document.getElementById('btn-verdict-epilogue');
    const nextEpBtn = document.getElementById('btn-verdict-next-episode');

    if (isMaster) {
      this.state.beat = 'done';
      this.updateHUD();
      this.renderGuidedHUD();
      this.audio.playBGM('verdict');
      this.achievements.unlock('case_solved', this);

      document.getElementById('verdict-title').innerText = "MASTER DETECTIVE — CASE CLOSED!";
      document.getElementById('verdict-title').style.color = "var(--gold)";
      document.getElementById('verdict-rank').innerText = `Final Score: ${this.state.score + 250} | Performance Rank: S (Flawless Sleuth)`;
      document.getElementById('verdict-desc').innerText = curCase.solution;

      // Check if all 3 cases achieved S rank
      const solvedCases = JSON.parse(localStorage.getItem('case_closed_solved') || '[]');
      if (!solvedCases.includes(this.state.caseNum)) {
        solvedCases.push(this.state.caseNum);
        localStorage.setItem('case_closed_solved', JSON.stringify(solvedCases));
      }
      this.updateCampaignBadges();

      if (nextEpBtn) {
        if (this.state.caseNum < 4) {
          const nextNum = this.state.caseNum + 1;
          nextEpBtn.style.display = 'inline-block';
          nextEpBtn.innerHTML = `Continue to Episode ${nextNum} &raquo;`;
          nextEpBtn.onclick = () => this.startCase(nextNum);
        } else {
          nextEpBtn.style.display = 'none';
        }
      }

      if (solvedCases.length >= 3) {
        this.achievements.unlock('master_sleuth', this);
        epilogueBtn.style.display = 'inline-block';
      } else {
        epilogueBtn.style.display = 'none';
      }

    } else {
      this.audio.playBuzzer();
      this.shakeScreen();
      document.getElementById('verdict-title').innerText = "ACCUSATION COLLAPSED";
      document.getElementById('verdict-title').style.color = "var(--red)";
      document.getElementById('verdict-rank').innerText = `Final Score: ${this.state.score} | Performance Rank: C (Insufficient Proof)`;
      document.getElementById('verdict-desc').innerText = "The prosecution failed to substantiate decisive physical evidence and timeline logic before the High Magistrate. The true culprit escaped conviction.";
      epilogueBtn.style.display = 'none';
      if (nextEpBtn) nextEpBtn.style.display = 'none';
    }

    const elimContainer = document.getElementById('verdict-eliminations');
    elimContainer.innerHTML = '';
    curCase.eliminations.forEach(el => {
      const p = document.createElement('p');
      p.style.fontSize = '0.9rem';
      p.style.marginBottom = '6px';
      p.style.color = 'var(--text-dim)';
      p.innerHTML = `<strong style="color:var(--text-main);">${el.name}:</strong> ${el.reason}`;
      elimContainer.appendChild(p);
    });

    document.getElementById('btn-verdict-menu').onclick = () => {
      this.showScreen('menu-screen');
      this.audio.playBGM('menu');
    };
  }

  openEpilogue() {
    this.achievements.unlock('conspiracy', this);
    this.showScreen('epilogue-screen');
    this.setBg('assets/backgrounds/main_menu.png');
    this.audio.playBGM('investigation');
  }

  // -------------------------------------------------------------
  // Modals: Settings & Achievements
  // -------------------------------------------------------------
  openSettings() {
    this.settingsModal.style.display = 'flex';
  }
  closeSettings() {
    this.settingsModal.style.display = 'none';
  }

  openAchievements() {
    const grid = document.getElementById('achievements-grid');
    grid.innerHTML = '';
    ACHIEVEMENTS_LIST.forEach(a => {
      const isUn = this.achievements.isUnlocked(a.id);
      const card = document.createElement('div');
      card.className = `achievement-card ${isUn ? 'unlocked' : ''}`;
      card.innerHTML = `
        <div class="achievement-icon">${a.icon}</div>
        <div>
          <h4 style="color:${isUn ? 'var(--gold-light)' : '#94a3b8'}; font-size:1.05rem;">${a.title}</h4>
          <p style="color:#cbd5e1; font-size:0.85rem; margin-top:2px;">${a.desc}</p>
          <span style="font-size:0.75rem; color:${isUn ? 'var(--green)' : 'var(--text-dim)'}; font-weight:bold;">
            ${isUn ? '✓ UNLOCKED' : '🔒 LOCKED'}
          </span>
        </div>
      `;
      grid.appendChild(card);
    });
    this.achievementsModal.style.display = 'flex';
  }
  closeAchievements() {
    this.achievementsModal.style.display = 'none';
  }

  // -------------------------------------------------------------
  // Save & Load
  // -------------------------------------------------------------
  saveGame() {
    const data = {
      version: 2,
      caseNum: this.state.caseNum,
      act: this.state.act,
      beat: this.state.beat,
      freeMode: this.state.freeMode,
      unlockedTools: Array.from(this.state.unlockedTools),
      unlockedScenes: Array.from(this.state.unlockedScenes),
      score: this.state.score,
      energy: this.state.energy,
      discoveredEvidence: Array.from(this.state.discoveredEvidence),
      brokenAlibis: Array.from(this.state.brokenAlibis),
      examinedHotspots: Array.from(this.state.examinedHotspots),
      unlockedDeductions: Array.from(this.state.unlockedDeductions),
      timelineDiscovered: Array.from(this.state.timelineDiscovered),
      leads: this.state.leads
    };
    localStorage.setItem('case_closed_web_save', JSON.stringify(data));
    this.showToast("Investigation saved to browser storage!", 3000);
  }

  loadGame() {
    const raw = localStorage.getItem('case_closed_web_save');
    if (!raw) {
      this.showToast("No saved investigation found in browser storage!");
      return;
    }
    try {
      const data = JSON.parse(raw);
      this.state = new GameState();
      this.state.caseNum = data.caseNum || 1;
      this.state.act = data.act || 1;
      let loadedBeat = data.beat || 'study_inspect';
      if (loadedBeat === 'interrogate_evelyn') loadedBeat = 'interrogate_redherring';
      if (loadedBeat === 'interrogate_bell') loadedBeat = 'interrogate_culprit';
      this.state.beat = loadedBeat;
      this.state.freeMode = !!data.freeMode;
      this.state.unlockedTools = new Set(data.unlockedTools || ['journal', 'lab', 'interrogate', 'clueboard', 'timeline']);
      this.state.unlockedScenes = new Set(data.unlockedScenes || CASE_DATA[this.state.caseNum].scenes.map(s => s.id));
      this.state.score = data.score || 100;
      this.state.energy = data.energy || 100;
      this.state.discoveredEvidence = new Set(data.discoveredEvidence || []);
      this.state.brokenAlibis = new Set(data.brokenAlibis || []);
      this.state.examinedHotspots = new Set(data.examinedHotspots || []);
      this.state.unlockedDeductions = new Set(data.unlockedDeductions || []);
      this.state.timelineDiscovered = new Set(data.timelineDiscovered || []);
      this.state.leads = data.leads || [];

      this.showToast("Investigation resumed!", 3000);
      this.openInvestigation();
    } catch (e) {
      this.showToast("Failed to parse save data!");
    }
  }

  // -------------------------------------------------------------
  // Psychological Profiler & EKG Cardiograph Engine
  // -------------------------------------------------------------
  updateEKGForSuspect(s) {
    const card = document.getElementById('suspect-ekg-card');
    if (!card) return;
    if (s.isWitness) {
      card.style.display = 'none';
      if (this.ekgAnimId) cancelAnimationFrame(this.ekgAnimId);
      return;
    }
    card.style.display = 'block';

    const bpmEl = document.getElementById('ekg-bpm-display');
    const stressFill = document.getElementById('ekg-stress-fill');
    const microEl = document.getElementById('ekg-micro-expression');

    let bpm = this.state.suspectHeartRates[s.id] || 75;
    if (this.state.brokenAlibis.has(s.id)) {
      bpm = Math.max(bpm, 142);
    }
    this.state.suspectHeartRates[s.id] = bpm;

    bpmEl.innerText = `${bpm} BPM`;
    bpmEl.className = 'ekg-bpm';
    if (bpm >= 130) {
      bpmEl.classList.add('critical');
      stressFill.style.width = '96%';
      microEl.innerText = "CRITICAL CARDIAC SURGE: Rapid respiration, perspiration beads, alibi collapsing!";
    } else if (bpm >= 95) {
      bpmEl.classList.add('elevated');
      stressFill.style.width = '65%';
      microEl.innerText = "ELEVATED TENSION: Guarded swallow, defensive stance, pulse accelerating.";
    } else {
      stressFill.style.width = '30%';
      microEl.innerText = "BASELINE DEMEANOR: Steady pulse; cautious and deliberate responses.";
    }

    if (!this.ekgAnimId) {
      this.renderEKGFrame();
    }
  }

  renderEKGFrame() {
    if (!this.ekgCanvas || !this.ekgCtx) return;
    const ctx = this.ekgCtx;
    const w = this.ekgCanvas.width;
    const h = this.ekgCanvas.height;

    ctx.fillStyle = '#090d16';
    ctx.fillRect(0, 0, w, h);

    // Grid lines
    ctx.strokeStyle = 'rgba(56, 189, 248, 0.08)';
    ctx.lineWidth = 1;
    for (let x = 0; x < w; x += 20) {
      ctx.beginPath(); ctx.moveTo(x, 0); ctx.lineTo(x, h); ctx.stroke();
    }
    for (let y = 0; y < h; y += 10) {
      ctx.beginPath(); ctx.moveTo(0, y); ctx.lineTo(w, y); ctx.stroke();
    }

    // Determine current active suspect BPM
    const s = this.state.activeSuspect;
    const bpm = (s && this.state.suspectHeartRates[s.id]) ? this.state.suspectHeartRates[s.id] : 75;
    const speed = (bpm / 60) * 3.5;
    this.ekgPhase = (this.ekgPhase + speed) % w;

    // Wave color
    ctx.strokeStyle = bpm >= 130 ? '#ef4444' : (bpm >= 95 ? '#eab308' : '#22c55e');
    ctx.lineWidth = 2;
    ctx.beginPath();

    const midY = h / 2;
    for (let x = 0; x < w; x++) {
      const pos = (x + this.ekgPhase) % 120;
      let y = midY;
      if (pos > 40 && pos < 48) {
        y = midY - 4; // P wave
      } else if (pos >= 48 && pos < 52) {
        y = midY + 5; // Q wave
      } else if (pos >= 52 && pos < 57) {
        y = 5; // R wave (sharp peak)
      } else if (pos >= 57 && pos < 62) {
        y = h - 6; // S wave (sharp dip)
      } else if (pos >= 68 && pos < 78) {
        y = midY - 6; // T wave
      }
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();

    this.ekgAnimId = requestAnimationFrame(() => this.renderEKGFrame());
  }

  // -------------------------------------------------------------
  // Forensic Laboratory (Template Method & Spectroscopy Pattern)
  // -------------------------------------------------------------
  openForensicLab() {
    this.hideDialogue();
    this.hidePortrait();
    this.showScreen('forensic-lab-screen');
    this.setBg('assets/backgrounds/briefing_room.png');

    const curCase = CASE_DATA[this.state.caseNum];
    const listEl = document.getElementById('forensic-specimens-list');
    listEl.innerHTML = '';

    if (this.state.discoveredEvidence.size === 0) {
      listEl.innerHTML = '<div style="color:var(--text-dim); padding:10px;">No forensic evidence discovered yet. Search crime scenes first!</div>';
      return;
    }

    this.state.discoveredEvidence.forEach(eid => {
      const ev = curCase.evidence[eid];
      if (!ev) return;
      const card = document.createElement('div');
      card.className = `specimen-card ${this.state.selectedForensicSpecimen === eid ? 'selected' : ''}`;
      card.innerHTML = `<strong>${ev.id}</strong> — ${ev.name} <span style="font-size:0.75rem; color:var(--text-dim);">(${ev.cat})</span>`;
      card.onclick = () => {
        this.state.selectedForensicSpecimen = eid;
        this.openForensicLab();
      };
      listEl.appendChild(card);
    });

    if (!this.state.selectedForensicSpecimen && this.state.discoveredEvidence.size > 0) {
      this.state.selectedForensicSpecimen = Array.from(this.state.discoveredEvidence)[0];
    }
  }

  executeForensicAssay() {
    if (!this.state.selectedForensicSpecimen) {
      this.showToast("Select an evidence specimen first!");
      return;
    }

    const curCase = CASE_DATA[this.state.caseNum];
    const ev = curCase.evidence[this.state.selectedForensicSpecimen];
    const assay = this.state.selectedForensicAssay || 'chemical';
    const statusEl = document.getElementById('reaction-status');
    const beakerLiquid = document.getElementById('beaker-liquid');
    const certCard = document.getElementById('forensic-certificate');

    statusEl.innerHTML = `<em>Initiating ${assay.toUpperCase()} assay on [${ev.id}: ${ev.name}]...</em>`;
    
    // Animate Beaker Liquid
    if (assay === 'chemical') {
      beakerLiquid.style.background = 'linear-gradient(180deg, #38bdf8, #1e3a8a)';
    } else if (assay === 'spectroscopy') {
      beakerLiquid.style.background = 'linear-gradient(180deg, #c084fc, #581c87)';
    } else {
      beakerLiquid.style.background = 'linear-gradient(180deg, #fbbf24, #b45309)';
    }

    this.audio.playTypewriter();

    setTimeout(() => {
      let formula = "AgNO3 + Fe4[Fe(CN)6]3 Reaction Matrix";
      let finding = "Positive reaction for chemical residue and mechanical tampering.";
      let merit = 40;

      if (this.state.caseNum === 1 && (ev.id === 'E03' || ev.id === 'E04')) {
        formula = ev.id === 'E03'
          ? "Gas Chromatography: Brandy Sample (E03) vs Cyanide Standard"
          : "Prussian Blue Hydrocyanic Acid Assay (E04 Capsule Residue)";
        finding = "DECISIVE LAB TWIST: Brandy (E03) contains ONLY non-lethal Laudanum (ZERO cyanide). Lethal Potassium Cyanide was SOLELY inside Bell's Cardiac Tonic Capsule (E04)!";
        merit = 50;
        this.state.discoveredEvidence.add('E07');
        this.state.unlockedScenes.add('SCENE_03');
        if (this.state.beat === 'parlour_inspect') this.state.beat = 'lab_test';
      } else if (ev.id === 'E01' && this.state.caseNum === 1) {
        formula = "Ink & Financial Watermark Verification";
        finding = "Authenticates $400,000 missing from Sterling Charity Trust—watermarked by the Obsidian Hourglass via Dr. Bell's Meridian Clinic.";
        merit = 40;
      } else if (ev.id === 'E02' && this.state.caseNum === 1) {
        formula = "Clay Soil Compression & Brass Engraving";
        finding = "Hobnailed prints formed AFTER 11:15 PM rain; silver cap engraved 'A.B.' matches Dr. Bell's stethoscope!";
        merit = 45;
      } else if (this.state.caseNum === 2 && (ev.id === 'E01' || ev.id === 'E06')) {
        formula = ev.id === 'E01' ? "Prussian Blue Hydrocyanic Acid Assay" : "Organic Ester Chromatography";
        finding = ev.id === 'E01'
          ? "Potassium cyanide confirmed in chamomile tea dregs. Ingestion occurred 12 minutes prior to demise—matching the 11:40 PM tray handoff!"
          : "Pure organic vanilla extract confirmed—clearing the Galley Pantry completely!";
        merit = 45;
        this.state.unlockedScenes.add('SCENE_03');
        if (this.state.beat === 'parlour_inspect') this.state.beat = 'lab_test';
      } else if (this.state.caseNum === 3 && (ev.id === 'E02' || ev.id === 'E01')) {
        formula = ev.id === 'E02' ? "Synthetic Aniline Ink Spectroscopy (420nm Absorption)" : "Metallurgical Friction Striation Assay";
        finding = ev.id === 'E02'
          ? "Forged suicide note written with modern 1894 ballpoint paste, disproving Thaddeus's antique quill pen!"
          : "0.5mm high-tensile piano wire abrasion groove across brass bolt confirms mechanical pull at 9:00 PM!";
        merit = 45;
        this.state.unlockedScenes.add('SCENE_03');
        if (this.state.beat === 'parlour_inspect') this.state.beat = 'lab_test';
      } else if (this.state.caseNum === 4 && (ev.id === 'E01' || ev.id === 'E04')) {
        formula = ev.id === 'E01' ? "Optical Fiber Shear Angle Microscopy" : "Aliphatic Hydrocarbon Solvent Spectroscopy";
        finding = ev.id === 'E01'
          ? "Surgical 45-degree bypass cut executed by an insider familiar with Rowan Museum's basement relay junctions!"
          : "Industrial mineral spirits match the missing conservation stock reported at 10:00 PM!";
        merit = 45;
        this.state.unlockedScenes.add('SCENE_03');
        if (this.state.beat === 'parlour_inspect') this.state.beat = 'lab_test';
      } else if (this.state.beat === 'lab_test' || this.state.beat === 'parlour_inspect') {
        this.state.unlockedScenes.add('SCENE_03');
      }

      this.audio.playHiddenClue();
      this.achievements.unlock('forensic_chemist', this);
      this.state.score += merit;
      this.updateHUD();

      statusEl.innerHTML = `<strong>Assay Complete:</strong> Decisive evidentiary breakthrough authenticated!`;
      certCard.style.display = 'block';
      document.getElementById('cert-specimen').innerText = `Target Specimen: ${ev.id} — ${ev.name}`;
      document.getElementById('cert-formula').innerText = `Reagent Assay: ${formula}`;
      document.getElementById('cert-finding').innerText = `Forensic Finding: ${finding}`;
      document.getElementById('cert-badge').innerText = `+${merit} Forensic Merit Points Awarded`;

      const key = `${ev.id}_${assay}`;
      this.state.forensicReports.set(key, { evId: ev.id, formula, finding, merit });
      this.state.leads.push(`Forensic Certificate [${ev.id}]: ${finding}`);
    }, 600);
  }

  // -------------------------------------------------------------
  // Cognitive Mind Palace (Composite Graph & Epiphany Synthesis)
  // -------------------------------------------------------------
  openMindPalace() {
    this.hideDialogue();
    this.hidePortrait();
    this.showScreen('mindpalace-screen');
    this.setBg('assets/backgrounds/clueboard_bg.png');

    const curCase = CASE_DATA[this.state.caseNum];
    const grid = document.getElementById('mindpalace-thoughts-grid');
    grid.innerHTML = '';

    // Generate thoughts from discovered clues and premises
    const thoughts = [];
    this.state.discoveredEvidence.forEach(eid => {
      const ev = curCase.evidence[eid];
      if (ev) {
        thoughts.push({ id: ev.id, cat: ev.cat, title: ev.name, snippet: ev.desc.slice(0, 75) + '...' });
      }
    });

    if (thoughts.length === 0) {
      grid.innerHTML = '<div style="color:var(--text-dim); padding:16px;">No cognitive thoughts established yet. Examine crime scenes to populate premises!</div>';
    } else {
      thoughts.forEach(t => {
        const card = document.createElement('div');
        const isPinned = (this.state.mindPalacePin1 === t.id || this.state.mindPalacePin2 === t.id);
        card.className = `thought-node-card ${isPinned ? 'pinned' : ''}`;
        card.innerHTML = `
          <div class="thought-node-badge">[${t.cat}] ${t.id}</div>
          <div class="thought-node-title">${t.title}</div>
          <p style="font-size:0.78rem; color:var(--text-dim); margin-top:4px;">${t.snippet}</p>
        `;
        card.onclick = () => this.pinMindPalaceThought(t.id);
        grid.appendChild(card);
      });
    }

    this.renderForgedEpiphanies();
    this.initMindPalaceCanvas();
  }

  pinMindPalaceThought(thoughtId) {
    if (this.state.mindPalacePin1 === thoughtId) {
      this.state.mindPalacePin1 = null;
    } else if (this.state.mindPalacePin2 === thoughtId) {
      this.state.mindPalacePin2 = null;
    } else if (!this.state.mindPalacePin1) {
      this.state.mindPalacePin1 = thoughtId;
    } else if (!this.state.mindPalacePin2) {
      this.state.mindPalacePin2 = thoughtId;
    } else {
      this.state.mindPalacePin1 = thoughtId;
    }

    const curCase = CASE_DATA[this.state.caseNum];
    const t1 = this.state.mindPalacePin1 ? curCase.evidence[this.state.mindPalacePin1]?.name : "Select Thought Alpha";
    const t2 = this.state.mindPalacePin2 ? curCase.evidence[this.state.mindPalacePin2]?.name : "Select Thought Beta";

    document.getElementById('thought-slot-1').innerText = t1 || "Select Thought Alpha";
    document.getElementById('thought-slot-2').innerText = t2 || "Select Thought Beta";

    this.openMindPalace();
  }

  synthesizeMindEpiphany() {
    if (!this.state.mindPalacePin1 || !this.state.mindPalacePin2) {
      this.showToast("Pin two complementary thoughts to forge an Epiphany!");
      return;
    }

    const p1 = this.state.mindPalacePin1;
    const p2 = this.state.mindPalacePin2;
    const curCase = CASE_DATA[this.state.caseNum];

    const match = curCase.deductions.find(d => 
      (d.id1 === p1 && d.id2 === p2) || (d.id1 === p2 && d.id2 === p1)
    );

    if (match) {
      const epKey = `${match.id1}_${match.id2}`;
      if (!this.state.forgedEpiphanies.has(epKey)) {
        this.state.forgedEpiphanies.add(epKey);
        this.audio.playObjection();
        this.triggerAnimeCutIn('detective', 'EPIPHANY!');
        this.achievements.unlock('mind_palace_epiphany', this);

        this.state.score += 50;
        this.state.leads.push(`Mind Palace Epiphany: [${match.title}] — ${match.insight}`);
        this.updateHUD();
        this.showToast(`COGNITIVE EPIPHANY FORGED: ${match.title} (+50 Points)`, 4500);
      } else {
        this.showToast("This cognitive epiphany has already been forged.");
      }
    } else {
      this.audio.playBuzzer();
      this.shakeScreen();
      this.showToast("No logical cognitive resonance between these thought premises.");
    }

    this.state.mindPalacePin1 = null;
    this.state.mindPalacePin2 = null;
    document.getElementById('thought-slot-1').innerText = "Select Thought Alpha";
    document.getElementById('thought-slot-2').innerText = "Select Thought Beta";
    this.openMindPalace();
  }

  renderForgedEpiphanies() {
    const list = document.getElementById('forged-epiphanies-list');
    if (!list) return;
    list.innerHTML = '';

    const curCase = CASE_DATA[this.state.caseNum];
    const forgedList = curCase.deductions.filter(d => this.state.forgedEpiphanies.has(`${d.id1}_${d.id2}`));

    if (forgedList.length === 0) {
      list.innerHTML = '<div style="color:var(--text-dim); font-size:0.95rem; font-style:italic; padding:20px; text-align:center;">No cognitive epiphanies synthesized yet. Cross-link complementary thought premises!</div>';
      return;
    }

    forgedList.forEach(f => {
      const card = document.createElement('div');
      card.className = 'epiphany-card';
      card.innerHTML = `
        <div class="epiphany-title">⚡ ${f.title}</div>
        <div class="epiphany-desc">${f.insight}</div>
      `;
      list.appendChild(card);
    });
  }

  initMindPalaceCanvas() {
    if (!this.mindPalaceCanvas || !this.mindPalaceCtx) return;
    const cvs = this.mindPalaceCanvas;
    const ctx = this.mindPalaceCtx;
    const rect = cvs.parentElement.getBoundingClientRect();
    cvs.width = rect.width;
    cvs.height = rect.height;

    ctx.clearRect(0, 0, cvs.width, cvs.height);

    // Draw neural cosmic stars
    for (let i = 0; i < 40; i++) {
      const x = (Math.sin(i * 99) * 0.5 + 0.5) * cvs.width;
      const y = (Math.cos(i * 77) * 0.5 + 0.5) * cvs.height;
      const r = (i % 3) + 1;
      ctx.fillStyle = i % 2 === 0 ? 'rgba(192, 132, 252, 0.4)' : 'rgba(244, 196, 66, 0.4)';
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  requestHint() {
    if (this.state.energy >= 10) {
      this.state.energy -= 10;
      this.updateHUD();
      if (this.state.caseNum === 1) {
        this.showToast(`Hint (${this.getCurrentObjectiveText()}): Press Dr. Bell's statements in Interrogation and compare the Brandy (E03) vs Tonic Capsule (E04) in the Forensic Lab!`, 7000);
      } else if (this.state.caseNum === 2) {
        this.showToast("Hint: Conductor Morris saw gold eagle cufflinks at 11:40 PM! Search the Door Runner Track (E02) and confront Julian Gray!", 6500);
      } else if (this.state.caseNum === 3) {
        this.showToast("Hint: Compare the Ballpoint Suicide Note (E02) and Scorched Slide Bolt (E01) against Cornelius Thorne's claims!", 6500);
      } else {
        this.showToast("Hint: Inspect the Security Access Terminal in the Basement Substation (E03) to catch Marcus Cruz's impossible transit times!", 6500);
      }
    } else {
      this.showToast("Not enough energy for an investigative hint!");
    }
  }
}

// Global bootstrap
window.addEventListener('DOMContentLoaded', () => {
  window.gameApp = new WebGameApp();
});
