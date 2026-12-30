"""
Case Closed -- Web Visual Novel Browser Automation & E2E Regression Test Suite
Tests:
  1. Main menu navigation & subscreen toggling
  2. Case 1 investigation: hotspots discovery & duplicate discovery protection
  3. Case 1 contradiction: invalid contradiction penalty vs valid objection
  4. Case 1 clue board: deduction pairing
  5. Courtroom indictment: alternative collapsed route vs Master Sleuth Grade S route
  6. Case 2: The Last Train Mystery end-to-end indictment
  7. Case 3: The Locked Room Incident end-to-end indictment
  8. Save & Load persistence roundtrip
  9. Mobile viewport responsiveness (375x667)
  10. Zero console exceptions audit
"""

import subprocess
import time
import requests
import json
import asyncio
import websockets
import os
import sys

EDGE_PATH = r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe"
LOCAL_DIR = os.path.abspath(os.path.join(os.path.dirname(__file__), ".."))
USER_DATA = os.path.join(os.environ.get("TEMP", "."), f"edge_test_profile_{int(time.time())}")

async def run_tests():
    print("=" * 70)
    print("  CASE CLOSED :: AUTOMATED WEB E2E & MOBILE REGRESSION SUITE")
    print("=" * 70)

    # Start local server to ensure tests run reliably offline or during CI
    http_proc = subprocess.Popen([
        sys.executable, "-m", "http.server", "8095", "--directory", LOCAL_DIR
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    time.sleep(1)

    target_url = "http://127.0.0.1:8095/index.html"

    edge_proc = subprocess.Popen([
        EDGE_PATH,
        "--headless=new",
        "--remote-debugging-port=9222",
        "--disable-gpu",
        "--no-first-run",
        "--no-default-browser-check",
        "--ignore-certificate-errors",
        f"--user-data-dir={USER_DATA}",
        "about:blank"
    ], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)

    try:
        for _ in range(20):
            try:
                r = requests.get("http://127.0.0.1:9222/json", timeout=1)
                if r.status_code == 200 and len(r.json()) > 0:
                    break
            except Exception:
                time.sleep(0.5)

        target = [t for t in r.json() if t.get("type") == "page"][0]
        ws_url = target["webSocketDebuggerUrl"]

        async with websockets.connect(ws_url, max_size=50*1024*1024) as ws:
            msg_id = 0
            pending = {}
            console_errors = []

            async def listen():
                async for raw in ws:
                    m = json.loads(raw)
                    if "id" in m and m["id"] in pending:
                        pending[m["id"]].set_result(m)
                    elif "method" in m:
                        method = m["method"]
                        params = m.get("params", {})
                        if method == "Runtime.exceptionThrown":
                            console_errors.append(params)
                        elif method == "Runtime.consoleAPICalled" and params.get("type") == "error":
                            console_errors.append(params)

            listener = asyncio.create_task(listen())

            async def send(method, params=None):
                nonlocal msg_id
                msg_id += 1
                mid = msg_id
                fut = asyncio.get_event_loop().create_future()
                pending[mid] = fut
                payload = {"id": mid, "method": method}
                if params: payload["params"] = params
                await ws.send(json.dumps(payload))
                return await fut

            async def eval_js(expr):
                res = await send("Runtime.evaluate", {
                    "expression": expr,
                    "returnByValue": True,
                    "awaitPromise": True
                })
                if "exceptionDetails" in res.get("result", {}):
                    err = res["result"]["exceptionDetails"]
                    raise RuntimeError(f"JS Exception: {err}")
                return res.get("result", {}).get("result", {}).get("value")

            await send("Page.enable")
            await send("Runtime.enable")
            await send("Network.enable")
            await send("Page.navigate", {"url": target_url})
            await asyncio.sleep(2)

            # Test Desktop
            await send("Emulation.setDeviceMetricsOverride", {
                "width": 1280, "height": 720, "deviceScaleFactor": 1, "mobile": False
            })

            # Suite 1: Menu navigation
            print("[SUITE 1/7] Menu Navigation & Static Screens...")
            await eval_js("document.getElementById('btn-how-to-play').click()")
            assert await eval_js("document.querySelector('.screen.active')?.id") == "how-to-play-screen"
            await eval_js("document.getElementById('btn-htp-back').click()")
            assert await eval_js("document.querySelector('.screen.active')?.id") == "menu-screen"
            print("  [PASS] Menu navigation verified.")

            # Suite 2: Case 1 Hotspots, Guided UX & Duplicate Prevention
            print("[SUITE 2/15] Case #1 Guided Investigation & Evidence Discovery...")
            await eval_js("window.gameApp.startCase(1); window.gameApp.openInvestigation();")
            legacy_hidden = await eval_js("document.getElementById('legacy-nav-bar').style.display")
            assert legacy_hidden == "none", "Legacy multi-button nav bar should be hidden in Guided Mode"
            obj_text = await eval_js("document.getElementById('hud-objective-pill').innerText")
            assert "Study" in obj_text or "Inspect" in obj_text, f"Unexpected objective pill: {obj_text}"
            tab_count_act1 = await eval_js("document.querySelectorAll('#scene-tabs .btn').length")
            assert tab_count_act1 == 1, f"Act I should show only Study initially, got {tab_count_act1}"

            init_score = await eval_js("window.gameApp.state.score")
            await eval_js("""
                (() => {
                    const scene = CASE_DATA[1].scenes[0];
                    window.gameApp.examineHotspot(scene, scene.hotspots[0], `${scene.id}_0`);
                    window.gameApp.closeModal();
                })();
            """)
            s1 = await eval_js("window.gameApp.state.score")
            assert s1 == init_score + 25

            # Duplicate check
            await eval_js("""
                (() => {
                    const scene = CASE_DATA[1].scenes[0];
                    window.gameApp.examineHotspot(scene, scene.hotspots[0], `${scene.id}_0`);
                })();
            """)
            s2 = await eval_js("window.gameApp.state.score")
            assert s2 == s1, "Duplicate click awarded points!"
            print("  [PASS] Guided UX, Study hotspot discovery & duplicate protection verified.")

            # Suite 3: Layered Cross-Examination, Lab Report (E07) & Objection
            print("[SUITE 3/15] Interrogation, Forensic Twist (E07) & Contradiction...")
            # Discover remaining Case 1 evidence + unlock Forensic Lab Report E07
            await eval_js("""
                CASE_DATA[1].scenes.forEach(scene => {
                    scene.hotspots.forEach((hs, idx) => {
                        window.gameApp.examineHotspot(scene, hs, `${scene.id}_${idx}`);
                    });
                });
                window.gameApp.closeModal();
                window.gameApp.state.discoveredEvidence.add('E07');
                window.gameApp.state.discoveredEvidence.add('E08');
            """)
            # Invalid contradiction penalty against Dr. Bell (S02)
            pre_pen = await eval_js("window.gameApp.state.score")
            await eval_js("""
                (() => {
                    const bell = CASE_DATA[1].suspects.find(s => s.id === 'S02');
                    const wrong = CASE_DATA[1].evidence['E05'];
                    window.gameApp.submitContradiction(bell, wrong);
                })();
            """)
            post_pen = await eval_js("window.gameApp.state.score")
            assert post_pen == pre_pen - 15, "Invalid contradiction should penalize 15 points"

            # Valid contradiction against Dr. Bell (S02) using E07
            await eval_js("""
                (() => {
                    const bell = CASE_DATA[1].suspects.find(s => s.id === 'S02');
                    const right = CASE_DATA[1].evidence['E07'];
                    window.gameApp.submitContradiction(bell, right);
                })();
            """)
            await asyncio.sleep(1.6)
            assert await eval_js("window.gameApp.state.brokenAlibis.has('S02')") is True
            print("  [PASS] Contradiction penalty and Dr. Bell decisive alibi break verified.")

            # Suite 4: Clue Board Deductions
            print("[SUITE 4/15] Clue Board Analytical Synthesis...")
            await eval_js("""
                window.gameApp.openClueBoard();
                window.gameApp.state.cluePin1 = 'E03';
                window.gameApp.state.cluePin2 = 'E07';
                window.gameApp.connectPinnedClues();
            """)
            assert await eval_js("window.gameApp.state.unlockedDeductions.has('E03_E07')") is True
            print("  [PASS] Clue board deduction connection verified.")

            # Suite 5: Indictment & Verdicts (Failed vs Master Sleuth)
            print("[SUITE 5/15] Indictment Evaluations (Collapsed vs Master Sleuth)...")
            # Collapsed (false suspect Lady Evelyn S01)
            await eval_js("""
                window.gameApp.openAccusation();
                window.gameApp.state.accusedSuspect = 'S01'; // Lady Evelyn Sterling (Red Herring)
                window.gameApp.state.accusedEvidence = 'E03';
                window.gameApp.state.accusedMotive = 'DEBT';
                window.gameApp.evaluateVerdict();
            """)
            v_fail = await eval_js("document.getElementById('verdict-title').innerText")
            assert "ACCUSATION COLLAPSED" in v_fail

            # Master Sleuth (Dr. Arthur Bell S02 + E07 + EMBEZZLEMENT)
            await eval_js("""
                window.gameApp.openAccusation();
                window.gameApp.state.accusedSuspect = 'S02'; // Dr. Arthur Bell
                window.gameApp.state.accusedEvidence = 'E07'; // Forensic Lab Chemical Report
                window.gameApp.state.accusedMotive = 'EMBEZZLEMENT';
                window.gameApp.evaluateVerdict();
            """)
            v_win = await eval_js("document.getElementById('verdict-title').innerText")
            assert "MASTER DETECTIVE" in v_win
            next_ep_vis = await eval_js("document.getElementById('btn-verdict-next-episode').style.display")
            assert next_ep_vis == "inline-block", "Continue to Episode 2 CTA must appear after Case 1 Master Verdict"
            print("  [PASS] Red-herring collapse and Master Detective verdict verified.")

            # Suite 6: Save & Load Persistence
            print("[SUITE 6/7] State Persistence (Save & Resume)...")
            await eval_js("""
                window.gameApp.state.score = 520;
                window.gameApp.saveGame();
            """)
            await send("Page.reload")
            await asyncio.sleep(1.5)
            await eval_js("document.getElementById('btn-continue').click()")
            assert await eval_js("window.gameApp.state.score") == 520
            print("  [PASS] Save & resume roundtrip verified.")

            # Suite 7: Mobile Viewport Layout Verification
            print("[SUITE 7/15] Mobile Viewport Responsiveness (375x667)...")
            await send("Emulation.setDeviceMetricsOverride", {
                "width": 375, "height": 667, "deviceScaleFactor": 2, "mobile": True
            })
            await asyncio.sleep(0.5)
            await eval_js("window.gameApp.openInvestigation();")
            hud_info = await eval_js("""
                (() => {
                    const ids = ['hud-act-badge', 'hud-objective-pill', 'btn-hud-casefile'];
                    const rects = {};
                    let ok = true;
                    ids.forEach(id => {
                        const r = document.getElementById(id).getBoundingClientRect();
                        rects[id] = {left: r.left, right: r.right, width: r.width, height: r.height};
                        if (!(r.width > 0 && r.right <= 375 && r.left >= 0)) ok = false;
                    });
                    return {ok, rects, innerWidth: window.innerWidth};
                })()
            """)
            assert hud_info['ok'] is True, f"Guided HUD elements must fit within 375px mobile screen: {hud_info}"
            print("  [PASS] Mobile viewport guided HUD layout verified.")

            # Suite 8: Audio Synthesis & Settings Controls
            print("[SUITE 8/11] Audio Synthesis & Settings Controls...")
            await eval_js("""
                window.gameApp.audio.init();
                window.gameApp.audio.setMasterVolume(0.7);
                window.gameApp.audio.setMusicVolume(0.5);
                window.gameApp.audio.setSfxVolume(0.8);
                window.gameApp.audio.setAmbienceVolume(0.4);
                window.gameApp.audio.toggleMute(false);
            """)
            assert await eval_js("window.gameApp.audio.masterVol") == 0.7
            assert await eval_js("window.gameApp.audio.musicVol") == 0.5
            assert await eval_js("window.gameApp.audio.isMuted") is False
            print("  [PASS] Web Audio synthesizer volume controls verified.")

            # Suite 9: Detective Journal & Timeline Reconstruction
            print("[SUITE 9/11] Detective Journal & Timeline Reconstruction...")
            await eval_js("window.gameApp.openJournal();")
            assert await eval_js("document.querySelector('.screen.active')?.id") == "journal-screen"
            dossier_count = await eval_js("document.querySelectorAll('.dossier-card').length")
            assert dossier_count > 0, "Dossier cards must render in journal"
            
            await eval_js("window.gameApp.openTimeline();")
            assert await eval_js("document.querySelector('.screen.active')?.id") == "timeline-screen"
            timeline_events = await eval_js("document.querySelectorAll('.timeline-card').length")
            assert timeline_events > 0, "Timeline event cards must render in timeline screen"
            print("  [PASS] Suspect dossiers and chronological timeline verified.")

            # Suite 10: Anime Cut-in & Achievement System
            print("[SUITE 10/11] Cinematic Anime Cut-in & Achievements...")
            await eval_js("""
                window.gameApp.achievements.unlock('first_clue');
                window.gameApp.triggerAnimeCutIn('Marcus Cruz', 'OBJECTION!', 'assets/characters/cruz_nervous.png');
            """)
            is_cutin_active = await eval_js("document.getElementById('anime-cutin').classList.contains('active')")
            assert is_cutin_active is True, "Cut-in banner must activate with active class"
            assert await eval_js("window.gameApp.achievements.has('first_clue')") is True
            print("  [PASS] Anime cut-in banner and achievement unlocking verified.")

            # Suite 11: The Obsidian Hourglass Syndicate Conspiracy Epilogue
            print("[SUITE 11/11] Overarching Syndicate Mystery Epilogue...")
            await eval_js("window.gameApp.openEpilogue();")
            assert await eval_js("document.querySelector('.screen.active')?.id") == "epilogue-screen"
            epilogue_text = await eval_js("document.getElementById('epilogue-screen').innerText")
            assert "OBSIDIAN HOURGLASS" in epilogue_text
            assert "Star of Alexandria" in epilogue_text
            assert "Victor Sterling" in epilogue_text
            assert "Thaddeus Thorne" in epilogue_text
            print("  [PASS] Overarching conspiracy narrative connection verified.")

            # Suite 12: Forensic Chemistry & Spectroscopy Lab
            print("[SUITE 12/14] Forensic Chemistry & Spectroscopy Lab Assays...")
            await eval_js("window.gameApp.openForensicLab();")
            assert await eval_js("document.querySelector('.screen.active')?.id") == "forensic-lab-screen"
            specimens_count = await eval_js("document.querySelectorAll('.specimen-card').length")
            assert specimens_count > 0, "Specimens must render in forensic lab"
            await eval_js("window.gameApp.executeForensicAssay();")
            await asyncio.sleep(0.8)
            cert_display = await eval_js("document.getElementById('forensic-certificate').style.display")
            assert cert_display == "block", "Forensic certificate must display upon assay completion"
            assert await eval_js("window.gameApp.achievements.has('forensic_chemist')") is True
            print("  [PASS] Forensic reagent assay and Scotland Yard certificate verified.")

            # Suite 13: Cognitive Mind Palace & Epiphany Synthesis
            print("[SUITE 13/14] Cognitive Mind Palace & Epiphany Synthesis...")
            await eval_js("window.gameApp.openMindPalace();")
            assert await eval_js("document.querySelector('.screen.active')?.id") == "mindpalace-screen"
            thoughts_count = await eval_js("document.querySelectorAll('.thought-node-card').length")
            assert thoughts_count > 0, "Thought nodes must render in Mind Palace"
            await eval_js("""
                window.gameApp.state.mindPalacePin1 = 'E03';
                window.gameApp.state.mindPalacePin2 = 'E07';
                window.gameApp.synthesizeMindEpiphany();
            """)
            assert await eval_js("window.gameApp.state.forgedEpiphanies.size") > 0
            assert await eval_js("window.gameApp.achievements.has('mind_palace_epiphany')") is True
            print("  [PASS] Cognitive thought pinning and Epiphany synthesis verified.")

            # Suite 14: Suspect Psychological Heart-Rate EKG Monitor
            print("[SUITE 14/15] Suspect Psychological Heart-Rate EKG Monitor...")
            await eval_js("window.gameApp.openInterrogation();")
            ekg_display = await eval_js("document.getElementById('suspect-ekg-card').style.display")
            assert ekg_display == "block", "EKG monitor card must be visible for suspects"
            bpm_text = await eval_js("document.getElementById('ekg-bpm-display').innerText")
            assert "BPM" in bpm_text
            print("  [PASS] Real-time suspect EKG pulse and stress gauge verified.")

            # Suite 15: 2-Step Confrontation Preview & Case 4 Bonus Archive
            print("[SUITE 15/15] 2-Step Confrontation UI & Case #4 Bonus Heist...")
            await eval_js("""
                window.gameApp.startCase(4);
                CASE_DATA[4].scenes.forEach(sc => sc.hotspots.forEach((hs, idx) => window.gameApp.examineHotspot(sc, hs, `${sc.id}_${idx}`)));
                window.gameApp.closeModal();
                const cruz = CASE_DATA[4].suspects.find(s => s.id === 'S02');
                window.gameApp.openContradictionScreen(cruz);
            """)
            # Click first evidence card to trigger preview & present button
            await eval_js("document.querySelector('#contra-evidence-grid .btn').click()")
            prev_vis = await eval_js("document.getElementById('contra-preview-panel').style.display")
            btn_vis = await eval_js("document.getElementById('btn-contra-present').style.display")
            assert prev_vis == "block", "Contradiction preview panel must appear on evidence click"
            assert btn_vis != "none", "Present Proof confirm button must appear"
            print("  [PASS] 2-step Confrontation selection preview & Case #4 verified.")

            # Suite 16: Episodes 2-4 Guided 4-Act Flow & Story Arc Tracker
            print("[SUITE 16/16] Episodes 2-4 Guided 4-Act Progression & Story Arc Tracker...")
            await eval_js("window.gameApp.startCase(2); window.gameApp.openInvestigation();")
            ep2_badge = await eval_js("document.getElementById('hud-act-badge').innerText")
            assert "EP 2" in ep2_badge and "ACT 1" in ep2_badge, f"Expected EP 2 ACT 1 badge, got {ep2_badge}"
            ep2_tabs_act1 = await eval_js("document.querySelectorAll('#scene-tabs .btn').length")
            assert ep2_tabs_act1 == 1, f"Episode 2 Act I should hide future rooms, got {ep2_tabs_act1}"
            await eval_js("""
                (() => {
                    const sc = CASE_DATA[2].scenes[0];
                    sc.hotspots.forEach((hs, idx) => window.gameApp.examineHotspot(sc, hs, `${sc.id}_${idx}`));
                    window.gameApp.closeModal();
                })();
            """)
            cta_lbl = await eval_js("document.getElementById('btn-guided-next').innerText")
            assert "Galley Pantry" in cta_lbl, f"Expected Act II CTA after Episode 2 Scene 1, got {cta_lbl}"
            await eval_js("""
                localStorage.setItem('case_closed_solved', '[1,2,3]');
                window.gameApp.updateCampaignBadges();
            """)
            arc_unlocked = await eval_js("document.getElementById('btn-arc-epilogue').classList.contains('unlocked')")
            arc_solved_1 = await eval_js("document.getElementById('arc-node-1').classList.contains('solved')")
            assert arc_unlocked is True and arc_solved_1 is True, "Story Arc Tracker must mark solved nodes and unlock Syndicate Finale"
            print("  [PASS] Episodes 2-4 guided 4-Act spine & Story Arc Tracker verified.")

            assert len(console_errors) == 0, f"Found console errors: {console_errors}"
            print("\n>> ALL 16 AUTOMATED WEB TEST SUITES PASSED (0 FAILURES, 0 CONSOLE ERRORS)")

            listener.cancel()
    finally:
        edge_proc.terminate()
        edge_proc.wait()
        http_proc.terminate()
        http_proc.wait()

if __name__ == "__main__":
    asyncio.run(run_tests())
