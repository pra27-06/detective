#include "CaseFile.h"
#include "TerminalUI.h"
#include <iostream>
#include <algorithm>

CaseFile::CaseFile(int caseNumber) : m_caseNumber(caseNumber) {
    if (caseNumber == 1) {
        setupCase1();
    } else if (caseNumber == 2) {
        setupCase2();
    } else if (caseNumber == 3) {
        setupCase3();
    } else if (caseNumber == 4) {
        setupCase4();
    } else {
        setupCase1();
    }
}

void CaseFile::setupCase1() {
    m_caseId = "CASE-01";
    m_title = "The Poisoned Glass of Sterling Manor";
    m_tagline = "Lord Alistair Sterling collapses behind locked doors—yet the brandy holds a secret.";
    m_crimeTime = "11:38 PM, Friday";
    m_locationName = "Sterling Manor, Locked Study, Parlour & Rainy Terrace";
    m_victimName = "Lord Alistair Sterling";

    m_culpritId = "S02"; // Dr. Arthur Bell
    m_keyEvidenceId = "E07"; // Forensic Lab Chemical Report
    m_requiredContradictionId = "E07";
    m_correctMotiveKeyword = "EMBEZZLEMENT";

    m_solutionExplanation =
        "Family physician Dr. Arthur Bell laundered $400,000 from the Sterling Charity Trust (Meridian Clinic) for "
        "the Obsidian Hourglass Syndicate. When Lord Alistair ordered an audit, Dr. Bell swapped Alistair's nightly 11:30 PM "
        "cardiac tonic capsule with lethal Potassium Cyanide—knowing Lady Evelyn slipped harmless Laudanum sleeping "
        "drops into the untouched brandy snifter. At 11:35 PM Bell crossed the storm-soaked terrace (dropping his 'A.B.' "
        "stethoscope cap) and arrived at 11:45 PM feigning shock. Scotland Yard's Forensic Lab Assay (E07) exposed ZERO "
        "cyanide in the brandy and lethal cyanide SOLELY inside Bell's prescribed tonic capsule!";

    m_briefing =
        "At 11:38 PM during a violent storm at Sterling Manor, philanthropist Lord Alistair Sterling collapsed "
        "dead inside his locked Study—minutes after a heated shouting match with partner Vincent Croft. At first "
        "glance, Lady Evelyn's sleeping drops in Alistair's untouched brandy snifter look damning. Yet a torn "
        "$400,000 Charity Trust ledger page stamped with the Obsidian Hourglass seal, a crushed cardiac tonic phial, "
        "and storm-muddy tracks on the veranda point to Dr. Arthur Bell and a darker conspiracy!";

    // Timeline
    m_timeline.push_back({"11:00 PM", "Vincent Croft argues loudly over shipping quotas and leaves dry via the front portico."});
    m_timeline.push_back({"11:15 PM", "Violent thunderstorm & downpour begin, turning the terrace garden path into soft mud."});
    m_timeline.push_back({"11:25 PM", "Lady Evelyn slips into Study, puts mild Laudanum drops in brandy, and finds the wall safe already open."});
    m_timeline.push_back({"11:32 PM", "Lord Alistair swallows his nightly Cardiac Tonic capsule swapped earlier with Potassium Cyanide."});
    m_timeline.push_back({"11:35 PM", "Hobnailed boots cross the muddy terrace (dropping 'A.B.' cap), while Dr. Bell claims he stayed on dry roads!"});
    m_timeline.push_back({"11:45 PM", "Dr. Bell 'arrives' bone-dry at the front gate and immediately blames cyanide in the untouched brandy."});

    // Suspect Eliminations
    m_eliminations.push_back({"S01", "Lady Evelyn Sterling", "Eliminated: Her mild Laudanum drops (E06) were non-lethal; she entered only to retrieve and burn blackmail letters (E05)."});
    m_eliminations.push_back({"S03", "Vincent Croft", "Eliminated: Left via dry front portico before the 11:15 PM downpour; the $400,000 audit targeted Bell's Charity Trust, not shipping."});

    // Objectives
    m_objectives.push_back({"Explore the Study, Parlour, and Rainy Terrace for physical clues", false});
    m_objectives.push_back({"Discover at least 5 pieces of evidence across the manor", false});
    m_objectives.push_back({"Expose suspect contradictions (Lady Evelyn & Dr. Arthur Bell)", false});
    m_objectives.push_back({"Link the Brandy Decoy and Tonic Capsule on Clue Board / Mind Palace", false});

    // Scenes
    CrimeScene studyScene("SCENE_01", "The Master Study (Crime Scene)",
        "The second-floor locked study of Lord Alistair Sterling. A half-full brandy snifter sits on the desk beside a shattered charity ledger.");
    studyScene.addHotspot("Torn Charity Ledger Page (Desk)",
        "Lord Alistair circled a $400,000 discrepancy inside the Sterling Charity Trust (Meridian Clinic)—NOT Vincent Croft's shipping venture.", "E01");
    studyScene.addHotspot("Half-Full Amber Brandy Snifter",
        "Still warm and untouched by Lord Alistair's lips—yet cloudy sedative residue swirls near the bottom.", "E03");
    studyScene.addHotspot("Crushed Cardiac Tonic Phial (Wastebasket)",
        "Prescriber label: Dr. A. Bell. The discarded gelatin capsule shells smell strongly of bitter almonds beneath fireplace ash.", "E04");
    m_scenes.push_back(studyScene);

    CrimeScene parlourScene("SCENE_02", "The Drawing Room & Parlour",
        "A warm Victorian parlour with a crackling marble hearth, velvet armchair, and crystal bar cart.");
    parlourScene.addHotspot("Charred Blackmail Ribbon (Fireplace)",
        "Scorched cream envelope fragments and violet silk ribbon bearing Evelyn's younger sister's monogram—NOT financial records.", "E05");
    parlourScene.addHotspot("Evelyn's Mild Sleep-Drop Vial (Bar Cart)",
        "Prescribed Laudanum Mild Tincture ('Induces light sleep; non-lethal in small doses'). Matches the cloudy drops in E03.", "E06");
    parlourScene.addHotspot("Scotland Yard Toxicology Kit (Sideboard)",
        "Gas Chromatography comparison proves the Brandy (E03) holds ZERO cyanide—lethal Potassium Cyanide was SOLELY in Bell's Tonic Capsule (E04)!", "E07");
    m_scenes.push_back(parlourScene);

    CrimeScene terraceScene("SCENE_03", "The Rain-Swept Terrace",
        "A stone veranda overlooking the storm-drenched garden path. Fresh clay prints lead beneath the study balcony.");
    terraceScene.addHotspot("Muddy Hobnailed Footprints & 'A.B.' Cap",
        "Fresh mud tracks formed AFTER the 11:15 PM rain, beside a dropped silver stethoscope cap engraved 'A.B.'", "E02");
    terraceScene.addHotspot("Gatekeeper's Storm & Arrival Ledger",
        "Proves Croft exited dry at 11:05 PM before rain fell, whereas Dr. Bell arrived dry at 11:45 PM after already entering via the garden!", "E08");
    m_scenes.push_back(terraceScene);

    // Evidence
    Evidence e1("E01", "Torn Charity Ledger Page", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "Alistair circled a $400,000 embezzlement discrepancy in Dr. Bell's Sterling Charity Trust—bearing a faint crimson Obsidian Hourglass watermark.",
        "Study Desk (Master Study)", false, false);

    Evidence e2("E02", "Muddy Footprints & Stethoscope Cap ('A.B.')", EvidenceCategory::PHYSICAL, EvidenceRelevance::CRITICAL_KEY,
        "Hobnailed boot tracks formed AFTER the 11:15 PM rain beside a silver stethoscope cap engraved 'A.B.'",
        "Garden Mud Path (Terrace)", true, false);

    Evidence e3("E03", "Half-Full Amber Brandy Snifter", EvidenceCategory::FORENSIC, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "Untouched by Lord Alistair's lips; contains only Evelyn's mild sleeping tincture (ZERO cyanide).",
        "Side Table (Master Study)", false, true);

    Evidence e4("E04", "Crushed Cardiac Tonic Phial", EvidenceCategory::FORENSIC, EvidenceRelevance::CRITICAL_KEY,
        "Prescribed by Dr. Arthur Bell for 11:30 PM nightly use. Smells strongly of Potassium Cyanide beneath ash.",
        "Hearth Wastebasket (Master Study)", true, false);

    Evidence e5("E05", "Charred Blackmail Ribbon Fragments", EvidenceCategory::DOCUMENT, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "Burned envelope fragments belonging to Evelyn's younger sister—explaining why Evelyn slipped into the Study.",
        "Marble Hearth (Parlour)", false, true);

    Evidence e6("E06", "Evelyn's Mild Sleep-Drop Vial", EvidenceCategory::FORENSIC, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "Harmless Laudanum Mild Tincture ('non-lethal'). Clears Lady Evelyn of murder while explaining the brandy drops.",
        "Parlour Bar Cart", false, true);

    Evidence e7("E07", "Forensic Lab Chemical Report", EvidenceCategory::FORENSIC, EvidenceRelevance::CRITICAL_KEY,
        "DECISIVE TWIST: Brandy (E03) tests NEGATIVE for cyanide. Lethal Potassium Cyanide was SOLELY inside Dr. Bell's Tonic Capsule (E04)!",
        "Scotland Yard Assay / Parlour Kit", true, false);

    Evidence e8("E08", "Master Storm & Gatekeeper Timeline", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "11:05 PM Croft exits dry -> 11:15 PM Downpour -> 11:32 PM Fatal capsule -> 11:35 PM Terrace tracks ('A.B.') -> 11:45 PM Bell 'arrives' dry.",
        "Terrace Gatehouse Ledger", false, false);

    m_allEvidence["E01"] = e1;
    m_allEvidence["E02"] = e2;
    m_allEvidence["E03"] = e3;
    m_allEvidence["E04"] = e4;
    m_allEvidence["E05"] = e5;
    m_allEvidence["E06"] = e6;
    m_allEvidence["E07"] = e7;
    m_allEvidence["E08"] = e8;

    // Suspects
    auto evelyn = std::make_shared<Suspect>("S01", "Lady Evelyn Sterling", "Widow & Prime Red Herring",
        "Composed, guarded, pale knuckles gripping a lace handkerchief",
        "Spare me your condolences, Detective. Find out who destroyed my husband's study.",
        "I remained upstairs in my parlour all evening—I never spiked any glass or burned anything in the hearth!",
        "Alistair and I had our storms, Detective, not poison.",
        false, "", "", "Cleared of Murder: Used mild sleeping drops only to retrieve her sister's blackmail letters (E05).");
    evelyn->addTopic("alibi", "People mistake silence for guilt. I sat by the Parlour hearth after 11:20 PM.");
    evelyn->addTopic("motive", "If you assume a wife wants her husband dead, you know nothing of how lonely this manor was.");
    evelyn->addContradiction("blackmail", "I never entered his Study or burned anything in the parlour hearth!",
        "E05", "Lady Evelyn covers her mouth in shock: 'My sister's letters... Fine! Yes, I slipped mild sleeping drops (E06) into his brandy at 11:25 PM to open his safe—but the safe was ALREADY cracked and Alistair wouldn't drink! I burned the letters and fled!'");
    evelyn->addConditionalTopic("drops", "E06", "Confront with Mild Sleep Drops (E06)",
        "Lady Evelyn breathes unsteadily: 'They were harmless sleeping drops—he never touched the brandy! I feared I had killed him until now...'");

    auto bell = std::make_shared<Suspect>("S02", "Dr. Arthur Bell", "Family Physician & Trust Director",
        "Polishes spectacles slowly to conceal trembling fingers; damp left coat cuff",
        "A tragic cardiovascular failure, Detective. No need to torment a grieving household.",
        "I drove up the front gravel driveway at 11:45 PM—bone dry—never stepping onto the muddy garden paths, and smelled bitter almonds in his brandy!",
        "Alistair was my closest patron and Chairman of the Sterling Charity Trust.",
        true,
        "Dr. Bell freezes mid-sentence, spectacles slipping from his fingers: 'You smelled bitter almonds in the BRANDY, Doctor?! Impossible—our Forensic Assay (E07) proves the brandy holds ZERO cyanide! Only Evelyn's mild sleeping drops! The Potassium Cyanide was ONLY inside the tonic capsule YOU prescribed!'",
        "Bell's composed mask collapses into panic: 'Alistair discovered the $400,000 Meridian Clinic transfers for the Obsidian Hourglass Syndicate! I swapped his 11:30 PM tonic capsule, slipped across the muddy terrace at 11:35 PM to retrieve the bottle—and thought Evelyn's brandy would take the blame! Curse that assay!'",
        "Guilty: Swapped Alistair's 11:30 PM cardiac tonic capsule with Potassium Cyanide to silence the $400,000 Obsidian Hourglass audit.");
    bell->addTopic("alibi", "I arrived at 11:45 PM up the dry gravel drive and immediately diagnosed cyanide in his brandy snifter.");
    bell->addTopic("motive", "Thirty years of medical service at the Meridian Clinic—why would I harm my greatest patron?");
    bell->addContradiction("assay", "Tragic! The moment I sniffed that brandy snifter, I smelled bitter almonds—classic cyanide poisoning in his drink!",
        "E07", "OBJECTION! 'Dr. Bell, you claim the brandy held bitter almonds—yet Scotland Yard's Forensic Report (E07) proves ZERO cyanide in the brandy! Lethal Potassium Cyanide was ONLY inside YOUR 11:30 PM cardiac tonic capsule (E04)!' Dr. Bell breaks down completely.");
    bell->addContradiction("terrace", "I never stepped foot on the muddy terrace paths after the storm began!",
        "E02", "You hold up the muddy cast and engraved cap: 'Hobnailed tracks formed AFTER the 11:15 PM rain—beside your silver stethoscope cap engraved A.B.!' Dr. Bell's composure cracks.");
    bell->addConditionalTopic("ledger", "E01", "Confront with $400,000 Trust Discrepancy (E01)",
        "Dr. Bell's jaw tightens: 'Meridian Clinic transfers? Merely accounting reclassifications—you have no proof I entered the study!'");

    auto croft = std::make_shared<Suspect>("S03", "Vincent Croft", "Shipping Partner (Cleared Red Herring)",
        "Blustery, defensive, yet polished boots are completely dry and free of clay",
        "Careful, Inspector! Raising my voice at eleven o'clock isn't murder!",
        "Yes, we shouted over shipping quotas at 11:00 PM—then I walked out the dry front portico before the rain hit!",
        "Dead partners don't sign freight mergers, Detective.",
        false, "", "", "Eliminated: Gatekeeper ledger confirms Croft exited dry at 11:05 PM prior to the 11:15 PM storm.");
    croft->addTopic("alibi", "Check my boots! Not a speck of storm clay on them! I drove off before 11:15 PM.");
    croft->addTopic("motive", "Alistair threatened a shipping audit, sure—but the missing $400,000 was in Bell's Charity Trust, not my ships!");
    croft->addContradiction("storm", "Everyone blames me just because we shouted at eleven o'clock!",
        "E08", "Croft nods gruffly: 'Exactly—the Master Storm Timeline proves I exited dry at 11:05 PM! Look at who slipped across the wet garden at 11:35 PM!'");
    croft->addConditionalTopic("trust", "E01", "Discuss Charity Trust Audit (E01)",
        "Croft scoffs: 'See? Four hundred grand vanished from the Charity Trust! Ask the good Doctor where that money went!'");

    m_characters.push_back(evelyn);
    m_characters.push_back(bell);
    m_characters.push_back(croft);

    // Witness
    auto higgins = std::make_shared<Witness>("W01", "James Higgins", "Head Butler",
        "Dignified, composed, trembling hands clutching silver tray",
        "Thank heavens Scotland Yard is here! This storm brings dark tidings over Sterling Manor.",
        "At 11:25 PM I saw Lady Evelyn slip out of the Study and burn papers in the Parlour hearth! Yet Mr. Croft stormed out dry at 11:05 PM before the downpour, while Dr. Bell didn't arrive at the front gate until 11:45 PM.",
        "11:35 PM", "E02");
    higgins->addTopic("evelyn", "I feared Lady Evelyn had poisoned him in desperation—yet why did she leave the brandy nearly full?");
    higgins->addTopic("croft", "Mr. Croft's boots were bone dry when he stepped off the front portico at 11:05 PM.");
    higgins->addTopic("bell", "Curious now that you mention it, Detective—Dr. Bell's left cuff felt damp beneath his overcoat despite claiming dry roads.");
    m_characters.push_back(higgins);

    // ClueBoard deductions
    m_clueBoard.registerValidDeduction("E03", "E07",
        "The Brandy Decoy",
        "The half-full brandy held only mild Laudanum—it did NOT kill Lord Alistair!");
    m_clueBoard.registerValidDeduction("E04", "E07",
        "The Poisoned Heart Capsule",
        "Lethal Potassium Cyanide was hidden solely inside Dr. Bell's prescribed 11:30 PM tonic capsule!");
    m_clueBoard.registerValidDeduction("E02", "E01",
        "Charity Fraud & Storm Intrusion",
        "The $400,000 Charity Trust audit and 'A.B.' stethoscope cap in storm mud put Dr. Bell at the Study!");

    // Mind Palace Cognitive Epiphanies
    m_mindPalace.registerEpiphanyFormula("EPI_C1_1", "The Brandy Misdirection",
        "Evelyn spiked the brandy only with harmless sleep drops—Bell used the brandy as cover for his poisoned capsule!",
        "E03", "E07", 50);
    m_mindPalace.registerEpiphanyFormula("EPI_C1_2", "Charity Embezzlement & Storm Tracks",
        "Dr. Bell laundered $400,000 from the Charity Trust and crossed the storm-soaked terrace leaving his 'A.B.' cap!",
        "E02", "E01", 50);
}

