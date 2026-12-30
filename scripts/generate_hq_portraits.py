"""
High-Craft Anime/Noir Visual Novel Character Portrait Generator
Uses multi-layered SVG with cel-shading gradients, anatomical curves,
expressive eyes, attire details, and headless Chromium transparent PNG capture.
"""
import os
import shutil
from playwright.sync_api import sync_playwright

OUT_CHAR = os.path.join("assets", "characters")
OUT_PORT = os.path.join("assets", "portraits")
os.makedirs(OUT_CHAR, exist_ok=True)
os.makedirs(OUT_PORT, exist_ok=True)

CHARACTERS = {
    "detective": {
        "skin": "#f7d6bf", "skin_sh": "#d9a384",
        "hair": "#1f2937", "hair_hi": "#475569", "hair_style": "wavy_detective",
        "eyes": "#0284c7", "coat": "#252b3b", "coat_sh": "#141824",
        "vest": "#7f1d1d", "tie": "#d4a024", "tie_style": "cravat",
        "hat": None, "glasses": False, "facial": None, "gender": "m",
        "prop": "badge"
    },
    "croft": {
        "skin": "#efc8ad", "skin_sh": "#ca9574",
        "hair": "#2d241e", "hair_hi": "#5c4938", "hair_style": "slick_back",
        "eyes": "#16a34a", "coat": "#1f2e28", "coat_sh": "#111b17",
        "vest": "#856414", "tie": "#991b1b", "tie_style": "tie",
        "hat": "fedora", "glasses": False, "facial": "goatee", "gender": "m",
        "prop": "cigar"
    },
    "sterling": {
        "skin": "#fce0cf", "skin_sh": "#deb098",
        "hair": "#3b1c2a", "hair_hi": "#783b54", "hair_style": "updo_bun",
        "eyes": "#059669", "coat": "#1e3a2f", "coat_sh": "#0f221b",
        "vest": "#064e3b", "tie": "#fef3c7", "tie_style": "pearls",
        "hat": None, "glasses": False, "facial": None, "gender": "f",
        "prop": "earrings"
    },
    "bell": {
        "skin": "#f2d2bc", "skin_sh": "#cfa083",
        "hair": "#cbd5e1", "hair_hi": "#f8fafc", "hair_style": "elder_parted",
        "eyes": "#475569", "coat": "#1e293b", "coat_sh": "#0f172a",
        "vest": "#475569", "tie": "#1e3a8a", "tie_style": "bowtie",
        "hat": None, "glasses": "round", "facial": "mustache_silver", "gender": "m",
        "prop": "stethoscope"
    },
    "higgins": {
        "skin": "#ebd0be", "skin_sh": "#c49c84",
        "hair": "#94a3b8", "hair_hi": "#e2e8f0", "hair_style": "neat_side",
        "eyes": "#334155", "coat": "#111827", "coat_sh": "#030712",
        "vest": "#374151", "tie": "#f8fafc", "tie_style": "bowtie",
        "hat": None, "glasses": "monocle", "facial": "mustache_trim", "gender": "m",
        "prop": None
    },
    "cruz": {
        "skin": "#e2b291", "skin_sh": "#b88261",
        "hair": "#18181b", "hair_hi": "#3f3f46", "hair_style": "short_spiky",
        "eyes": "#b45309", "coat": "#1e293b", "coat_sh": "#0f172a",
        "vest": "#334155", "tie": "#0284c7", "tie_style": "security",
        "hat": "cap", "glasses": False, "facial": "stubble", "gender": "m",
        "prop": "epaulette"
    },
    "elena": {
        "skin": "#fae0d0", "skin_sh": "#d9b098",
        "hair": "#5b2121", "hair_hi": "#993d3d", "hair_style": "long_waves",
        "eyes": "#6d28d9", "coat": "#312e81", "coat_sh": "#1e1b4b",
        "vest": "#4c1d95", "tie": "#f59e0b", "tie_style": "scarf",
        "hat": None, "glasses": "half_rim", "facial": None, "gender": "f",
        "prop": None
    },
    "vance": {
        "skin": "#f0d0bc", "skin_sh": "#ca9c82",
        "hair": "#64748b", "hair_hi": "#94a3b8", "hair_style": "slick_parted",
        "eyes": "#1d4ed8", "coat": "#451a03", "coat_sh": "#270e02",
        "vest": "#78350f", "tie": "#b45309", "tie_style": "tie",
        "hat": None, "glasses": "rect", "facial": "beard_trim", "gender": "m",
        "prop": "chain"
    },
    "bert": {
        "skin": "#e5ba9e", "skin_sh": "#bc8b6c",
        "hair": "#94a3b8", "hair_hi": "#cbd5e1", "hair_style": "scruffy",
        "eyes": "#4d7c0f", "coat": "#3f3f46", "coat_sh": "#27272a",
        "vest": "#52525b", "tie": "#78350f", "tie_style": "scarf_work",
        "hat": "flatcap", "glasses": False, "facial": "beard_bushy", "gender": "m",
        "prop": None
    }
}

