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
    tagline: "Lord Sterling is poisoned in his locked study during a thunderstorm blackout.",
    briefing: "At 11:15 PM during a raging thunderstorm, the lights of Sterling Manor flickered and died. A chilling scream echoed from the locked second-floor study. Inside, Lord Arthur Sterling lies lifeless over his desk with a glass of poisoned whisky. His private wall safe stands wide open, and the 50-carat Sterling Diamond brooch is missing. Three suspects were in the manor. Cross-examine them, collect forensic clues, expose their lies, and unmask the killer!",
    culpritId: "S03", // Vincent Croft
    decisiveEvidenceId: "E03", // Cracked Gold Pocket Watch
    motiveKeyword: "DEBT",
    solution: "Speculative mining partner Vincent Croft faced prison and bankruptcy after Lord Arthur Sterling discovered his South African copper venture was fraudulent and demanded £20,000 repayment tonight. During dinner, Croft stole an empty vial of potassium cyanide from Dr. Bell's bag in the coat closet. When the thunderstorm blackout struck at 11:15 PM, Croft entered the study, poisoned Lord Sterling's whisky tumbler, and forced the safe to steal the 50-carat diamond brooch. As Lord Sterling collapsed, he grabbed Croft's wrist, smashing Croft's gold pocket watch and stopping it at 11:15 PM with blood traces. Croft's alibi of remaining on the dry veranda is completely shattered by the bloodstained watch monogrammed 'V.C.', Havana cigar ash on the windowsill, and size 10 yellow mud bootprints.",
    ambience: "rain",
    scenes: [
      {
        id: "SCENE_01",
        name: "The Master Study (Crime Scene)",
        bg: "assets/backgrounds/scene_study.png",
        hotspots: [
          { x: 43, y: 64, name: "Lord Sterling's Study Desk", desc: "A crystal whisky tumbler beside Lord Sterling with faint white powder on the rim smelling of bitter almonds (potassium cyanide).", evId: "E01" },
          { x: 50, y: 50, name: "Study Terrace Window Sill", desc: "Fresh grey-white cigar ash discovered on the study window sill. Matches premium imported Havana tobacco leaf.", evId: "E02" },
          { x: 50, y: 84, name: "Persian Rug near Desk", desc: "A gold pocket watch with crystal glass smashed, frozen at exactly 11:15 PM. Bloodstained and engraved 'V.C.' on the case.", evId: "E03" },
          { x: 90, y: 47, name: "Forced Wall Safe Alcove", desc: "Behind the mahogany wall panel: the heavy iron safe door stands wide open, stamped with a crimson wax seal of the Obsidian Hourglass!", evId: "E09" }
        ]
      },
      {
        id: "SCENE_02",
        name: "The Drawing Room & Parlour",
        bg: "assets/backgrounds/scene_parlour.png",
        hotspots: [
          { x: 17, y: 70, name: "Marble Fireplace Hearth", desc: "A scorched parchment fragment rescued from the hearth. It explicitly revokes all inheritances to Lady Evelyn Sterling.", evId: "E04" },
          { x: 90, y: 66, name: "Sideboard & Bar Cart", desc: "The crystal whisky decanter served by Butler Higgins. Completely pure and untainted, proving poison was introduced directly in the study.", evId: "E07" },
          { x: 47, y: 65, name: "Emerald Velvet Armchair", desc: "A snagged green silk velvet thread on the chair's carving, matching the torn hem of Lady Evelyn's evening gown.", evId: "E10" }
        ]
      },
      {
        id: "SCENE_03",
        name: "The Veranda & Garden Terrace",
        bg: "assets/backgrounds/scene_terrace.png",
        hotspots: [
          { x: 18, y: 82, name: "Rain-Soaked Flowerbed", desc: "A deep footprint in the wet yellow garden clay directly beneath the study window, matching gentleman's riding boot, size 10.", evId: "E06" },
          { x: 75, y: 52, name: "Veranda Coat Rack / Medical Satchel", desc: "Dr. Bell's leather medical bag left hanging by the door. Inside is an empty apothecary vial labeled Potassium Cyanide.", evId: "E05" },
          { x: 86, y: 88, name: "Garden Hedge Bush", desc: "Hidden deep inside the thorny boxwood hedge: the missing 50-carat Sterling Diamond brooch, discarded in haste!", evId: "E08" }
        ]
      }
    ],
    evidence: {
      "E01": { id: "E01", name: "Poisoned Whisky Glass", cat: "CHEMICAL", rel: "CRITICAL PROOF", desc: "Crystal tumbler with lethal potassium cyanide residue coating the rim. Poison was ingested at approximately 11:15 PM." },
      "E02": { id: "E02", name: "Havana Cigar Ash on Sill", cat: "PHYSICAL", rel: "CONTRADICTION PROOF", desc: "Distinct grey-white cigar ash on the study windowsill. Premium Vuelta Abajo Havana leaf, smoked exclusively by Vincent Croft." },
      "E03": { id: "E03", name: "Cracked Gold Pocket Watch", cat: "PHYSICAL", rel: "DECISIVE EVIDENCE", desc: "18k gold pocket watch smashed during the struggle, hands stopped at 11:15 PM. Blood drop on dial and monogrammed 'V.C.' on reverse." },
      "E04": { id: "E04", name: "Burnt Will in Fireplace", cat: "DOCUMENT", rel: "MOTIVE PROOF", desc: "Lord Sterling's drafted testament revoking all bequests to Lady Evelyn over secret Monte Carlo gambling debts." },
      "E05": { id: "E05", name: "Empty Cyanide Vial", cat: "CHEMICAL", rel: "CRITICAL PROOF", desc: "Amber prescription vial belonging to Dr. Bell. The lethal compound was stolen from his medical satchel during dinner." },
      "E06": { id: "E06", name: "Muddy Bootprint (Size 10)", cat: "FORENSIC", rel: "CONTRADICTION PROOF", desc: "Fresh footprint in yellow terrace mud beneath the study window. Heavy size 10 riding boot tread matching Croft's boots." },
      "E07": { id: "E07", name: "Untainted Scotch Decanter", cat: "FORENSIC", rel: "ELIMINATION PROOF", desc: "Pure Highland whisky served by Higgins. Proves the poison was not in the decanter and had to be added inside the study." },
      "E08": { id: "E08", name: "Stolen Diamond Brooch", cat: "PHYSICAL", rel: "STOLEN PROPERTY", desc: "Lord Sterling's 50-carat antique diamond brooch taken from the wall safe and stashed in the garden hedge." },
      "E09": { id: "E09", name: "Obsidian Hourglass Wax Seal", cat: "CONSPIRACY", rel: "HIDDEN SECRET", desc: "Crimson wax seal stamped on the wall safe depicting an hourglass with raven wings—syndicate signature." },
      "E10": { id: "E10", name: "Torn Green Velvet Hem", cat: "PHYSICAL", rel: "SUPPORTING PROOF", desc: "Snagged silk velvet thread from the drawing room armchair matching Lady Evelyn's tear in her dress hem." }
    },
    suspects: [
      {
        id: "S01", name: "Lady Evelyn Sterling", role: "Victim's Widow & Socialite",
        charId: "sterling", age: 44,
        alibi: "I was in my private boudoir powdering my face from 11:00 PM until the scream at 11:25 PM. Arthur was a generous husband; I had no reason to wish him dead!",
        motive: "Arthur controlled our estate finances with an iron fist, but murder would leave me penniless.",
        greeting: "Good evening, Inspector. Please be brief; my nerves are completely shattered by this tragedy.",
        tell: "Continuously twists her emerald ring; green velvet evening dress has a visibly torn hem.",
        secret: "Arthur had discovered her secret Monte Carlo gambling debts and drafted a new will disinheriting her completely.",
        isCulprit: false,
        contradictions: {
          "E04": {
            isDecisive: true,
            cutIn: "OBJECTION!",
            title: "The Burnt Will",
            res: "Lady Evelyn gasps and turns deathly pale! She clutches her throat:\n'Arthur's will! Where did you find that?! Alright, yes! I went to his study at 10:45 PM to plead with him not to disinherit me!\nHe was furious, threw me out, and locked the deadbolt behind me! When the blackout happened at 11:15, I was downstairs in the parlour crying into my handkerchief!\nI swear he was alive and locked inside! I am NOT a killer!'",
            expr: "broken",
            points: 40,
            heartRate: 142
          },
          "E10": {
            isDecisive: false,
            cutIn: "HOLD IT!",
            title: "Torn Velvet Thread",
            res: "Lady Evelyn touches her hem: 'Yes, that thread tore on the parlour armchair when I collapsed in tears after Arthur rejected me. Butler Higgins saw me in the parlour!'",
            expr: "nervous",
            points: 25,
            heartRate: 120
          }
        },
        contradiction: { evId: "E04", res: "Lady Evelyn gasps: 'Arthur was disinheriting me tonight! But when the blackout happened, I was crying in the parlour! He was alive and locked the door!'" }
      },
      {
        id: "S02", name: "Dr. Arthur Bell", role: "Family Physician & Surgeon",
        charId: "bell", age: 56,
        alibi: "I was down in the wine cellar selecting a vintage port for dinner when the power died. Lord Sterling had a delicate heart; this must have been heart failure!",
        motive: "Lord Sterling was my closest friend and patron. His grants funded my free clinic.",
        greeting: "Inspector, this is a terrible tragedy. Lord Sterling's cardiovascular system was notoriously fragile.",
        tell: "Continuously cleans his spectacles with trembling fingers; collar is damp with nervous sweat.",
        secret: "Dr. Bell realized during dinner that someone had stolen a lethal vial of potassium cyanide from his medical bag.",
        isCulprit: false,
        contradictions: {
          "E05": {
            isDecisive: true,
            cutIn: "OBJECTION!",
            title: "Empty Cyanide Vial",
            res: "Dr. Bell drops his spectacles on the floor with a clatter! His hands tremble violently:\n'My cyanide bottle! Heavens above! Inspector, someone stole that vial from my leather satchel in the coat closet during dinner!\nI noticed it was missing at 11:00 PM and was frantically searching the halls for it!\nArthur didn't die of a heart attack—he was murdered with my stolen chemicals! But I swear before God I did not administer it!'",
            expr: "surprised",
            points: 40,
            heartRate: 145
          },
          "E01": {
            isDecisive: false,
            cutIn: "HOLD IT!",
            title: "Cyanide Residue",
            res: "Dr. Bell recoils: 'Bitter almonds... potassium cyanide! That confirms my worst nightmare! The thief who looted my satchel poisoned Arthur's glass!'",
            expr: "worried",
            points: 25,
            heartRate: 130
          }
        },
        contradiction: { evId: "E05", res: "Dr. Bell drops his spectacles: 'Someone stole that cyanide vial from my satchel during dinner! Arthur was poisoned with my stolen chemicals, but I didn't do it!'" }
      },
      {
        id: "S03", name: "Vincent Croft", role: "Speculative Mining Investor & Partner",
        charId: "croft", age: 38,
        alibi: "I was enjoying a peaceful Havana cigar outside on the veranda under the dry awning the entire evening. Never went near the study or the garden!",
        motive: "Arthur and I were business partners. He was preparing to wire £20,000 to finance our South African venture tonight.",
        greeting: "Evening, Inspector. Dreadful business, but wealthy old men make many enemies, don't they?",
        tell: "Smells heavily of Havana tobacco; knuckles scraped; riding boots caked in wet yellow terrace mud.",
        secret: "Croft's mining syndicate was an outright fraud. Lord Sterling discovered the embezzlement and threatened Croft with Scotland Yard and 20 years in prison unless repaid by midnight.",
        isCulprit: true,
        contradictions: {
          "E03": {
            isDecisive: true,
            cutIn: "OBJECTION!",
            title: "Cracked Gold Watch",
            res: "Croft's smug grin instantly vanishes. His eyes bulge as he stares at the bloodstained watch in horror:\n'You... where the devil did you dig that up?! Arthur grabbed my wrist as he went down...\nDammit! He had millions and was going to throw me in prison over twenty thousand pounds!\nI stole the poison from Bell's bag at dinner, slipped it in Arthur's whisky, and cracked the wall safe for the diamond!\nHe was supposed to fall asleep quietly, but he grabbed me as the storm hit! I had no choice!'",
            expr: "broken",
            points: 50,
            heartRate: 168
          },
          "E02": {
            isDecisive: false,
            cutIn: "HOLD IT!",
            title: "Havana Cigar Ash on Sill",
            res: "Croft flinches, nervously dropping his hand from his pocket:\n'C-cigar ash?! Alright, so what?! Maybe the wind blew some ash through the open terrace window! That doesn't prove I entered the study!'\n(His heart rate surges to 138 BPM; his alibi of staying far away is crumbling!)",
            expr: "nervous",
            points: 30,
            heartRate: 138
          },
          "E06": {
            isDecisive: false,
            cutIn: "TAKE THAT!",
            title: "Muddy Bootprint (Size 10)",
            res: "Croft stammers, looking down at his yellow mud-caked boots:\n'Confound it! Fine, I stepped into the flowerbed under the window when the lightning flashed! But that doesn't make me a murderer!'\n(His claim of staying under the dry awning is completely shattered!)",
            expr: "nervous",
            points: 30,
            heartRate: 142
          },
          "E08": {
            isDecisive: false,
            cutIn: "TAKE THAT!",
            title: "Stolen Diamond Brooch",
            res: "Croft breaks out in a cold sweat: 'The 50-carat brooch... found in the hedge?! I... someone must have thrown it out the window during the panic!'",
            expr: "nervous",
            points: 35,
            heartRate: 150
          }
        },
        contradiction: {
          evId: "E03",
          res: "Croft's smug grin vanishes. 'Arthur grabbed my wrist as he went down... Dammit! He was going to throw me in prison! I stole the poison from Bell's bag, slipped it in Arthur's whisky, and forced the safe!'"
        }
      },
      {
        id: "W01", name: "James Higgins", role: "Head Butler (Witness)",
        charId: "higgins", age: 62,
        isWitness: true,
        testimony: "A dreadful night, Inspector. At 10:30 PM, I overheard Mr. Croft shouting violent threats at Lord Sterling through the study door. At 11:00 PM, I served Lord Sterling a fresh glass of Scotch from the sideboard decanter; the decanter was untainted. During the blackout at 11:15 PM, Lady Evelyn was downstairs in the parlour weeping. And when Mr. Croft stepped back inside from the garden, his riding boots were covered in wet yellow mud!",
        greeting: "Good evening, Inspector. Sterling Manor has never witnessed such horror in my forty years of service.",
        secret: "Higgins saw Croft lingering suspiciously by Dr. Bell's coat satchel before dinner.",
        isCulprit: false
      }
    ],
    timeline: [
      { id: "T1", time: "10:30 PM", desc: "Butler Higgins overhears violent threats as Lord Sterling demands Croft repay £20,000 or face prison.", contradictory: false },
      { id: "T2", time: "10:45 PM", desc: "Lady Evelyn pleads with Lord Sterling regarding the will; Sterling deadbolts the study door.", contradictory: false },
      { id: "T3", time: "11:00 PM", desc: "Butler Higgins delivers untainted Scotch tumbler to Lord Sterling; Dr. Bell discovers cyanide vial missing.", contradictory: false },
      { id: "T4", time: "11:15 PM", desc: "Thunderstorm trips circuit breaker; scream heard; Lord Sterling poisoned; Croft's watch smashed at 11:15 PM in struggle.", contradictory: false },
      { id: "T5", time: "11:17 PM", desc: "Croft claims he was peacefully smoking under the dry veranda awning the entire evening without moving.", contradictory: true },
      { id: "T6", time: "11:25 PM", desc: "Emergency lamps lit; Butler Higgins and Dr. Bell force study door; safe emptied and Lord Sterling dead.", contradictory: false }
    ],
    deductions: [
      { id1: "E01", id2: "E03", title: "Cyanide Poisoning & 11:15 PM Struggle", insight: "Lord Sterling ingested the poisoned whisky and violently struggled with Vincent Croft at exactly 11:15 PM!" },
      { id1: "E01", id2: "E05", title: "Stolen Chemical Lethality", insight: "Lord Sterling's whisky was laced with cyanide stolen from Dr. Bell's medical satchel during dinner." },
      { id1: "E02", id2: "E06", title: "Veranda Intrusion Traces", insight: "Havana cigar ash on the study sill and size 10 yellow mud bootprints directly contradict Croft's claim of remaining on the dry veranda." },
      { id1: "E03", id2: "E08", title: "11:15 PM Struggle & Safe Robbery", insight: "The watch smashed at 11:15 PM with 'V.C.' monogram and blood links Vincent Croft directly to the murder and safe theft." },
      { id1: "E04", id2: "E10", title: "Disinheritance Alibi Confirmation", insight: "The burnt will and torn velvet thread confirm Lady Evelyn was crying in the parlour after being locked out, clearing her." }
    ],
    eliminations: [
      { id: "S01", name: "Lady Evelyn Sterling", reason: "Eliminated: Locked out of the study at 10:45 PM; Butler Higgins confirms she was weeping in the parlour during the 11:15 PM blackout." },
      { id: "S02", name: "Dr. Arthur Bell", reason: "Eliminated: Cyanide was stolen from his coat bag during dinner; wine cellar records and pantry logs confirm his absence during the murder." }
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
    solution: "Personal secretary Julian Gray embezzled £60,000 from Sterling to fund syndicate shell firms. Knowing Sterling was having inspectors arrest him at Glenridge, Gray impersonated Sterling wearing antique eagle cufflinks, received the tea tray from Conductor Morris at 11:40 PM, and poisoned the cup.",
    ambience: "rain",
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
        contradiction: { evId: "E03", res: "Nora smiles coolly: 'My dispute was strictly corporate, handled by attorneys—I wasn't the one stealing £60,000 from him.'" }
      },
      {
        id: "S03", name: "Dr. Alistair Finch", role: "Physician",
        charId: "vance", age: 61,
        alibi: "I was reading clinical journals in Compartment 4-D until the emergency whistle blew.",
        motive: "Sterling sued my hospital board years ago, but that was settled.",
        greeting: "I attempted resuscitation, Detective, but cyanide arrests cellular life in seconds.",
        tell: "Steady hands; carries an untouched medical satchel with intact manufacturer wax seals.",
        secret: "Dr. Finch was once pressured by the syndicate to supply unlisted strychnine, but refused.",
        isCulprit: false,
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
    solution: "Nephew Cornelius Thorne was being disinherited. He shot his uncle at 8:15 PM, typed a suicide note, signed it with a modern ballpoint pen, and rigged high-tensile piano wire around the slide bolt and clock pendulum chime weight with an ice block. At 9:00 PM, while Cornelius was visible drinking in the tavern, the clock chimed, the weight dropped, and the bolt slammed shut.",
    ambience: "clock",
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
        secret: "Miriam knew Thaddeus was terrified someone was tracking his astronomical decoder blueprints.",
        isCulprit: false,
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
    this.suspectHeartRates = { S01: 72, S02: 78, S03: 65, S04: 70 };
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

    // Hub Action Buttons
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

  showChapterBanner(sub, title, onDone) {
    const el = document.getElementById('chapter-overlay');
    if (!el || this.state.settings.reducedMotion) {
      if (onDone) onDone();
      return;
    }
    document.getElementById('chapter-sub').innerText = sub;
    document.getElementById('chapter-title').innerText = title;
    el.classList.add('active');
    setTimeout(() => {
      el.classList.remove('active');
      if (onDone) onDone();
    }, 1500);
  }

  updateCampaignBadges() {
    let solvedCases = [];
    try { solvedCases = JSON.parse(localStorage.getItem('case_closed_solved') || '[]'); } catch (e) {}
    const menuBadge = document.getElementById('menu-campaign-badge');
    if (menuBadge) {
      menuBadge.innerText = `Campaign Progress: ${solvedCases.length} / 4 Cases Mastered`;
    }
    for (let i = 1; i <= 4; i++) {
      const b = document.getElementById(`case-badge-${i}`);
      if (b) {
        if (solvedCases.includes(i)) {
          b.innerText = '✓ SOLVED • RANK S';
          b.classList.add('solved');
        } else {
          b.classList.remove('solved');
          b.innerText = i === 1 ? 'START HERE' : (i === 4 ? 'BONUS ARCHIVE' : 'UNSOLVED');
        }
      }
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
    document.getElementById('hud-score').innerText = `Score: ${this.state.score}`;
    document.getElementById('hud-energy-text').innerText = `Energy ${this.state.energy}/100`;
    document.getElementById('hud-energy-fill').style.width = `${Math.max(0, Math.min(100, this.state.energy))}%`;
  }

  startCase(num) {
    this.state = new GameState();
    this.state.caseNum = num;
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
        { speaker: "Butler James Higgins", charId: "higgins", expr: "earnest", text: "Inspector! Thank heaven you reached Sterling Manor through this storm! The second-floor study was bolted from within when the lights died!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "A four-minute storm blackout at 11:15 PM, a locked study, poisoned Scotch, and a 50-carat diamond missing from the open wall safe..." },
        { speaker: "Lady Evelyn Sterling", charId: "sterling", expr: "nervous", text: "Inspector, this must be madness! No one could have entered Arthur's locked study during the blackout!" },
        { speaker: "Vincent Croft", charId: "croft", expr: "neutral", text: "Keep it swift, Inspector. I was smoking on the dry veranda awning the entire time—Ask anyone you like." },
        { speaker: "Detective Sherlock", charId: "detective", expr: "pointing", text: "Nobody leaves this manor tonight. Let us examine the Study, Parlour, and Veranda—every lie leaves physical traces behind!",
          onFinish: () => this.showChapterBanner("CASE #1 • CHAPTER I", "THE POISONED GLASS OF STERLING MANOR", () => this.openInvestigation()) }
      ];
    } else if (num === 2) {
      script = [
        { speaker: "Conductor Morris", charId: "bert", expr: "earnest", text: "Inspector! We barred all carriage vestibules the instant Victor Sterling collapsed in Compartment 4-A! Zero stops between Wyvern and Glenridge!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "Bitter almonds in his chamomile tea... potassium cyanide. And you say a gentleman in gold eagle cufflinks took the tea tray at 11:40 PM?" },
        { speaker: "Julian Gray", charId: "cruz", expr: "nervous", text: "Mr. Sterling was like a father to me! Why would anyone aboard Carriage #4 poison him?!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "pointing", text: "Carriage #4 is sealed by steel rails and darkness. Let us inspect 4-A, the Galley, and the Club Car to unmask the poisoner!",
          onFinish: () => this.showChapterBanner("CASE #2 • CHAPTER I", "THE LAST TRAIN MYSTERY", () => this.openInvestigation()) }
      ];
    } else if (num === 3) {
      script = [
        { speaker: "Constable Higgins", charId: "higgins", expr: "earnest", text: "Inspector, we had to ram down the heavy oak door! The interior brass slide bolt was thrown solid—it looks like an open-and-shut suicide!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "A puddle of water beneath a locked interior bolt, a grandfather clock chiming at nine, and a modern ballpoint signature on an antiquarian's note?" },
        { speaker: "Cornelius Thorne", charId: "cruz", expr: "neutral", text: "I was drinking at the Black Bull Tavern with ten witnesses! How could anyone murder a man inside a bolted room?!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "pointing", text: "Every locked room is a mechanical riddle waiting to be solved. Inspect the door, the clock, and the manor hall!",
          onFinish: () => this.showChapterBanner("CASE #3 • CHAPTER I", "THE LOCKED ROOM INCIDENT", () => this.openInvestigation()) }
      ];
    } else {
      script = [
        { speaker: "Curator Arthur Vance", charId: "vance", expr: "worried", text: "Disaster, Detective! At 1:15 AM, Rowan Heritage Museum blacked out for four minutes—and the 45-carat Star of Alexandria (Nizam's Royal Neelam) vanished!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "thinking", text: "No exterior doors forced, a surgical 45-degree fiber optic cut, and a basement circuit breaker thrown from inside..." },
        { speaker: "Marcus Cruz", charId: "cruz", expr: "neutral", text: "Don't look at me, Inspector—my 1:15 AM North Wing badge swipe proves I was patrolling upstairs!" },
        { speaker: "Detective Sherlock", charId: "detective", expr: "pointing", text: "Clocks and server logs never lie. Let us inspect the Display Vault, Electrical Substation, and Guard Locker Room!",
          onFinish: () => this.showChapterBanner("CASE #4 (BONUS) • CHAPTER I", "THE MIDNIGHT MUSEUM HEIST", () => this.openInvestigation()) }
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
    if (this.dialogueQueue.length === 0) {
      this.hideDialogue();
      return;
    }
    this.currentDialogue = this.dialogueQueue.shift();
    this.dialogueName.innerText = this.currentDialogue.speaker || "Investigator";
    if (this.currentDialogue.charId) {
      this.showPortrait(this.currentDialogue.charId, this.currentDialogue.expr || 'neutral');
    }

    this.displayedChars = 0;
    this.dialogueText.innerText = '';
    this.dialogueAdvance.style.display = 'none';
    clearInterval(this.typewriterTimer);

    const fullText = this.currentDialogue.text;
    this.typewriterTimer = setInterval(() => {
      if (this.displayedChars < fullText.length) {
        this.displayedChars++;
        this.dialogueText.innerText = fullText.slice(0, this.displayedChars);
        if (this.displayedChars % 2 === 0) {
          this.audio.playTypewriter();
        }
      } else {
        clearInterval(this.typewriterTimer);
        this.typewriterTimer = null;
        this.dialogueAdvance.style.display = 'block';
        if (this.currentDialogue.onFinish) {
          this.currentDialogue.onFinish();
        }
      }
    }, this.state.settings.textSpeed);
  }

  handleDialogueClick() {
    if (this.typewriterTimer) {
      clearInterval(this.typewriterTimer);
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
    clearInterval(this.typewriterTimer);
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
    this.state.activeSuspect = s;
    const isBroken = this.state.brokenAlibis.has(s.id);
    this.showPortrait(s.charId, isBroken ? 'broken' : 'neutral');
    this.updateEKGForSuspect(s);

    const actionsEl = document.getElementById('interrogate-actions');
    actionsEl.innerHTML = '';

    if (s.isWitness) {
      const b = document.createElement('button');
      b.className = 'btn btn-primary';
      b.innerText = 'Request Sworn Testimony';
      b.onclick = () => {
        this.showPortrait(s.charId, 'earnest');
        this.startDialogue([{ speaker: s.name, charId: s.charId, expr: 'earnest', text: s.testimony }]);
      };
      actionsEl.appendChild(b);
    } else {
      // 1. Alibi
      const b1 = document.createElement('button');
      b1.className = 'btn';
      b1.innerText = '1. Inquire about Alibi';
      b1.onclick = () => {
        const expr = isBroken ? 'broken' : 'neutral';
        this.showPortrait(s.charId, expr);
        this.startDialogue([{ speaker: s.name, charId: s.charId, expr: expr, text: s.alibi }]);
      };
      actionsEl.appendChild(b1);

      // 2. Motive
      const b2 = document.createElement('button');
      b2.className = 'btn';
      b2.innerText = '2. Inquire about Motive';
      b2.onclick = () => {
        this.showPortrait(s.charId, 'nervous');
        this.startDialogue([{ speaker: s.name, charId: s.charId, expr: 'nervous', text: s.motive }]);
      };
      actionsEl.appendChild(b2);

      // 3. Confront Contradiction!
      const b3 = document.createElement('button');
      b3.className = 'btn btn-danger';
      b3.innerText = '3. CONFRONT CONTRADICTION!';
      b3.onclick = () => this.openContradictionScreen(s);
      actionsEl.appendChild(b3);
    }

    this.startDialogue([{ speaker: s.name, charId: s.charId, expr: 'neutral', text: s.greeting }]);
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
      if (s.id === "S03") { // Vincent Croft
        if (ev.id === "E04") dismissText = "Lord Arthur's burnt will? What does his family inheritance dispute have to do with me, Inspector? I'm an investor, not his heir! Talk to Lady Evelyn!";
        else if (ev.id === "E05") dismissText = "Dr. Bell's prescription vial? I don't practice medicine, Detective. Go wave that bottle in the doctor's face!";
        else if (ev.id === "E01") dismissText = "Arthur's poisoned whisky glass? I wasn't even in the room! The butler delivered that drink, not me!";
        else dismissText = "What does that prove against me, Detective? I told you, I was smoking peacefully under the veranda awning all evening!";
      } else if (s.id === "S01") { // Lady Evelyn
        if (ev.id === "E03") dismissText = "A gold pocket watch engraved 'V.C.'? Those are Vincent Croft's initials, Inspector, not mine! Why are you showing me Croft's watch?";
        else if (ev.id === "E02") dismissText = "Havana cigar ash? I am a Victorian lady, Detective! I certainly do not smoke imported cigars!";
        else if (ev.id === "E06") dismissText = "Size 10 riding boots? Look at my silk evening slippers! Only a gentleman would wear heavy riding boots in the garden!";
        else dismissText = "That proves nothing against me, Detective! Check your facts before making reckless claims.";
      } else if (s.id === "S02") { // Dr. Bell
        if (ev.id === "E02") dismissText = "Cigar ash? I despise cigar smoke, Detective. It was Mr. Croft smoking Havana cigars on the terrace all evening.";
        else if (ev.id === "E04") dismissText = "Lord Arthur's will? I am the family physician, Detective, not their solicitor. I know nothing of his inheritances.";
        else if (ev.id === "E03") dismissText = "A smashed pocket watch with blood? Heavens, that looks like Mr. Croft's timepiece! Examine the monogram!";
        else dismissText = "That evidence does not contradict my statement, Inspector. Arthur's heart was fragile, though someone stole my cyanide!";
      } else {
        dismissText = `${s.name} shakes their head: 'That clue has nothing to do with my statement, Detective. Re-read my alibi!'`;
      }

      this.openInterrogation();
      this.showPortrait(s.charId, 'neutral');
      this.startDialogue([{ speaker: s.name, charId: s.charId, expr: 'neutral', text: dismissText }]);
      this.showToast("That clue does not contradict this statement. (Tip: Re-read their alibi and observed tell!)", 4000);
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
        this.showToast(`DEDUCTION UNLOCKED: ${match.title}`, 4500);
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
          this.audio.playHiddenClue();
          this.achievements.unlock('timeline_sleuth', this);
          this.state.score += 25;
          this.updateHUD();

          const bEl = document.getElementById('timeline-breakthrough');
          bEl.style.display = 'block';
          bEl.innerHTML = `★ TIMELINE BREAKTHROUGH: You isolated the chronological impossibility! The suspect's timeline is physically incompatible with forensic logs! (+25 Points)`;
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
                           (this.state.caseNum === 3 && (this.state.accusedEvidence === "E01" || this.state.accusedEvidence === "E02"));
    const isAlibiBroken = this.state.brokenAlibis.has(curCase.culpritId);
    const isMotiveCorrect = (this.state.accusedMotive === curCase.motiveKeyword) ||
                            (this.state.caseNum === 3 && (this.state.accusedMotive === "PATENT" || this.state.accusedMotive === "INHERITANCE"));

    const isMaster = isCorrectCulprit && hasKeyEvidence && isAlibiBroken && isMotiveCorrect;

    this.showScreen('verdict-screen');
    this.setBg('assets/backgrounds/courtroom.png');
    this.audio.playGavel();

    const epilogueBtn = document.getElementById('btn-verdict-epilogue');

    if (isMaster) {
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
      caseNum: this.state.caseNum,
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

      if (ev.id === 'E01' && this.state.caseNum === 1) {
        formula = "Prussian Blue Hydrocyanic Acid Assay (FeSO4 + FeCl3)";
        finding = "Potassium Cyanide (KCN) confirmed on crystal rim. Lethal dosage ingested at approximately 11:15 PM.";
        merit = 50;
      } else if (ev.id === 'E03' && this.state.caseNum === 1) {
        formula = "Chronometer Micro-Stress & Forensic Serology";
        finding = "Pocket watch mechanism shattered by violent impact at 11:15 PM. Blood traces match victim; reverse monogram 'V.C.' authenticated.";
        merit = 45;
      } else if (ev.id === 'E02' && this.state.caseNum === 1) {
        formula = "Vuelta Abajo Tobacco Alkaloid Chromatography";
        finding = "Premium Havana tobacco ash confirmed. Matches imported cigars smoked exclusively by Vincent Croft.";
        merit = 40;
      } else if (ev.id === 'E01' && this.state.caseNum === 2) {
        formula = "Prussian Blue Hydrocyanic Acid Assay";
        finding = "Potassium cyanide confirmed in tea dregs. Ingestion occurred exactly 12 minutes prior to demise.";
        merit = 45;
      } else if (ev.id === 'E02' && this.state.caseNum === 3) {
        formula = "Synthetic Aniline Ink Spectroscopy (420nm Absorption)";
        finding = "Forged suicide note written with modern 1894 ballpoint paste, disproving authentic quill pen origin.";
        merit = 45;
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
        this.showToast("Hint: Croft claims he stayed on the dry veranda! Inspect the Persian Rug (E03 Watch), Window Sill (E02 Cigar Ash), and Flowerbed (E06 Mud)!", 7000);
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