void CaseFile::setupCase2() {
    m_caseId = "CASE-02";
    m_title = "The Last Train Mystery";
    m_tagline = "A ruthless financier is poisoned inside an express train compartment.";
    m_crimeTime = "11:45 PM, Saturday";
    m_locationName = "Express Carriage #4, Trans-County Night Liner to Glenridge";
    m_victimName = "Victor Sterling (Rail & Shipping Magnate)";

    m_culpritId = "S01"; // Julian Gray
    m_keyEvidenceId = "E02"; // Antique Gold Eagle Cufflink
    m_requiredContradictionId = "E02";
    m_correctMotiveKeyword = "EMBEZZLEMENT";

    m_solutionExplanation = 
        "Julian Gray had embezzled £60,000 from Victor Sterling's transport accounts. Earlier that evening, "
        "Victor confronted Gray with an audit letter and promised to hand him over to Scotland Yard at Glenridge. "
        "Knowing his ruin was imminent, Gray wore his master's spare gold eagle cufflinks to impersonate Sterling "
        "when receiving the chamomile tea from Conductor Morris at 11:40 PM. He poisoned the cup with potassium cyanide "
        "and fled back to his compartment, violently tearing off his left cufflink in the door runner track.";

    m_briefing = 
        "Aboard the midnight express traversing the Blackwood Tunnel, tycoon Victor Sterling was found dead "
        "in private Compartment 4-A, slumped over an unfinished cup of chamomile tea. The train made no stops "
        "between Wyvern and Glenridge. The poison was fast-acting, and the killer must be in Carriage #4.";

    // Timeline
    m_timeline.push_back({"10:50 PM", "Express Night Liner departs Wyvern Station on express run to Glenridge."});
    m_timeline.push_back({"11:15 PM", "Nora Vance enters the Club Car and orders spirits, starting a continuous tab."});
    m_timeline.push_back({"11:25 PM", "Dr. Finch reads medical journals in Compartment 4-D."});
    m_timeline.push_back({"11:30 PM", "Victor Sterling confronts Julian Gray with the £60,000 embezzlement audit letter."});
    m_timeline.push_back({"11:35 PM", "Victor rings the carriage steward for chamomile tea."});
    m_timeline.push_back({"11:38 PM", "Chef Hayes brews fresh tea in the galley kettle (tested toxin-free)."});
    m_timeline.push_back({"11:40 PM", "Conductor Morris delivers tray; Gray accepts it wearing eagle cufflinks and poisons cup."});
    m_timeline.push_back({"11:45 PM", "Train enters Blackwood Tunnel; Victor drinks poisoned tea and dies instantly."});

    // Eliminations
    m_eliminations.push_back({"S02", "Nora Vance", "Eliminated: Continuous Club Car bar register and bartender testimony confirm she never left the lounge between 11:15 and 11:55 PM."});
    m_eliminations.push_back({"S03", "Dr. Alistair Finch", "Eliminated: His traveling medical satchel has 100% intact manufacturer wax seals on all poison ampoules."});
    m_eliminations.push_back({"S04", "Chef Gregory Hayes", "Eliminated: The galley kettle and tea canister were forensically tested and found completely pure and untainted."});

    // Objectives
    m_objectives.push_back({"Search Compartment 4-A, Doctor's Cabin, and the Club Car", false});
    m_objectives.push_back({"Discover at least 5 pieces of evidence", false});
    m_objectives.push_back({"Confront suspects with physical contradictions", false});
    m_objectives.push_back({"Connect clues on Clue Board to establish method of delivery", false});

    // Scenes
    CrimeScene compScene("SCENE_01", "Compartment 4-A (Crime Scene)", 
        "The luxurious mahogany-paneled compartment of Victor Sterling. The victim sits motionless.");
    compScene.addHotspot("Victim's Table & Teacup", 
        "A porcelain cup containing dregs smelling sharply of bitter almonds.", "E01");
    compScene.addHotspot("Sliding Door Runner Track", 
        "Wedged in the bronze runner track of the compartment door is a shiny metallic object.", "E02");
    compScene.addHotspot("Sterling's Leather Briefcase", 
        "The lock was picked. Inside is a torn draft regarding an embezzlement audit.", "E03");
    m_scenes.push_back(compScene);

    CrimeScene doctorScene("SCENE_02", "Compartment 4-D (Dr. Finch's Quarters)", 
        "A tidy compartment with medical textbooks, traveling valises, and an apothecary kit.");
    doctorScene.addHotspot("Black Medical Doctor's Bag", 
        "A leather satchel containing surgical tools and sealed medical ampoules.", "E04");
    doctorScene.addHotspot("Steward's Galley Cupboard", 
        "An unmarked glass bottle resting on a galley shelf near baking ingredients.", "E06");
    m_scenes.push_back(doctorScene);

    CrimeScene loungeScene("SCENE_03", "The Club Car (Dining & Lounge)", 
        "A velvet-lined lounge car at the rear of Carriage #4 with polished walnut tables.");
    loungeScene.addHotspot("Bar Order Register", 
        "The head bartender's log of beverages signed continuously throughout the journey.", "E05");
    loungeScene.addHotspot("Briefcase in Luggage Net", 
        "A folder containing a legal injunction draft regarding corporate shipping disputes.", "E07");
    loungeScene.addHotspot("Conductor's Service Delivery Sheet", 
        "A clipboard documenting room delivery orders, timestamps, and staff initials.", "E08");
    m_scenes.push_back(loungeScene);

    // Evidence
    Evidence e1("E01", "Teacup with Bitter Almond Residue", EvidenceCategory::FORENSIC, EvidenceRelevance::SUPPORTING_PROOF,
        "A porcelain teacup containing traces of chamomile tea and a lethal dose of potassium cyanide.",
        "Victim's Table (Compartment 4-A)", false, false);

    Evidence e2("E02", "Antique Gold Eagle Cufflink", EvidenceCategory::PHYSICAL, EvidenceRelevance::CRITICAL_KEY,
        "An 18k gold cufflink engraved with an eagle. Torn off a sleeve and dropped in the door track.",
        "Sliding Door Track (Compartment 4-A)", true, false);

    Evidence e3("E03", "Torn Embezzlement Audit Letter", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "A letter from Sterling demanding Gray surrender at Glenridge for £60,000 transferred to Obsidian Hourglass shell firms.",
        "Leather Briefcase (Compartment 4-A)", false, false);

    Evidence e4("E04", "Dr. Finch's Sealed Ampoules", EvidenceCategory::FORENSIC, EvidenceRelevance::SUPPORTING_PROOF,
        "Dr. Finch's medical bag. Every poison ampoule has unbroken wax seals intact.",
        "Medical Bag (Compartment 4-D)", false, false);

    Evidence e5("E05", "Dining Car Bar Tab & Receipts", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "Continuous register record showing Nora Vance was billed for drinks at 11:20, 11:35, and 11:50 PM.",
        "Bar Register (Club Car)", false, false);

    Evidence e6("E06", "Unmarked Galley Chemical Vial", EvidenceCategory::PHYSICAL, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "An amber glass bottle in Chef Hayes's pantry. Testing reveals high-strength concentrated vanilla extract.",
        "Galley Cupboard (Doctor Scene)", false, true);

    Evidence e7("E07", "Hostile Takeover Injunction Draft", EvidenceCategory::DOCUMENT, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "Legal papers drafted by Nora Vance seeking a court restraining order against Sterling's buyout.",
        "Luggage Net (Club Car)", false, true);

    Evidence e8("E08", "Conductor's Delivery Sheet", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "Logs tea leaving galley at 11:38 PM, confirming poison was introduced in the corridor before delivery.",
        "Service Clipboard (Club Car)", false, false);

    m_allEvidence["E01"] = e1;
    m_allEvidence["E02"] = e2;
    m_allEvidence["E03"] = e3;
    m_allEvidence["E04"] = e4;
    m_allEvidence["E05"] = e5;
    m_allEvidence["E06"] = e6;
    m_allEvidence["E07"] = e7;
    m_allEvidence["E08"] = e8;

    // Suspects
    auto gray = std::make_shared<Suspect>("S01", "Julian Gray", "Personal Secretary",
        "Trembling, pale, continually adjusting his shirt cuffs",
        "Detective, I am utterly shattered! Mr. Sterling was like a father to me!",
        "I retired to Compartment 4-C at 11:30 PM to sleep. I never saw Mr. Sterling again until the train stopped.",
        "I was entirely dependent on Mr. Sterling for my livelihood and future.",
        true,
        "Gray's eyes bulge as you produce the eagle cufflink. He tugs at his left sleeve, revealing a frayed buttonhole! 'No... that cannot be!'",
        "Gray collapses into a chair, weeping. 'He found the offshore books. He was having inspectors arrest me at Glenridge! When the conductor walked up with his tea tray, I took it, slipped cyanide powder into the cup, and set it on his table while he was in the lavatory. I had no choice!'",
        "Guilty: Poisoned the tea to prevent being arrested at the destination.");
    gray->addTopic("alibi", "I was sound asleep in Compartment 4-C from 11:30 PM onwards. I never walked the corridor!");
    gray->addTopic("motive", "Why would I harm my benefactor? Without him, I have nothing.");
    gray->addContradiction("alibi", "I was sound asleep in Compartment 4-C from 11:30 PM onwards and never touched the door!",
        "E02", "You present the gold eagle cufflink found in the runner track: 'This was ripped from your shirt cuff at 11:40 PM when the tea was delivered!' Gray stares at his bare left wrist in horror.");
    gray->addContradiction("audit", "Mr. Sterling and I had a wonderful professional relationship with zero financial issues.",
        "E03", "You unfold the audit letter: 'This letter in Sterling's handwriting states he discovered your sixty-thousand-pound theft and arranged your arrest tonight!' Gray stammers helplessly.");
    gray->addConditionalTopic("cufflink", "E02", "Confront with Eagle Cufflink (E02)",
        "Gray breaks into a cold sweat: 'That cufflink... Mr. Sterling owned a matching set! He must have dropped it himself!'");

    auto nora = std::make_shared<Suspect>("S02", "Nora Vance", "Shipping Competitor",
        "Aristocratically poised, calculating, sipping ice water",
        "Sterling's corporate brutality earned him enemies everywhere, Detective. But I fight in courts, not with poisons.",
        "I spent the entire journey from 11:15 PM onward in the Club Car enjoying spirits with fellow travelers.",
        "Sterling was buying up my shipping debts to force an aggressive buyout.",
        false, "", "", "Bar register E05 and passengers confirm she never left the Club Car.");
    nora->addTopic("alibi", "Ask the bartender or passengers in the lounge. I never departed the Club Car between 11:15 PM and midnight.");
    nora->addTopic("motive", "I despised his commercial greed, yes. But murder would throw his conglomerate into receivership, harming our industry.");
    nora->addConditionalTopic("lawsuit", "E07", "Ask about Injunction Papers (E07)",
        "Nora smiles coolly: 'Yes, my attorneys were filing an injunction on Monday. That is how civilized businessmen resolve corporate disputes.'");

    auto finch = std::make_shared<Suspect>("S03", "Dr. Alistair Finch", "Physician",
        "Bespectacled, weary, holding a medical journal",
        "Good evening. I attempted resuscitation when the conductor shouted, but cyanosis had already taken hold.",
        "I was reading clinical journals in Compartment 4-D until the emergency whistle blew.",
        "Sterling sued my hospital board years ago, but the matter was settled long ago.",
        false, "", "", "Medical satchel E04 has unbroken manufacturer wax seals on all lethal drugs.");
    finch->addTopic("alibi", "I was in Compartment 4-D reading. The train's rhythm makes for excellent concentration.");
    finch->addTopic("poison", "The almond aroma is unmistakable. Cyanide arrests cellular respiration in seconds.");
    finch->addContradiction("bag", "I carry emergency drugs in my bag, but none of my supplies could possibly have been used.",
        "E04", "Finch opens his medical kit with steady hands: 'As you can verify, every single ampoule seal is intact from the Edinburgh laboratory. Nothing was opened.'");

    auto chef = std::make_shared<Suspect>("S04", "Gregory Hayes", "Train Galley Chef",
        "Stout, flour-dusted apron, defensive demeanor",
        "I cook the meals and boil the kettles, Officer! I don't meddle with what happens in passenger compartments!",
        "I was in the pantry galley preparing late supper trays from 11:15 to 11:50 PM.",
        "Sterling fired me last year from the Great Western line, but I bear no grudges.",
        false, "", "", "Galley kettle and tea tins tested negative for all poisons.");
    chef->addTopic("alibi", "I was at the galley stove boiling water. The conductor carried the tray out.");
    chef->addTopic("kettle", "My tea kettle was clean as a whistle. If there was poison, it was put in after it left my kitchen!");
    chef->addConditionalTopic("vial", "E06", "Ask about Galley Amber Vial (E06)",
        "Chef Hayes laughs nervously: 'That bottle? Smell it! It's pure vanilla extract for the bread pudding!'");

    m_characters.push_back(gray);
    m_characters.push_back(nora);
    m_characters.push_back(finch);
    m_characters.push_back(chef);

    // Witness
    auto morris = std::make_shared<Witness>("W01", "Conductor Morris", "Chief Train Conductor",
        "Crisp uniform, gold pocket watch, earnest expression",
        "A dreadful incident on my carriage, Detective. I pride myself on safety.",
        "At 11:40 PM, I delivered the chamomile tea ordered for Compartment 4-A. A gentleman opened the door wearing distinctive gold eagle cufflinks, took the tray, and said Mr. Sterling was resting.",
        "11:40 PM", "E02");
    morris->addTopic("cufflinks", "Those gold eagle cufflinks gleamed under my lantern. The person taking the tray had them on both wrists.");
    m_characters.push_back(morris);

    // ClueBoard deductions
    m_clueBoard.registerValidDeduction("E01", "E02", 
        "The Poisoner's Calling Card", 
        "The tea was accepted and poisoned by the person wearing the eagle cufflink dropped at the doorway.");
    m_clueBoard.registerValidDeduction("E02", "E03", 
        "Desperate Cover-Up", 
        "Julian Gray faced criminal ruin from the embezzlement audit, providing the exact urgent motive to kill before arrival.");
    m_clueBoard.registerValidDeduction("E01", "E08",
        "Corridor Poisoning Point",
        "The delivery sheet and pure galley kettle prove the cyanide was introduced into the cup in the hallway right at 11:40 PM.");

    // Mind Palace Cognitive Epiphanies
    m_mindPalace.registerEpiphanyFormula("EPI_C2_1", "The Embezzlement Poison Trap",
        "Julian Gray used potassium cyanide in the silver samovar to silence Sterling before the Glenridge audit!",
        "E01", "E02", 50);
    m_mindPalace.registerEpiphanyFormula("EPI_C2_2", "Desperate Cover-Up",
        "Julian Gray faced criminal ruin from the embezzlement audit, providing the exact urgent motive to kill before arrival.",
        "E02", "E03", 50);
}