EXPRESSIONS = {
    "detective": ["neutral", "pointing", "thinking", "angry"],
    "croft": ["neutral", "nervous", "angry", "broken"],
    "sterling": ["neutral", "nervous", "shocked", "broken"],
    "bell": ["neutral", "worried", "surprised"],
    "higgins": ["neutral", "earnest"],
    "cruz": ["neutral", "nervous", "angry", "broken"],
    "elena": ["neutral", "thoughtful", "annoyed"],
    "vance": ["neutral", "worried", "surprised"],
    "bert": ["neutral", "earnest"]
}

def build_svg(cid, expr):
    c = CHARACTERS[cid]
    is_fem = (c["gender"] == "f")
    is_broken = expr in ("broken", "shocked", "surprised")
    is_nervous = expr in ("nervous", "worried")
    is_angry = expr in ("angry", "annoyed")
    is_point = (expr == "pointing")
    is_think = expr in ("thinking", "thoughtful")

    # Proportions
    sh_l = 148 if is_fem else 118
    sh_r = 452 if is_fem else 482
    jaw_w = 66 if is_fem else 74

    # Eye geometry
    eye_h = 19 if is_broken else (13 if (is_angry or is_point) else 15)
    pupil_r = 5 if is_broken else 8

    # Brow angles
    if is_angry or is_point:
        lbrow = "M 226,258 Q 252,259 278,270"
        rbrow = "M 374,258 Q 348,259 322,270"
    elif is_nervous or is_broken:
        lbrow = "M 226,266 Q 252,252 278,246"
        rbrow = "M 374,266 Q 348,252 322,246"
    elif is_think:
        lbrow = "M 226,256 Q 252,250 278,256"
        rbrow = "M 374,262 Q 348,256 322,260"
    else:
        lbrow = "M 226,260 Q 252,250 278,258"
        rbrow = "M 374,260 Q 348,250 322,258"

    # Mouth geometry
    if expr == "broken":
        mouth = '<path d="M 276,372 Q 288,362 300,370 Q 312,362 324,372 Q 312,384 300,380 Q 288,384 276,372 Z" fill="#7f1d1d" stroke="#2c1810" stroke-width="2.5"/>'
    elif expr in ("shocked", "surprised"):
        mouth = '<ellipse cx="300" cy="370" rx="13" ry="10" fill="#7f1d1d" stroke="#2c1810" stroke-width="2.5"/>'
    elif is_angry or is_point:
        mouth = '<path d="M 276,370 Q 300,362 325,369 Q 300,378 276,370 Z" fill="#991b1b" stroke="#2c1810" stroke-width="2.5"/>'
    elif is_nervous:
        mouth = '<path d="M 278,370 Q 289,365 300,370 Q 311,375 322,369" fill="none" stroke="#5b3428" stroke-width="3" stroke-linecap="round"/>'
    elif cid == "croft" and expr == "neutral":
        mouth = '<path d="M 278,368 Q 304,374 326,362" fill="none" stroke="#5b3428" stroke-width="3" stroke-linecap="round"/>'
    elif is_fem:
        mouth = '<path d="M 284,368 Q 300,376 316,368" fill="none" stroke="#b94a5a" stroke-width="3.2" stroke-linecap="round"/>'
    else:
        mouth = '<path d="M 280,368 Q 300,374 320,368" fill="none" stroke="#5b3428" stroke-width="3" stroke-linecap="round"/>'

    # Back hair
    back_hair = ""
    if c["hair_style"] == "long_waves":
        back_hair = f'''
        <path d="M 190,210 C 156,285 152,425 170,515 C 204,485 218,460 222,425 L 378,425 C 382,460 396,485 430,515 C 448,425 444,285 410,210 Z"
              fill="url(#hairGrad)" stroke="#141016" stroke-width="3.2"/>'''
    elif c["hair_style"] == "updo_bun":
        back_hair = f'''
        <ellipse cx="300" cy="134" rx="56" ry="40" fill="url(#hairGrad)" stroke="#141016" stroke-width="3.2"/>
        <path d="M 255,132 Q 300,114 345,132" fill="none" stroke="{c["hair_hi"]}" stroke-width="4" opacity="0.5"/>
        <circle cx="340" cy="144" r="8" fill="#fbbf24" stroke="#141016" stroke-width="2"/>
        <path d="M 206,258 C 194,310 194,360 205,392 C 216,365 220,320 220,260 Z" fill="url(#hairGrad)" stroke="#141016" stroke-width="2.8"/>
        <path d="M 394,258 C 406,310 406,360 395,392 C 384,365 380,320 380,260 Z" fill="url(#hairGrad)" stroke="#141016" stroke-width="2.8"/>'''

    # Richer Front Hair spanning down smoothly to eyebrows
    hs = c["hair_style"]
    if hs == "wavy_detective":
        front_hair = f'''
        <path d="M 202,284 C 192,188 228,136 300,134 C 372,136 408,188 398,284 C 392,235 378,205 362,196
                 C 358,225 344,242 328,252 C 334,225 330,206 316,195 C 296,225 278,244 252,256
                 C 258,228 254,210 242,202 C 222,222 210,248 202,284 Z"
              fill="url(#hairGrad)" stroke="#0f172a" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M 235,172 Q 295,152 365,175" fill="none" stroke="{c["hair_hi"]}" stroke-width="5" stroke-linecap="round" opacity="0.45"/>'''
    elif hs == "slick_back":
        front_hair = f'''
        <path d="M 204,274 C 198,178 236,144 300,144 C 364,144 402,178 396,274 C 386,218 362,192 300,190 C 238,192 214,218 204,274 Z"
              fill="url(#hairGrad)" stroke="#141016" stroke-width="3.2"/>'''
    elif hs in ("updo_bun", "long_waves"):
        front_hair = f'''
        <path d="M 204,284 C 194,186 234,142 300,142 C 366,142 406,186 396,284 C 384,226 355,198 312,192
                 C 300,218 286,236 266,246 C 254,216 226,224 204,284 Z"
              fill="url(#hairGrad)" stroke="#141016" stroke-width="3.2" stroke-linejoin="round"/>
        <path d="M 234,178 Q 300,156 364,180" fill="none" stroke="{c["hair_hi"]}" stroke-width="5" opacity="0.45"/>'''
    elif hs == "elder_parted":
        front_hair = f'''
        <path d="M 206,274 C 198,182 238,144 300,144 C 362,144 402,182 394,274 C 384,222 358,200 328,194
                 C 316,210 296,216 270,198 C 236,206 214,228 206,274 Z"
              fill="url(#hairGrad)" stroke="#1e293b" stroke-width="3"/>'''
    elif hs == "short_spiky":
        front_hair = f'''
        <path d="M 204,272 C 198,180 236,140 300,138 C 364,140 402,180 396,272 L 380,220 L 358,242 L 334,202 L 302,240 L 270,200 L 242,240 L 220,218 Z"
              fill="url(#hairGrad)" stroke="#09090b" stroke-width="3.2" stroke-linejoin="round"/>'''
    else:
        front_hair = f'''
        <path d="M 204,276 C 196,180 236,140 300,140 C 364,140 404,180 396,276 C 384,218 350,196 306,192
                 C 288,214 268,222 246,210 C 222,218 210,242 204,276 Z"
              fill="url(#hairGrad)" stroke="#141016" stroke-width="3.2"/>'''

    # Hats shifted to match lowered head
    hat_svg = ""
    if c["hat"] == "fedora":
        hat_svg = '''
        <ellipse cx="300" cy="192" rx="154" ry="24" fill="#1e1b18" stroke="#09090b" stroke-width="3.2"/>
        <path d="M 210,188 L 232,102 Q 300,90 368,102 L 390,188 Z" fill="url(#hatGrad)" stroke="#09090b" stroke-width="3.2"/>
        <path d="M 216,164 Q 300,176 384,164 L 388,180 Q 300,192 212,180 Z" fill="#881337" stroke="#09090b" stroke-width="2"/>'''
    elif c["hat"] == "cap":
        hat_svg = '''
        <path d="M 200,196 C 202,128 248,110 300,110 C 352,110 398,128 400,196 Z" fill="#1e293b" stroke="#09090b" stroke-width="3.2"/>
        <path d="M 202,180 Q 300,194 398,180 L 400,196 Q 300,210 200,196 Z" fill="#0f172a"/>
        <path d="M 208,198 Q 300,226 392,198 Q 300,208 208,198 Z" fill="#090d16" stroke="#020617" stroke-width="3"/>
        <circle cx="300" cy="148" r="13" fill="#eab308" stroke="#0f172a" stroke-width="2.5"/>'''
    elif c["hat"] == "flatcap":
        hat_svg = '''
        <path d="M 194,200 C 200,136 254,122 318,126 C 374,130 408,156 406,198 Z" fill="#44403c" stroke="#1c1917" stroke-width="3.2"/>
        <path d="M 202,196 Q 300,218 402,196 Q 300,202 202,196 Z" fill="#292524" stroke="#1c1917" stroke-width="3"/>'''

    # Facial hair
    facial_svg = ""
    if c["facial"] == "goatee":
        facial_svg = '<path d="M 282,386 Q 300,406 318,386 L 308,412 Q 300,418 292,412 Z" fill="#2d241e"/>'
    elif c["facial"] == "mustache_silver":
        facial_svg = '<path d="M 255,346 Q 280,334 300,344 Q 320,334 345,346 Q 324,358 300,350 Q 276,358 255,346 Z" fill="#e2e8f0" stroke="#64748b" stroke-width="1.5"/>'
    elif c["facial"] == "mustache_trim":
        facial_svg = '<path d="M 264,348 Q 284,338 300,346 Q 316,338 336,348 Q 316,354 300,349 Q 284,354 264,348 Z" fill="#94a3b8" stroke="#475569" stroke-width="1.5"/>'
    elif c["facial"] == "beard_trim":
        facial_svg = '<path d="M 234,348 C 242,402 272,422 300,422 C 328,422 358,402 366,348 C 352,388 330,400 300,400 C 270,400 248,388 234,348 Z" fill="#64748b" opacity="0.88"/>'
    elif c["facial"] == "beard_bushy":
        facial_svg = '<path d="M 226,336 C 230,412 268,438 300,438 C 332,438 370,412 374,336 C 355,365 330,360 300,360 C 270,360 245,365 226,336 Z" fill="#94a3b8" stroke="#475569" stroke-width="2.5"/>'

    # Eyewear
    glasses_svg = ""
    if c["glasses"] == "round":
        glasses_svg = '''
        <circle cx="254" cy="285" r="29" fill="rgba(224,242,254,0.18)" stroke="#eab308" stroke-width="3.2"/>
        <circle cx="346" cy="285" r="29" fill="rgba(224,242,254,0.18)" stroke="#eab308" stroke-width="3.2"/>
        <path d="M 283,283 Q 300,276 317,283" fill="none" stroke="#eab308" stroke-width="3"/>'''
    elif c["glasses"] == "rect":
        glasses_svg = '''
        <rect x="223" y="266" width="60" height="36" rx="6" fill="rgba(224,242,254,0.16)" stroke="#ca8a04" stroke-width="3"/>
        <rect x="317" y="266" width="60" height="36" rx="6" fill="rgba(224,242,254,0.16)" stroke="#ca8a04" stroke-width="3"/>
        <line x1="283" y1="282" x2="317" y2="282" stroke="#ca8a04" stroke-width="3"/>'''
    elif c["glasses"] == "half_rim":
        glasses_svg = '''
        <path d="M 224,272 L 282,272 Q 282,302 253,302 Q 224,302 224,272 Z" fill="rgba(224,242,254,0.15)" stroke="#1e293b" stroke-width="3"/>
        <path d="M 318,272 L 376,272 Q 376,302 347,302 Q 318,302 318,272 Z" fill="rgba(224,242,254,0.15)" stroke="#1e293b" stroke-width="3"/>
        <line x1="282" y1="276" x2="318" y2="276" stroke="#1e293b" stroke-width="2.5"/>'''
    elif c["glasses"] == "monocle":
        glasses_svg = '''
        <circle cx="346" cy="285" r="27" fill="rgba(254,243,199,0.14)" stroke="#fbbf24" stroke-width="3"/>
        <path d="M 373,290 Q 388,360 368,465" fill="none" stroke="#eab308" stroke-width="2" stroke-dasharray="3,2"/>'''

    # Neckwear
    ts = c["tie_style"]
    neckwear = ""
    if ts == "cravat":
        neckwear = f'''
        <path d="M 272,468 L 328,468 L 318,620 L 300,645 L 282,620 Z" fill="{c["tie"]}" stroke="#141016" stroke-width="2.5"/>
        <polygon points="300,486 312,502 300,518 288,502" fill="#991b1b" stroke="#fef3c7" stroke-width="2"/>'''
    elif ts == "pearls":
        pearls = "".join([f'<circle cx="{268 + i*10.5}" cy="{466 + abs(3-i)*(-3)+16}" r="5.5" fill="#fef3c7" stroke="#b45309" stroke-width="1"/>' for i in range(7)])
        neckwear = pearls + '<circle cx="300" cy="492" r="9" fill="#10b981" stroke="#fbbf24" stroke-width="2.5"/>'
    elif ts == "bowtie":
        neckwear = f'''
        <polygon points="266,472 300,486 266,500" fill="{c["tie"]}" stroke="#090d16" stroke-width="2"/>
        <polygon points="334,472 300,486 334,500" fill="{c["tie"]}" stroke="#090d16" stroke-width="2"/>
        <circle cx="300" cy="486" r="7" fill="{c["tie"]}" stroke="#090d16" stroke-width="2"/>'''
    elif ts == "scarf":
        neckwear = f'''
        <path d="M 258,460 Q 300,505 342,460 L 348,496 Q 300,534 252,496 Z" fill="{c["tie"]}" stroke="#141016" stroke-width="2.5"/>
        <path d="M 288,496 L 315,610 L 284,615 Z" fill="{c["tie"]}" stroke="#141016" stroke-width="2.5"/>'''
    else:
        neckwear = f'''
        <polygon points="290,474 310,474 316,625 300,645 284,625" fill="{c["tie"]}" stroke="#090d16" stroke-width="2.2"/>
        <polygon points="286,466 314,466 306,486 294,486" fill="{c["tie"]}" stroke="#090d16" stroke-width="2.2"/>'''

    # Dramatic Poses & Expression overlays
    pose_overlay = ""
    if is_point:
        pose_overlay = f'''
        <g>
          <path d="M 380,660 L 478,568 L 502,606 L 415,720 Z" fill="{c["coat"]}" stroke="#0f172a" stroke-width="3.2"/>
          <polygon points="476,568 492,554 514,592 498,606" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2"/>
          <circle cx="510" cy="570" r="22" fill="{c["skin"]}" stroke="#141016" stroke-width="2.8"/>
          <path d="M 514,554 L 574,528 Q 584,532 578,544 L 522,572 Z" fill="{c["skin"]}" stroke="#141016" stroke-width="2.8"/>
        </g>'''
    elif is_think:
        pose_overlay = f'''
        <g>
          <path d="M 218,740 L 246,515 L 278,518 L 260,740 Z" fill="{c["coat"]}" stroke="#0f172a" stroke-width="3.2"/>
          <ellipse cx="264" cy="436" rx="17" ry="22" fill="{c["skin"]}" stroke="#141016" stroke-width="2.8"/>
          <path d="M 258,416 L 274,386 Q 281,384 282,392 L 270,425 Z" fill="{c["skin"]}" stroke="#141016" stroke-width="2.5"/>
        </g>'''

    fx_overlay = ""
    if is_nervous or expr == "broken":
        fx_overlay += '''
        <path d="M 380,234 C 388,248 390,260 380,264 C 370,260 372,248 380,234 Z" fill="#38bdf8" stroke="#0284c7" stroke-width="2"/>'''
    if expr == "broken":
        fx_overlay += '''
        <g stroke="#1e293b" stroke-width="2.5" opacity="0.5">
          <line x1="216" y1="205" x2="216" y2="246"/>
          <line x1="226" y1="200" x2="226" y2="240"/>
          <line x1="236" y1="208" x2="236" y2="236"/>
        </g>'''
    if is_angry:
        fx_overlay += '''
        <path d="M 374,218 L 384,228 M 388,215 L 378,231" stroke="#ef4444" stroke-width="3" stroke-linecap="round"/>'''

    cigar_svg = ""
    if c["prop"] == "cigar" and expr == "neutral":
        cigar_svg = '''
        <rect x="316" y="366" width="46" height="7" rx="3" transform="rotate(14 316 366)" fill="#78350f" stroke="#1c1917" stroke-width="2"/>
        <circle cx="360" cy="378" r="3.5" fill="#ef4444"/>
        <path d="M 362,370 Q 378,342 364,312 Q 350,285 372,258" fill="none" stroke="rgba(203,213,225,0.55)" stroke-width="4" stroke-linecap="round"/>'''

    svg = f'''<svg xmlns="http://www.w3.org/2000/svg" width="600" height="850" viewBox="0 0 600 850">
  <defs>
    <linearGradient id="skinGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="{c["skin"]}"/>
      <stop offset="100%" stop-color="{c["skin_sh"]}"/>
    </linearGradient>
    <linearGradient id="hairGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="{c["hair_hi"]}"/>
      <stop offset="45%" stop-color="{c["hair"]}"/>
      <stop offset="100%" stop-color="#0a0c12"/>
    </linearGradient>
    <linearGradient id="coatGrad" x1="0" y1="0" x2="1" y2="1">
      <stop offset="0%" stop-color="{c["coat"]}"/>
      <stop offset="100%" stop-color="{c["coat_sh"]}"/>
    </linearGradient>
    <linearGradient id="hatGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#3b3530"/>
      <stop offset="100%" stop-color="#171412"/>
    </linearGradient>
    <linearGradient id="irisGrad" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0%" stop-color="#0f172a"/>
      <stop offset="45%" stop-color="{c["eyes"]}"/>
      <stop offset="100%" stop-color="#bae6fd"/>
    </linearGradient>
    <filter id="softShadow" x="-10%" y="-10%" width="120%" height="120%">
      <feDropShadow dx="0" dy="6" stdDeviation="6" flood-color="#000000" flood-opacity="0.35"/>
    </filter>
  </defs>

  <g filter="url(#softShadow)">
    {back_hair}

    <!-- Tailored Torso & Smooth Curved Coat Shoulders -->
    <path d="M {sh_l},560 C {sh_l+12},490 {sh_l+72},462 248,452 L 352,452 C {sh_r-72},462 {sh_r-12},490 {sh_r},560 L {sh_r+26},850 L {sh_l-26},850 Z"
          fill="url(#coatGrad)" stroke="#090d16" stroke-width="3.6"/>

    <!-- Neck tucked seamlessly inside Collar & Shoulders -->
    <path d="M 272,388 L 270,472 Q 300,492 330,472 L 328,388 Z" fill="{c["skin"]}" stroke="#141016" stroke-width="2.8"/>
    <path d="M 272,396 Q 300,432 328,396 L 328,426 Q 300,446 272,426 Z" fill="{c["skin_sh"]}" opacity="0.6"/>

    <!-- Inner Vest -->
    <polygon points="248,456 352,456 332,760 268,760" fill="{c["vest"]}" stroke="#090d16" stroke-width="2.5"/>

    <!-- Crisp High Shirt Collar framing neck cleanly -->
    <path d="M 262,446 L 270,478 L 300,524 L 330,478 L 338,446 Q 300,466 262,446 Z" fill="#f8fafc" stroke="#cbd5e1" stroke-width="2.2"/>
    {neckwear}

    <!-- Structured Coat Lapels -->
    <polygon points="234,458 268,456 286,645 242,616 218,542" fill="{c["coat"]}" stroke="#090d16" stroke-width="3"/>
    <polygon points="366,458 332,456 314,645 358,616 382,542" fill="{c["coat"]}" stroke="#090d16" stroke-width="3"/>
    <!-- Sleeve Fold Seams -->
    <path d="M {sh_l+46},508 Q {sh_l+36},620 {sh_l+34},780" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="3"/>
    <path d="M {sh_r-46},508 Q {sh_r-36},620 {sh_r-34},780" fill="none" stroke="rgba(0,0,0,0.35)" stroke-width="3"/>
    <circle cx="294" cy="670" r="5" fill="#d4a024"/>
    <circle cx="294" cy="725" r="5" fill="#d4a024"/>

    <!-- Ears -->
    <ellipse cx="{300-jaw_w-14}" cy="298" rx="13" ry="22" fill="{c["skin_sh"]}" stroke="#141016" stroke-width="2.8"/>
    <ellipse cx="{300+jaw_w+14}" cy="298" rx="13" ry="22" fill="{c["skin_sh"]}" stroke="#141016" stroke-width="2.8"/>

    <!-- Anime Head Contour (balanced forehead & smooth chin) -->
    <path d="M {300-jaw_w-14},242 C {300-jaw_w-14},172 248,150 300,150 C 352,150 {300+jaw_w+14},172 {300+jaw_w+14},242
             C {300+jaw_w+12},322 {300+jaw_w-8},372 300,408
             C {300-jaw_w+8},372 {300-jaw_w-12},322 {300-jaw_w-14},242 Z"
          fill="url(#skinGrad)" stroke="#141016" stroke-width="3.2"/>

    <!-- Subtle Cheek Shading -->
    <ellipse cx="242" cy="316" rx="18" ry="8" fill="{c["skin_sh"]}" opacity="0.28"/>
    <ellipse cx="358" cy="316" rx="18" ry="8" fill="{c["skin_sh"]}" opacity="0.28"/>

    <!-- Left Eye -->
    <ellipse cx="254" cy="286" rx="22" ry="{eye_h}" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
    <circle cx="255" cy="286" r="13" fill="url(#irisGrad)"/>
    <circle cx="255" cy="286" r="{pupil_r}" fill="#090d16"/>
    <circle cx="249" cy="280" r="4.5" fill="#ffffff"/>
    <circle cx="261" cy="292" r="2.2" fill="#ffffff"/>
    <path d="M 229,{286-eye_h+3} Q 254,{286-eye_h-8} 279,{286-eye_h+4}" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>

    <!-- Right Eye -->
    <ellipse cx="346" cy="286" rx="22" ry="{eye_h}" fill="#ffffff" stroke="#0f172a" stroke-width="2.5"/>
    <circle cx="345" cy="286" r="13" fill="url(#irisGrad)"/>
    <circle cx="345" cy="286" r="{pupil_r}" fill="#090d16"/>
    <circle cx="339" cy="280" r="4.5" fill="#ffffff"/>
    <circle cx="351" cy="292" r="2.2" fill="#ffffff"/>
    <path d="M 321,{286-eye_h+4} Q 346,{286-eye_h-8} 371,{286-eye_h+3}" fill="none" stroke="#0f172a" stroke-width="4.5" stroke-linecap="round"/>

    <!-- Eyebrows -->
    <path d="{lbrow}" fill="none" stroke="#141016" stroke-width="4.2" stroke-linecap="round"/>
    <path d="{rbrow}" fill="none" stroke="#141016" stroke-width="4.2" stroke-linecap="round"/>

    <!-- Nose -->
    <path d="M 300,295 L 296,332 L 306,336" fill="none" stroke="{c["skin_sh"]}" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"/>

    {facial_svg}
    {mouth}
    {cigar_svg}
    {glasses_svg}
    {front_hair}
    {hat_svg}
    {pose_overlay}
    {fx_overlay}
  </g>
</svg>'''
    return svg

def main():
    with sync_playwright() as p:
        browser = p.chromium.launch()
        page = browser.new_page(viewport={"width": 600, "height": 850}, device_scale_factor=1)
        count = 0
        for cid, exprs in EXPRESSIONS.items():
            for expr in exprs:
                svg = build_svg(cid, expr)
                html = f'''<!DOCTYPE html><html><body style="margin:0;padding:0;background:transparent;overflow:hidden;">{svg}</body></html>'''
                page.set_content(html)
                out1 = os.path.join(OUT_CHAR, f"{cid}_{expr}.png")
                out2 = os.path.join(OUT_PORT, f"{cid}_{expr}.png")
                page.screenshot(path=out1, omit_background=True)
                shutil.copy2(out1, out2)
                count += 1
        browser.close()
    print(f"Rendered {count} transparent RGBA character portraits!")

if __name__ == "__main__":
    main()