void CaseFile::setupCase3() {
    m_caseId = "CASE-03";
    m_title = "The Locked Room Incident";
    m_tagline = "An eccentric clockmaker is shot dead behind bolted doors and barred windows.";
    m_crimeTime = "9:00 PM, Sunday";
    m_locationName = "The Clock Tower Study, Thorne Manor";
    m_victimName = "Thaddeus Thorne (Master Horologist)";

    m_culpritId = "S01"; // Cornelius Thorne
    m_keyEvidenceId = "E01"; // Friction-Scorched Piano Wire & Ice Residue
    m_requiredContradictionId = "E02"; // Ballpoint signature on suicide note
    m_correctMotiveKeyword = "INHERITANCE";

    m_solutionExplanation = 
        "Cornelius Thorne shot his uncle at 8:15 PM after discovering he was being disinherited. To stage an impossible "
        "locked-room suicide, Cornelius used horological trickery: he looped high-tensile piano wire around the interior slide bolt, "
        "threaded it through the door seam, and tied it to a counterweight held by an ice block inside the grandfather clock. "
        "At 9:00 PM, while Cornelius was openly drinking at the Black Bull Tavern, the clock chimed, releasing the falling weight, "
        "which pulled the iron bolt shut from the outside. The ice melted into a puddle, leaving behind only scorch marks.";

    m_briefing = 
        "At 9:30 PM, police responded to a gunshot report at Thorne Manor. The third-floor study door "
        "was locked from the inside with a heavy iron slide bolt. The high window was sealed with iron "
        "bars. Police had to batter down the door. Inside, master clockmaker Thaddeus Thorne was dead "
        "at his desk with a bullet wound to the chest and a suicide note beside him. Every locked room has a secret.";

    // Timeline
    m_timeline.push_back({"07:30 PM", "Butler Silas Vance serves Thorne chamomile tea in the clock tower study."});
    m_timeline.push_back({"07:45 PM", "Cornelius Thorne arrives; angry shouting heard regarding patent revocations."});
    m_timeline.push_back({"08:00 PM", "Locksmith Miriam Black arrives to demand royalties; departs at 8:15 PM."});
    m_timeline.push_back({"08:15 PM", "Cornelius shoots Thaddeus; types suicide note with modern ballpoint signature."});
    m_timeline.push_back({"08:20 PM", "Cornelius rigs piano wire from bolt to grandfather clock weight with ice counter-release."});
    m_timeline.push_back({"08:30 PM", "Cornelius arrives at Black Bull Tavern, ordering pints and establishing public alibi."});
    m_timeline.push_back({"09:00 PM", "Grandfather clock chimes 9:00 PM; ice releases weight, sliding the door bolt shut."});
    m_timeline.push_back({"09:30 PM", "Constable Higgins arrives and splinters the door frame to enter."});

    // Eliminations
    m_eliminations.push_back({"S02", "Miriam Black", "Eliminated: Omnibus conductor ticket stub E08 confirms she boarded the 8:30 PM omnibus at the crossroads."});
    m_eliminations.push_back({"S03", "Silas Vance", "Eliminated: Verified polishing 24 pieces of estate silver in pantry; severe arthritis makes high-tension wire manipulation impossible."});
    m_eliminations.push_back({"S04", "Evelyn Cross", "Eliminated: Western Union telegraph dispatch confirms she was in London drafting legal briefs at 8:45 PM."});

    // Objectives
    m_objectives.push_back({"Examine the Study Door, Grandfather Clock, and Manor Hall", false});
    m_objectives.push_back({"Discover at least 5 pieces of evidence", false});
    m_objectives.push_back({"Expose contradictions in Cornelius's locked room suicide story", false});
    m_objectives.push_back({"Connect clues on Clue Board to unravel the clockwork mechanism", false});

    // Scenes
    CrimeScene studyScene("SCENE_01", "The Third Floor Clock Tower Study", 
        "A grand room filled with ticking pendulums, brass gears, and horological tools. Gunsmoke lingers.");
    studyScene.addHotspot("The Heavy Oak Door & Bolt", 
        "The splintered door frame. The iron slide bolt has a scorched groove and a small puddle of water underneath.", "E01");
    studyScene.addHotspot("Thorne's Desk & Suicide Note", 
        "A typed note reads: 'Forgive me, my work is complete.' The signature is in modern blue ballpoint ink.", "E02");
    studyScene.addHotspot("Discarded Teacup on Mantel", 
        "A teacup containing herbal residue. Smells strongly of calming valerian root.", "E07");
    m_scenes.push_back(studyScene);

    CrimeScene clockScene("SCENE_02", "The Grandfather Chime Clock", 
        "A towering eight-foot horological clock ticking steadily near the study door.");
    clockScene.addHotspot("Internal Weight Escapement Reel", 
        "Inside the clock casing, an auxiliary wire spool has been spliced into the 9:00 PM chime hammer mechanism.", "E03");
    clockScene.addHotspot("Manor Veranda Flagstones", 
        "A set of specialized lock skeleton picks lying near the garden flowerbed.", "E06");
    m_scenes.push_back(clockScene);

    CrimeScene foyerScene("SCENE_03", "The Manor Entrance Hall & Wardrobe", 
        "The grand entrance hall where visitors leave their coats and canes.");
    foyerScene.addHotspot("Cornelius's Discarded Greatcoat", 
        "In the pocket of Cornelius Thorne's tweed coat: a coil of 0.5mm piano wire and watchmaker's wax.", "E04");
    foyerScene.addHotspot("Writing Bureau in the Hall", 
        "A legal draft from Thorne's solicitor revoking Cornelius's inheritance and patent co-ownership.", "E05");
    foyerScene.addHotspot("Side Table Mail Tray", 
        "An omnibus passenger ticket stub stamped at 8:30 PM from the local crossroad turnpike.", "E08");
    m_scenes.push_back(foyerScene);

    // Evidence
    Evidence e1("E01", "Friction-Scorched Latch & Water Puddle", EvidenceCategory::PHYSICAL, EvidenceRelevance::CRITICAL_KEY,
        "A scorched horizontal line on the interior slide-bolt, accompanied by a small pool of melted ice water on the floor.",
        "Heavy Oak Door (Study)", true, false);

    Evidence e2("E02", "Ballpoint Signed Suicide Note", EvidenceCategory::FORENSIC, EvidenceRelevance::SUPPORTING_PROOF,
        "A typed suicide note signed in modern ballpoint ink. Thorne was an antiquarian who strictly wrote in Prussian blue fountain ink.",
        "Desk (Study)", false, false);

    Evidence e3("E03", "Modified Clockwork Tension Reel", EvidenceCategory::FORENSIC, EvidenceRelevance::SUPPORTING_PROOF,
        "A brass escapement reel rigged to the clock's strike weight, capable of exerting 30 lbs of tension at 9:00 PM.",
        "Internal Clock Reel (Grandfather Clock)", false, false);

    Evidence e4("E04", "Coil of Piano Wire & Wax", EvidenceCategory::PHYSICAL, EvidenceRelevance::SUPPORTING_PROOF,
        "A coil of high-tensile 0.5mm piano wire and hardened watchmaker wax found inside Cornelius's coat.",
        "Greatcoat Pocket (Foyer)", false, false);

    Evidence e5("E05", "Solicitor's Disinheritance Draft", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "A draft revoking Cornelius's patent rights—pinned beside a crimson Obsidian Hourglass demand for Thorne's decoder blueprint.",
        "Writing Bureau (Foyer)", false, false);

    Evidence e6("E06", "Miriam's Skeleton Pick Key", EvidenceCategory::PHYSICAL, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "A set of locksmith skeleton picks dropped on the veranda. Cannot throw an interior slide bolt, only tumbler locks.",
        "Veranda Flagstones (Clock Scene)", false, true);

    Evidence e7("E07", "Valerian Sedative Teacup", EvidenceCategory::FORENSIC, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "A teacup containing valerian root tea brewed by Silas for Thorne's insomnia. Non-toxic sleeping remedy.",
        "Mantel Teacup (Study)", false, true);

    Evidence e8("E08", "Omnibus Stamped Ticket Stub", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "Ticket stub stamped 8:30 PM at the crossroads, verifying Miriam Black's prompt departure.",
        "Side Table Mail Tray (Foyer)", false, false);

    m_allEvidence["E01"] = e1;
    m_allEvidence["E02"] = e2;
    m_allEvidence["E03"] = e3;
    m_allEvidence["E04"] = e4;
    m_allEvidence["E05"] = e5;
    m_allEvidence["E06"] = e6;
    m_allEvidence["E07"] = e7;
    m_allEvidence["E08"] = e8;

    // Suspects
    auto cornelius = std::make_shared<Suspect>("S01", "Cornelius Thorne", "Nephew & Apprentice",
        "Arrogant, fidgety, smelling of alcohol and pipe smoke",
        "My uncle was an eccentric genius, Detective. He chose to end his own life behind a locked door!",
        "I was at the Black Bull Tavern from 8:30 PM until 9:45 PM. Ten patrons saw me drinking when the shot supposedly occurred!",
        "Uncle Thaddeus was my mentor. I stood to inherit his workshop and continue our horological patents.",
        true,
        "Cornelius stammers as you reveal the ballpoint signature: 'A pen? What does a pen prove?! Anyone could have given him that pen!'",
        "Cornelius covers his face with trembling hands. 'He was throwing me onto the street on Monday! Disinheriting me after ten years of unpaid work! I shot him at 8:15 PM, typed the note, rigged the piano wire around the bolt and clock weight with an ice block, and walked out. At 9:00 PM, while I drank openly in the tavern, the clock struck and locked the room from the inside!'",
        "Guilty: Murdered uncle over disinheritance and staged the locked room.");
    cornelius->addTopic("alibi", "I have an ironclad alibi! I was at the Black Bull tavern drinking from 8:30 to 9:45 PM. The door was locked from inside!");
    cornelius->addTopic("motive", "I loved the old man. Why would I kill him when I was his sole heir?");
    cornelius->addContradiction("suicide", "My uncle wrote that suicide note at his desk and signed it before ending his life.",
        "E02", "You point to the ink: 'Your uncle wrote exclusively with antique Prussian blue fountain ink. This note is signed in cheap modern ballpoint ink—the exact ballpoint found in your satchel!' Cornelius blanches.");
    cornelius->addContradiction("locked", "No one could have locked that heavy slide bolt from outside! It is physically impossible!",
        "E01", "You present the scorched bolt and water puddle: 'The friction groove and melted ice prove a tension wire pulled the bolt shut when the clock struck 9:00 PM!'");
    cornelius->addConditionalTopic("wire", "E04", "Confront with Piano Wire in Coat (E04)",
        "Cornelius sweats profusely: 'I... I am a clockmaker! Piano wire is used in chime hammers! That proves nothing!'");

    auto miriam = std::make_shared<Suspect>("S02", "Miriam Black", "Master Locksmith",
        "Calculating, observant, hands calloused from metalwork",
        "I build locks for banking vaults, Detective. A simple slide bolt is child's play.",
        "I left the manor at 8:15 PM after discussing royalties with Thorne, and took the 8:30 omnibus.",
        "Thorne withheld royalties on our combination safe patent.",
        false, "", "", "Omnibus ticket stub E08 verifies her departure at 8:30 PM.");
    miriam->addTopic("alibi", "I caught the 8:30 PM omnibus at the crossroads. The conductor has my ticket stamp.");
    miriam->addTopic("motive", "We argued over money, yes. But dead men cannot sign royalty checks.");
    miriam->addConditionalTopic("picks", "E06", "Ask about Dropped Skeleton Picks (E06)",
        "Miriam sighs: 'I dropped those picks when I rushed down the veranda steps. But look at them: they are tumbler picks. They cannot throw an interior slide bolt.'");

    auto silas = std::make_shared<Suspect>("S03", "Silas Vance", "House Butler",
        "Elderly, dignified, deeply shaken",
        "I have served the Master for forty years. This house has lost its heartbeat.",
        "I served tea at 7:30 PM, then remained in the basement pantry polishing silver all evening.",
        "I had no dispute with the Master; he treated me with utmost dignity.",
        false, "", "", "Silverware inventory confirms 4 hours of polishing; severe arthritis prevents wire manipulation.");
    silas->addTopic("alibi", "I was downstairs in the pantry all evening. I only came up when the constable knocked.");
    silas->addTopic("tea", "I brought the Master valerian tea for his nerves at 7:30 PM.");
    silas->addContradiction("dispute", "The Master had a calm and peaceful evening with no arguments.",
        "E05", "You present the disinheritance draft: 'Mr. Thorne was in a fury, preparing to disinherit Cornelius and remove his patent rights!' Silas lowers his eyes: 'Forgive me, Detective... they were shouting terribly at 7:45 PM.'");

    auto cross = std::make_shared<Suspect>("S04", "Evelyn Cross", "Thorne's Patent Attorney",
        "Sharp, sharply tailored suit, brisk professional manner",
        "Good evening, Detective. I represent Mr. Thorne's legal interests.",
        "I was in my central London office preparing patent filings and sent telegraphs throughout the evening.",
        "Thorne was auditing our firm's patent trust accounts.",
        false, "", "", "Western Union telegrams establish her presence in London at 8:45 PM.");
    cross->addTopic("alibi", "I was in London all evening. My telegraph receipts verify my location.");
    cross->addTopic("motive", "Mr. Thorne was an important client. His death is a severe professional loss.");

    m_characters.push_back(cornelius);
    m_characters.push_back(miriam);
    m_characters.push_back(silas);
    m_characters.push_back(cross);

    // Witness
    auto higgins = std::make_shared<Witness>("W01", "Constable Higgins", "Responding Officer",
        "Pompous, breathless, notebook in hand",
        "I broke the door myself, Detective! I know what I saw!",
        "When we battered down the door with the ram, the iron slide bolt was still securely seated in the brass wall receiver. No human could have slipped out after that bolt was thrown!",
        "9:30 PM", "E01");
    higgins->addTopic("bolt", "The bolt was pushed all the way across. We had to crack the door frame to get in.");
    m_characters.push_back(higgins);

    // ClueBoard deductions
    m_clueBoard.registerValidDeduction("E01", "E03", 
        "The Mechanical Locked-Room Trick", 
        "The clock chime weight pulled the wire looped around the bolt, locking the door automatically from outside when the clock struck 9:00 PM.");
    m_clueBoard.registerValidDeduction("E02", "E04", 
        "The Staged Suicide", 
        "Cornelius forged the suicide note with a modern ballpoint pen and had the matching piano wire in his coat to execute the trap.");
    m_clueBoard.registerValidDeduction("E01", "E05",
        "Premeditated Retaliation",
        "The disinheritance draft provides the urgent motive for Cornelius to kill Thorne before Monday's legal execution.");

    // Mind Palace Cognitive Epiphanies
    m_mindPalace.registerEpiphanyFormula("EPI_C3_1", "The Mechanical Locked-Room Trick",
        "The clock chime weight pulled the wire looped around the bolt, locking the door automatically from outside when the clock struck 9:00 PM.",
        "E01", "E03", 50);
    m_mindPalace.registerEpiphanyFormula("EPI_C3_2", "The Staged Suicide",
        "Cornelius forged the suicide note with a modern ballpoint pen and had the matching piano wire in his coat to execute the trap.",
        "E02", "E04", 50);
}

void CaseFile::setupCase4() {
    m_caseId = "CASE-04";
    m_title = "The Midnight Museum Heist";
    m_tagline = "A priceless 45-carat sapphire vanishes during a four-minute blackout.";
    m_crimeTime = "1:15 AM, Friday";
    m_locationName = "Rowan Heritage Museum, Central Antiquities Wing (New Delhi / London Exchange)";
    m_victimName = "Nizam's Royal Neelam (45-Carat 'Star of Alexandria' Sapphire)";

    m_culpritId = "S02"; // Marcus Cruz
    m_keyEvidenceId = "E03"; // Electronic Access Log Tape
    m_requiredContradictionId = "E03";
    m_correctMotiveKeyword = "DEBT";

    m_solutionExplanation =
        "Night Guard Marcus Cruz owed £25,000 in gambling debts to the Obsidian Hourglass Syndicate due at dawn. "
        "Knowing the museum sensor relays, Cruz used an authorized maintenance override to sever the fiber optic tripwire, "
        "flipped the basement breaker at 1:14 AM, and dissolved the glass case seal with stolen mineral spirits. To fake "
        "an alibi, he used Curator Vance's stolen spare keycard at the North Wing reader at 1:15 AM just three minutes "
        "after entering the locked basement substation—an impossible travel gap that shatters his defense.";

    m_briefing =
        "At 1:15 AM, the Rowan Heritage Museum plunged into total darkness for four minutes. When backup generators "
        "activated, the armored vault case stood open and the priceless 45-carat Star of Alexandria sapphire was gone! "
        "No exterior doors were forced—the heist was orchestrated from inside during guard rotation.";

    m_timeline.push_back({"10:00 PM", "Art Restorer Elena Rostova logs missing industrial solvent from the basement storeroom."});
    m_timeline.push_back({"11:15 PM", "Patron Lady Catherine Sterling concludes her private tour and departs via the main gate."});
    m_timeline.push_back({"11:30 PM", "Museum closes; Head Curator Arthur Vance deadbolts himself inside his 3rd-floor office."});
    m_timeline.push_back({"01:12 AM", "Vance's stolen spare badge is swiped at the Basement Electrical Substation door."});
    m_timeline.push_back({"01:14 AM", "Main breaker thrown; museum blacks out; Night Janitor Bert hears combat boots sprinting."});
    m_timeline.push_back({"01:15 AM", "Display pedestal bypassed; North Wing reader swiped with the exact same stolen badge."});
    m_timeline.push_back({"01:18 AM", "Generators restore light; sirens sound; the Star of Alexandria vault is empty."});

    m_eliminations.push_back({"S01", "Arthur Vance", "Eliminated: Office door telemetry confirms he stayed locked on the 3rd floor from midnight to 1:20 AM."});
    m_eliminations.push_back({"S03", "Elena Rostova", "Eliminated: Conservation logs show she reported the stolen solvent at 10:00 PM and remained in the mezzanine lab."});
    m_eliminations.push_back({"S04", "Lady Catherine Sterling", "Eliminated: Gatehouse registry and chauffeur confirm she departed at 11:20 PM."});

    m_objectives.push_back({"Inspect Vault, Basement Substation, and Guard Locker Room", false});
    m_objectives.push_back({"Discover at least 5 pieces of evidence", false});
    m_objectives.push_back({"Expose Marcus Cruz's impossible keycard alibi", false});
    m_objectives.push_back({"Link clues on Clue Board / Mind Palace to prove the inside job", false});

    CrimeScene vaultScene("SCENE_01", "The Sapphire Display Vault",
        "The grand antiquities hall. Velvet ropes surround the forced centerpiece pedestal beneath shattered glass.");
    vaultScene.addHotspot("Shattered Display Pedestal",
        "The fiber optic tripwire was severed cleanly at a 45-degree angle using precision shears.", "E01");
    vaultScene.addHotspot("Vault Marble Floor Mud Traces",
        "Dried riverbed mud flakes forming a cross-hatch size 10 tactical combat boot print.", "E02");
    vaultScene.addHotspot("Forgotten Monogrammed Umbrella",
        "A silk umbrella monogrammed 'C.S.' leaning beside a marble column.", "E06");
    m_scenes.push_back(vaultScene);

    CrimeScene basementScene("SCENE_02", "Basement Electrical Substation",
        "Damp brick utility corridor housing heavy circuit breakers and the main security logging terminal.");
    basementScene.addHotspot("Security Access Terminal Server",
        "Audit tape prints Curator Vance's backup badge swiped at Basement (1:12 AM) and North Wing (1:15 AM).", "E03");
    basementScene.addHotspot("Disposal Chute & Laundry Bin",
        "An oily workshop rag soaked in pungent industrial mineral spirits.", "E04");
    basementScene.addHotspot("Maintenance Chemical Logbook",
        "A clipboard signed by Elena Rostova at 10:00 PM reporting stolen solvent.", "E08");
    m_scenes.push_back(basementScene);

    CrimeScene staffScene("SCENE_03", "Security Guard Locker Room",
        "Night security command desk and olive-green lockers smelling of shoe polish.");
    staffScene.addHotspot("Locker #4 (Marked: M. Cruz)",
        "A half-ajar locker containing a threatening £25,000 Syndicate debt demand due Friday.", "E05");
    staffScene.addHotspot("Curator's Mail Cubby",
        "Insurance valuation catalog with several antiquities circled in red ink.", "E07");
    staffScene.addHotspot("Patrol Desk & Muddy Boots",
        "Mud-caked tactical boots under the bench matching the cross-hatch sole in the vault.", "");
    m_scenes.push_back(staffScene);

    m_allEvidence["E01"] = Evidence("E01", "Cut Fiber Optic Cable", EvidenceCategory::FORENSIC, EvidenceRelevance::SUPPORTING_PROOF,
        "Sensor cable surgically snipped at 45 degrees. Required intimate knowledge of museum junction boxes.", "Shattered Pedestal (Vault)", false, false);
    m_allEvidence["E02"] = Evidence("E02", "Tactical Boot Mudprint", EvidenceCategory::PHYSICAL, EvidenceRelevance::SUPPORTING_PROOF,
        "Size 10 cross-hatch tactical boot print in dried riverbed mud matching night guard issue footwear.", "Vault Floor (Vault)", false, false);
    m_allEvidence["E03"] = Evidence("E03", "Electronic Access Log Tape", EvidenceCategory::DOCUMENT, EvidenceRelevance::CRITICAL_KEY,
        "Server audit tape proving Curator Vance's stolen spare keycard swiped Basement (1:12 AM) and North Wing (1:15 AM)—impossible travel!", "Security Terminal (Substation)", true, false);
    m_allEvidence["E04"] = Evidence("E04", "Solvent-Soaked Rag", EvidenceCategory::FORENSIC, EvidenceRelevance::SUPPORTING_PROOF,
        "Workshop towel soaked in industrial mineral spirits used to soften vault adhesive silently.", "Disposal Chute (Substation)", false, false);
    m_allEvidence["E05"] = Evidence("E05", "Syndicate Debt Ledger", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "Obsidian Hourglass syndicate notice demanding Marcus Cruz pay £25,000 in gambling losses by dawn.", "Locker #4 (Locker Room)", false, false);
    m_allEvidence["E06"] = Evidence("E06", "Silk Monogrammed Umbrella", EvidenceCategory::PHYSICAL, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "Umbrella left behind by Lady Catherine Sterling after her 11:15 PM private viewing.", "Marble Column (Vault)", false, true);
    m_allEvidence["E07"] = Evidence("E07", "Insurance Appraisal Catalog", EvidenceCategory::DOCUMENT, EvidenceRelevance::DECEPTIVE_RED_HERRING,
        "Routine museum valuation catalog with red ink annotations by Curator Vance.", "Mail Cubby (Locker Room)", false, true);
    m_allEvidence["E08"] = Evidence("E08", "Solvent Theft Report Sheet", EvidenceCategory::DOCUMENT, EvidenceRelevance::SUPPORTING_PROOF,
        "10:00 PM incident log filed by Elena Rostova reporting missing mineral spirits prior to the heist.", "Maintenance Desk (Substation)", false, false);

    auto vance = std::make_shared<Suspect>("S01", "Arthur Vance", "Head Museum Curator",
        "Nervous, intellectual, adjusting wire-rimmed spectacles",
        "Detective, I have dedicated thirty years to preserving our heritage treasures!",
        "I was locked inside my third-floor office cataloging accessions from 11:30 PM until the sirens.",
        "I oppose museum budget cuts, yes, but I would never steal what I curatively protect!",
        false, "", "", "Electronic office deadbolt confirms Vance stayed inside from midnight to 1:20 AM.");
    vance->addTopic("alibi", "Door telemetry proves I never exited my third-floor office during the blackout.");
    vance->addTopic("motive", "Accusations that I deal in black-market artifacts are malicious slander!");
    vance->addContradiction("keycard", "My master badge never leaves my vest, and my spare card sits safely in my drawer!",
        "E03", "Vance checks his empty drawer in shock: 'My spare keycard! Someone stole it before midnight and used it in the basement and North Wing!'");

    auto cruz = std::make_shared<Suspect>("S02", "Marcus Cruz", "Night Security Officer",
        "Muscular, evasive gaze, mud flecks on uniform trouser cuffs",
        "Inspector, the power died out of nowhere. I checked the North Wing patrol box right on schedule.",
        "I was on routine patrol in the North Wing from 1:10 AM to 1:20 AM. My terminal swipe proves it!",
        "Just an honest night watchman trying to get through my shift.",
        true,
        "Cruz freezes as you slap down the server tape: 'Basement 1:12 AM... North Wing 1:15 AM... same stolen badge!'",
        "Cruz drops into the chair: 'Alright, I took Vance's spare keycard! The Syndicate threatened my family over twenty-five thousand pounds! I cut the power, swiped the North Wing terminal on the run, and swapped the gem!'",
        "Guilty: Executed insider heist to settle £25,000 Syndicate gambling debt.");
    cruz->addTopic("alibi", "My 1:15 AM North Wing terminal check proves I was nowhere near the basement breaker!");
    cruz->addTopic("motive", "I don't know anything about black-market gems or dangerous syndicates.");
    cruz->addContradiction("alibi", "I stayed exclusively in the North Wing during the blackout!",
        "E03", "You slam down the server log: 'Vance's stolen spare card unlocked the Basement at 1:12 AM—then clocked your North Wing route at 1:15 AM!'");
    cruz->addContradiction("boots", "I only wear regulation rubber-soled dress shoes on night duty.",
        "E02", "You point to the mud traces: 'Size 10 cross-hatch combat boot prints from the basement runoff match the muddy boots in Locker #4!'");
    cruz->addConditionalTopic("debt", "E05", "Confront with £25,000 Syndicate Debt Ledger (E05)",
        "Cruz swallows hard, knuckles white: 'Keep your voice down! Those people collect in blood if you miss Friday dawn!'");

    auto elena = std::make_shared<Suspect>("S03", "Elena Rostova", "Guest Art Restorer",
        "Poised, analytical, observant European demeanor",
        "An unforgivable blow to cultural preservation, Detective.",
        "I worked in the mezzanine restoration studio until 1:00 AM before taking tea in the lounge.",
        "No serious scholar could ever fence the Star of Alexandria.",
        false, "", "", "10:00 PM solvent theft report proves she flagged the missing chemical early.");
    elena->addTopic("alibi", "Check my workbench—three Venetian canvases still have wet varnish from midnight.");
    elena->addConditionalTopic("report", "E08", "Discuss Solvent Theft Log (E08)",
        "Elena nods sharply: 'Exactly! At 10:00 PM I saw our mineral spirits tin missing and logged it immediately on the maintenance sheet!'");

    auto catherine = std::make_shared<Suspect>("S04", "Lady Catherine Sterling", "Museum Patron",
        "Aristocratic, aloof, draped in velvet",
        "My family donated half this wing! Why am I being detained?",
        "I attended the private preview and left in my Rolls-Royce promptly at 11:15 PM.",
        "Sentimental attachment does not make me a cat burglar, Inspector.",
        false, "", "", "Gatekeeper registry confirms her vehicle departed at 11:20 PM.");
    catherine->addConditionalTopic("umbrella", "E06", "Return Monogrammed Umbrella (E06)",
        "Lady Catherine blinks: 'Ah, my silk umbrella! I misplaced it during my 11 PM tour.'");

    m_characters.push_back(vance);
    m_characters.push_back(cruz);
    m_characters.push_back(elena);
    m_characters.push_back(catherine);

    auto bert = std::make_shared<Witness>("W01", "Old Bert", "Museum Night Janitor",
        "Observant, grizzled, gripping a broom handle",
        "Something crooked happened down in the basement tonight, Inspector!",
        "Right when the lights snapped out at 1:14 AM, someone in heavy combat boots sprinted past the breaker room toward the vault reeking of chemical solvent!",
        "1:14 AM", "E04");
    bert->addTopic("boots", "Heavy guard-issue tactical boots—definitely not Curator Vance's loafers!");
    m_characters.push_back(bert);

    m_clueBoard.registerValidDeduction("E01", "E03",
        "Calculated Security Bypass",
        "The clean 45-degree fiber cut and stolen keycard relay prove an insider staged both the blackout and the alibi.");
    m_clueBoard.registerValidDeduction("E02", "E05",
        "Guard Boots & Syndicate Coercion",
        "Cruz's £25,000 debt notice from the Obsidian Hourglass explains why he used his guard boots in the vault.");
    m_clueBoard.registerValidDeduction("E04", "E08",
        "Premeditated Solvent Theft",
        "The solvent rag in the chute matches the industrial spirits Elena reported stolen at 10:00 PM.");

    m_mindPalace.registerEpiphanyFormula("EPI_C4_1", "The Impossible Patrol Gap",
        "Cruz forged his North Wing patrol with Vance's stolen spare keycard moments after cutting the basement breaker!",
        "E01", "E03", 50);
    m_mindPalace.registerEpiphanyFormula("EPI_C4_2", "Obsidian Syndicate Blackmail",
        "The £25,000 Syndicate debt ledger explains why Night Guard Cruz risked everything for the Star of Alexandria cipher gem!",
        "E02", "E05", 50);
}

int CaseFile::getCaseNumber() const { return m_caseNumber; }
std::string CaseFile::getCaseId() const { return m_caseId; }
std::string CaseFile::getTitle() const { return m_title; }
std::string CaseFile::getTagline() const { return m_tagline; }
std::string CaseFile::getBriefing() const { return m_briefing; }
std::string CaseFile::getTimeOfCrime() const { return m_crimeTime; }
std::string CaseFile::getLocationName() const { return m_locationName; }
std::string CaseFile::getVictimName() const { return m_victimName; }

const std::vector<std::shared_ptr<Character>>& CaseFile::getCharacters() const {
    return m_characters;
}

std::shared_ptr<Character> CaseFile::getCharacterById(const std::string& id) const {
    for (const auto& c : m_characters) {
        if (c->getId() == id) return c;
    }
    return nullptr;
}

std::shared_ptr<Suspect> CaseFile::getSuspectById(const std::string& id) const {
    for (const auto& c : m_characters) {
        if (c->getId() == id) {
            return std::dynamic_pointer_cast<Suspect>(c);
        }
    }
    return nullptr;
}

std::shared_ptr<Witness> CaseFile::getWitnessById(const std::string& id) const {
    for (const auto& c : m_characters) {
        if (c->getId() == id) {
            return std::dynamic_pointer_cast<Witness>(c);
        }
    }
    return nullptr;
}

std::vector<CrimeScene>& CaseFile::getScenes() { return m_scenes; }
const std::vector<CrimeScene>& CaseFile::getScenes() const { return m_scenes; }

CrimeScene* CaseFile::getSceneById(const std::string& sceneId) {
    for (auto& s : m_scenes) {
        if (s.getId() == sceneId) return &s;
    }
    return nullptr;
}

std::map<std::string, Evidence>& CaseFile::getAllEvidence() { return m_allEvidence; }
const std::map<std::string, Evidence>& CaseFile::getAllEvidence() const { return m_allEvidence; }

Evidence* CaseFile::getEvidenceById(const std::string& id) {
    auto it = m_allEvidence.find(id);
    if (it != m_allEvidence.end()) {
        return &(it->second);
    }
    return nullptr;
}

std::vector<Evidence> CaseFile::getDiscoveredEvidence() const {
    std::vector<Evidence> disc;
    for (const auto& pair : m_allEvidence) {
        if (pair.second.isDiscovered()) {
            disc.push_back(pair.second);
        }
    }
    return disc;
}

std::vector<std::string> CaseFile::getDiscoveredEvidenceIds() const {
    std::vector<std::string> ids;
    for (const auto& pair : m_allEvidence) {
        if (pair.second.isDiscovered()) {
            ids.push_back(pair.second.getId());
        }
    }
    return ids;
}

bool CaseFile::markEvidenceDiscovered(const std::string& id) {
    auto it = m_allEvidence.find(id);
    if (it != m_allEvidence.end()) {
        if (!it->second.isDiscovered()) {
            it->second.setDiscovered(true);
            m_clueBoard.addPinnedEvidence(id);
            updateObjectives();
            return true;
        }
    }
    return false;
}

ClueBoard& CaseFile::getClueBoard() { return m_clueBoard; }
const ClueBoard& CaseFile::getClueBoard() const { return m_clueBoard; }

void CaseFile::updateObjectives() {
    bool allScenesExamined = true;
    for (const auto& s : m_scenes) {
        if (!s.isFullyExamined()) allScenesExamined = false;
    }
    if (m_objectives.size() > 0) m_objectives[0].completed = allScenesExamined;

    size_t discCount = getDiscoveredEvidence().size();
    if (m_objectives.size() > 1) m_objectives[1].completed = (discCount >= 5);

    size_t brokenAlibis = 0;
    for (const auto& c : m_characters) {
        auto susp = std::dynamic_pointer_cast<Suspect>(c);
        if (susp && susp->getResolvedContradictionCount() > 0) brokenAlibis++;
    }
    if (m_objectives.size() > 2) m_objectives[2].completed = (brokenAlibis >= 1);

    size_t dedCount = m_clueBoard.getUnlockedDeductionCount();
    if (m_objectives.size() > 3) m_objectives[3].completed = (dedCount >= 1);
}

const std::vector<CaseObjective>& CaseFile::getObjectives() const { return m_objectives; }
const std::vector<TimelineEvent>& CaseFile::getTimeline() const { return m_timeline; }
const std::vector<SuspectElimination>& CaseFile::getEliminations() const { return m_eliminations; }

AccusationResult CaseFile::evaluateAccusation(const std::string& suspectId,
                                            const std::string& evidenceId,
                                            const std::string& motiveKeyword) {
    AccusationResult res;
    res.isCorrectCulprit = (suspectId == m_culpritId);
    res.hasKeyEvidence = (evidenceId == m_keyEvidenceId ||
                          (m_caseNumber == 1 && (evidenceId == "E02" || evidenceId == "E04")) ||
                          (m_caseNumber == 3 && evidenceId == "E02"));

    auto susp = getSuspectById(suspectId);
    res.isAlibiBroken = (susp != nullptr && susp->isAlibiBroken());

    std::string upperMotive = UI::toUpper(motiveKeyword);
    res.isMotiveCorrect = (upperMotive.find(m_correctMotiveKeyword) != std::string::npos ||
                           (m_caseNumber == 1 && upperMotive.find("DEBT") != std::string::npos) ||
                           (m_caseNumber == 3 && upperMotive.find("PATENT") != std::string::npos));

    res.chronologicalTimeline = m_timeline;
    res.suspectEliminations = m_eliminations;

    // Collect resolved contradictions
    for (const auto& c : m_characters) {
        auto s = std::dynamic_pointer_cast<Suspect>(c);
        if (s) {
            for (const auto& cont : s->getContradictions()) {
                if (cont.resolved) {
                    res.resolvedContradictions.push_back(s->getName() + ": \"" + cont.statementQuote + 
                        "\" disproved with [" + cont.evidenceId + "].");
                }
            }
        }
    }

    if (res.isCorrectCulprit && res.hasKeyEvidence && res.isAlibiBroken && res.isMotiveCorrect) {
        res.scoreAwarded = 250;
        res.verdictTitle = "MASTER DETECTIVE — FLAWLESS INDICTMENT!";
        res.outcomeDescription = 
            "Your deduction was airtight. With the decisive key evidence presented, the shattered alibi, "
            "and the unassailable motive laid bare before the Magistrate, the accused completely broke down "
            "and gave a full written confession. Justice is fully served!";
        res.reportDetails.push_back("Culprit Accused: Correct (" + (susp ? susp->getName() : suspectId) + ")");
        res.reportDetails.push_back("Decisive Evidence: Verified (" + evidenceId + ")");
        res.reportDetails.push_back("Alibi Destruction: Successful");
        res.reportDetails.push_back("Motive Theory: Accurately established (" + m_correctMotiveKeyword + ")");
        res.reportDetails.push_back("");
        res.reportDetails.push_back("CASE SUMMARY & TRUTH:");
        res.reportDetails.push_back(m_solutionExplanation);
    } else if (res.isCorrectCulprit && (!res.hasKeyEvidence || !res.isAlibiBroken)) {
        res.scoreAwarded = 100;
        res.verdictTitle = "PARTIAL JUSTICE — CONTROVERSIAL CONVICTION";
        res.outcomeDescription = 
            "You correctly identified the perpetrator, but your evidentiary foundation had critical gaps! "
            "The defense lawyer argued reasonable doubt due to missing conclusive physical proof or an unbroken alibi. "
            "While the suspect is detained on secondary charges, the prosecution was forced to accept a plea deal.";
        res.reportDetails.push_back("Culprit Accused: Correct (" + (susp ? susp->getName() : suspectId) + ")");
        res.reportDetails.push_back("Decisive Evidence: " + std::string(res.hasKeyEvidence ? "Verified" : "Missing / Secondary Clue"));
        res.reportDetails.push_back("Alibi Destruction: " + std::string(res.isAlibiBroken ? "Broken" : "Left Intact (Created Doubt)"));
        res.reportDetails.push_back("");
        res.reportDetails.push_back("CASE SUMMARY & TRUTH:");
        res.reportDetails.push_back(m_solutionExplanation);
    } else {
        res.scoreAwarded = 0;
        res.verdictTitle = "MISCARRIAGE OF JUSTICE — CASE COLLAPSE";
        res.outcomeDescription = 
            "Disaster! You pointed the finger of accusation at an innocent person! "
            "Their defense easily dismantled your theory in court, and they were acquitted with full apologies from the department. "
            "Meanwhile, the true culprit slipped away into the night, free of suspicion.";
        res.reportDetails.push_back("Culprit Accused: INCORRECT (" + (susp ? susp->getName() : suspectId) + ")");
        res.reportDetails.push_back("Result: Department reprimand & false arrest liability.");
        res.reportDetails.push_back("");
        res.reportDetails.push_back("CASE SUMMARY & TRUTH:");
        res.reportDetails.push_back(m_solutionExplanation);
    }

    return res;
}

void CaseFile::displayCaseHeader() const {
    std::cout << UI::Color::BRIGHT_YELLOW << UI::Color::BOLD
              << "[" << m_caseId << "] " << m_title << UI::Color::RESET << "\n";
    std::cout << UI::Color::CYAN << "  " << m_tagline << UI::Color::RESET << "\n";
    std::cout << UI::Color::DIM << "  Time: " << m_crimeTime 
              << " | Scene: " << m_locationName 
              << " | Victim: " << m_victimName << UI::Color::RESET << "\n";
    UI::printDivider('-', 74);
}

void CaseFile::displayBriefingScreen(const std::string& difficultyName) const {
    std::vector<std::string> lines;
    lines.push_back("CASE FILE:    " + m_caseId + " - " + m_title);
    lines.push_back("DIFFICULTY:   " + difficultyName);
    lines.push_back("CRIME SCENE:  " + m_locationName);
    lines.push_back("TIME OF ACT:  " + m_crimeTime);
    lines.push_back("VICTIM/LOSS:  " + m_victimName);
    lines.push_back("");
    lines.push_back("OFFICIAL INCIDENT REPORT:");
    lines.push_back(m_briefing);
    lines.push_back("");
    lines.push_back("PRIMARY INVESTIGATION OBJECTIVES:");
    for (size_t i = 0; i < m_objectives.size(); ++i) {
        std::string status = m_objectives[i].completed ? "[COMPLETED]" : "[PENDING]";
        lines.push_back("  (" + std::to_string(i + 1) + ") " + m_objectives[i].description + " " + status);
    }
    UI::printBox("SCOTLAND YARD CASE DISPATCH", lines, 74);
}

void CaseFile::displaySuspectsList() const {
    std::vector<std::string> lines;
    for (const auto& c : m_characters) {
        auto susp = std::dynamic_pointer_cast<Suspect>(c);
        if (susp) {
            std::string alibiStatus = susp->isAlibiBroken() ? "[ALIBI SHATTERED]" : "[ALIBI UNBROKEN]";
            lines.push_back("[" + susp->getId() + "] " + susp->getName() + " - " + susp->getOccupation() + " " + alibiStatus);
        }
    }
    UI::printBox("REGISTERED SUSPECTS", lines, 74);
}

void CaseFile::displayWitnessesList() const {
    std::vector<std::string> lines;
    for (const auto& c : m_characters) {
        auto wit = std::dynamic_pointer_cast<Witness>(c);
        if (wit) {
            std::string status = wit->hasGivenTestimony() ? "[TESTIMONY RECORDED]" : "[NOT INTERVIEWED]";
            lines.push_back("[" + wit->getId() + "] " + wit->getName() + " - " + wit->getOccupation() + " " + status);
        }
    }
    UI::printBox("REGISTERED WITNESSES", lines, 74);
}

void CaseFile::displayDiscoveredEvidenceList() const {
    auto disc = getDiscoveredEvidence();
    if (disc.empty()) {
        UI::printInfo("No evidence discovered yet. Search crime scene hotspots!");
        return;
    }
    std::cout << "\n" << UI::Color::BOLD << UI::Color::BRIGHT_YELLOW 
              << "--- DISCOVERED EVIDENCE INVENTORY (" << disc.size() << " / " << m_allEvidence.size() << ") ---" << UI::Color::RESET << "\n";
    for (const auto& e : disc) {
        e.displaySummary();
    }
    std::cout << "\n";
}

void CaseFile::displayProgress() const {
    size_t discEv = getDiscoveredEvidence().size();
    size_t totalEv = m_allEvidence.size();
    size_t brokenAlibis = 0;
    size_t totalSuspects = 0;
    for (const auto& c : m_characters) {
        auto s = std::dynamic_pointer_cast<Suspect>(c);
        if (s) {
            totalSuspects++;
            if (s->isAlibiBroken()) brokenAlibis++;
        }
    }
    size_t deductions = m_clueBoard.getUnlockedDeductionCount();
    size_t totalDeductions = m_clueBoard.getTotalDeductionsCount();

    size_t completedObjs = 0;
    for (const auto& obj : m_objectives) {
        if (obj.completed) completedObjs++;
    }

    std::cout << UI::Color::CYAN << "[PROGRESS] " << UI::Color::RESET
              << "Clues: " << UI::Color::BOLD << discEv << "/" << totalEv << UI::Color::RESET << " | "
              << "Alibis Broken: " << UI::Color::BOLD << brokenAlibis << "/" << totalSuspects << UI::Color::RESET << " | "
              << "Deductions: " << UI::Color::BOLD << deductions << "/" << totalDeductions << UI::Color::RESET << " | "
              << "Objectives: " << UI::Color::BOLD << completedObjs << "/" << m_objectives.size() << UI::Color::RESET << "\n";
}

void CaseFile::displayDeductionMatrix() const {
    std::vector<std::string> lines;
    lines.push_back("=== DEDUCTION MATRIX & EVIDENCE CONNECTIONS ===");
    lines.push_back("");
    lines.push_back("[SECTION A: CONFIRMED PHYSICAL FACTS]");
    auto disc = getDiscoveredEvidence();
    if (disc.empty()) {
        lines.push_back("  (No confirmed physical facts recovered yet.)");
    } else {
        for (const auto& e : disc) {
            lines.push_back("  [*] " + e.getId() + ": " + e.getName() + " (" + e.getRelevanceName() + ")");
        }
    }
    lines.push_back("");
    lines.push_back("[SECTION B: DEDUCTIVE BREAKTHROUGHS & THEORIES]");
    const auto& deds = m_clueBoard.getDeductions();
    size_t dedCount = 0;
    for (const auto& d : deds) {
        if (d.discovered) {
            dedCount++;
            lines.push_back("  [LINK] " + d.id1 + " <---> " + d.id2 + " :: " + d.title);
            lines.push_back("         -> " + d.insight);
        }
    }
    if (dedCount == 0) {
        lines.push_back("  (No clue connections formed yet. Use Clue Board to link clues.)");
    }
    lines.push_back("");
    lines.push_back("[SECTION C: EXPOSED SUSPECT CONTRADICTIONS]");
    size_t contCount = 0;
    for (const auto& c : m_characters) {
        auto s = std::dynamic_pointer_cast<Suspect>(c);
        if (s) {
            for (const auto& cont : s->getContradictions()) {
                if (cont.resolved) {
                    contCount++;
                    lines.push_back("  [EXPOSED] " + s->getName() + " (" + s->getId() + "): \"" + 
                        cont.statementQuote + "\" was shattered by Evidence [" + cont.evidenceId + "].");
                }
            }
        }
    }
    if (contCount == 0) {
        lines.push_back("  (No suspect contradictions exposed yet. Question suspects with evidence!)");
    }
    UI::printBox("DEDUCTION MATRIX", lines, 74);
}
