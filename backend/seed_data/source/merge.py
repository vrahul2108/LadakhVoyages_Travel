"""Merge the car-taxi card, the 12-seater tempo card and the Nubra local table into one routes file.

Output columns: code|category|name|duration_days|is_adjustment|<vehicle>_drop|<vehicle>_return ... |sources
"""
import csv, re, sys, json
from pathlib import Path
here = Path(sys.argv[1]); out = Path(sys.argv[2])

CARS = ["fortuner", "crysta", "innova", "xylo", "eeco"]
SPELL = [(r"\bDESKIT\b|\bDISKET\b", "DISKIT"), (r"\bHUNDUR\b|\bHUNDAR\b", "HUNDER"), (r"\bSHAYOUK\b|\bSHAYOK\b|\bSHYOUK\b", "SHYOK"),
         (r"\bTHIKSEY\b|\bTHIKSAY\b", "THIKSAY"), (r"\bTSOMRIRI\b|\bTSOMORIR\b|\bTOSMORIRI\b|\bTSOMORIRIR\b", "TSOMORIRI"), (r"\bHANLEY\b|\bHANLAY\b", "HANLE"),
         (r"\bCHAMDAY\b", "CHEMDAY"), (r"\bSANGKAR\b", "SANKAR"), (r"\bTAGLANG LA\b|\bTAKLANG LA\b|\bTAGLANGLA\b|\bTANGLANGLA\b|\bTAGLANG-LA\b", "TAGLANGLA"),
         (r"\bTSAGA LA\b|\bTSAGALA\b", "TSAGALA"), (r"\bB/ ?CAMP\b", "BASE CAMP"), (r"\bSUMUR\b|\bSUMMOR\b", "SUMOOR"), (r"\bPANAMICK\b", "PANAMIK"),
         (r"\bMAHI\b|\bMAHAY\b|\bMAHEY\b", "MAHE"), (r"\bDAYS\b", "DAY"), (r"\bKHARDONGLA\b|\bKHARDUNG LA\b", "KHARDONGLA"), (r"\bCHANGLA\b|\bCHANG LA\b", "CHANGLA"),
         (r"\bWARILA\b|\bWARI-LA\b|\bWARI LA\b", "WARILA"), (r"\bPATHAR\b|\bPATTHAR\b", "PATHAR"), (r"\bSAHAB\b|\bSAHIB\b", "SAHIB"),
         (r"\bMAGNETIC POINT\b|\bMAGNETIC HILL\b", "MAGNETIC"), (r"\bRIZONG\b", "REZONG"), (r"\bSKUBUCHAN\b", "SKURBUCHAN"), (r"\bSKINDYANG\b", "SKINDIYANG"),
         (r"\bHENASKUT\b", "HENASKOT"), (r"\bKHALTSI\b", "KHALTSE"), (r"\bLINGSHED\b", "LINGSHAT"), (r"\bSNYMOO\b", "NIYMO"), (r"\bPHOTOLA\b", "PHOTO LA"),
         (r"\bTINGMOSGANG\b|\bTIMISGAM\b", "TEMISGAM"), (r"\bSCHUKPACHAN\b|\bHEMISSHUKPACHAN\b", "SHUKPACHAN"), (r"\bSECMOL\b", "SECMOL"),
         (r"\bHOUSING COLONEY\b", "HOUSING COLONY"), (r"\bGANGLAS\b", "GANGLES"), (r"\bGOMPA\b", "GONPA"), (r"\bSABOO\b", "SABU"),
         (r"\bYOURTHUNG\b", "YOUTUNG"), (r"\bKUNGUAM\b", "KUNGYAM DOO"), (r"\bKERY\b", "KAIRAY"), (r"\bKOYUL\b", "KUYUL"), (r"\bLIKTSE\b", "LIKTSEY"),
         (r"\bMERAK\b", "MAAN MERAK"), (r"\bSKITMANG\b", "SKIDMANG"), (r"\bNYOMA\b", "NYOMA"), (r"\bZINGRAL\b", "ZINGRAL"), (r"\bDURBUK\b", "DURBUK"),
         (r"\bSERCHU\b|\bSARCHU\b", "SARCHU"), (r"\bTSOKER\b", "TSOKAR"), (r"\bBRANDY\b|\bBARANDY\b", "BRANDY"), (r"\bJESPA\b", "JISPA"),
         (r"\bDEPRING\b", "DIPRING"), (r"\bMIRU\b|\bMEERU\b", "MIRU"), (r"\bRUMTSA\b", "RUMTSE"), (r"\bKHALSAR\b|\bKHALTSAR\b", "KHALSAR"),
         (r"\bDIGGER\b|\bTIGGE\b", "DIGGER"), (r"\bSTAKSHA\b", "STAKSHA"), (r"\bBHEMA\b|\bBEEMA\b|\bBHEEMA\b", "BEEMA"), (r"\bDHA\b|\bDAH\b", "DAH"),
         (r"\bCHUCHOT SHAMMA\b", "CHUCHOT SHAMMA"), (r"\bTSAKMA\b", "TSAKMA"), (r"\bMORUBHAG\b|\bMORUBUK\b", "MORUBUK"), (r"\bSPANGMIK\b", "SPANGMIK"),
         (r"\bTHOISE\b", "THOISE"), (r"\bHALF\b", "HALF"), (r"\bKARGIL KUMBATHANG\b", "KARGIL KUMBATHANG"), (r"\bDRASS IN 1 DAY\b", "DRASS WAR MEMORIAL 1 DAY"),
         (r"\bDRASS IN 2 DAY\b", "DRASS WAR MEMORIAL 2 DAY"), (r"\bSONAMARG\b|\bSONAMARAG\b", "SONAMARG"), (r"\bSPITUK GONPA\b", "SPITUK GONPA")]
STOP = {"IN", "VIA", "TO", "AND", "THE", "OF", "BACK", "LEH", "1/2", "ZERO", "POINT", "HALF", "TRIP", "ABOVE", "SAME"}

def norm(name):
    s = name.upper().replace("–", "-")
    s = re.sub(r"[(),/&\-]", " ", s.replace("B/ CAMP", "BASE CAMP").replace("B/CAMP", "BASE CAMP"))
    s = re.sub(r"\s+", " ", s).strip()
    for pat, rep in SPELL: s = re.sub(pat, rep, s)
    return s

def tokens(name):
    return frozenset(t for t in norm(name).split() if t not in STOP)

def days(name):
    s = name.upper()
    m = re.search(r"(\d)\s*/\s*(\d)\s*DAYS?", s)
    if m: return int(m.group(2))
    m = re.search(r"(\d)\s*NIGHTS?\s*/\s*(\d)\s*DAYS?", s)
    if m: return int(m.group(2))
    m = re.search(r"(\d)\s*DAYS?", s)
    return int(m.group(1)) if m else 1

def to_int(v):
    v = (v or "").strip()
    return int(v) if v and v != "0" else None

CAT = {"SHAM": "sham", "SHAM_SIGHTSEEING": "sham-sightseeing", "STOK": "eastern-ladakh", "STOK_SIGHTSEEING": "eastern-ladakh-sightseeing",
       "AROUND_LEH": "around-leh", "LEH_SIGHTSEEING": "leh-sightseeing", "MANALI": "leh-manali", "SRINAGAR": "leh-srinagar",
       "NUBRA": "nubra", "NUBRA_SIGHTSEEING": "nubra-sightseeing", "PACKAGE_TOUR": "multi-day-circuits", "PACKAGE_ADDON": "add-ons",
       "AIRPORT": "airport-transfers", "NUBRA_LOCAL": "within-nubra"}

routes = []  # dicts
def add(cat, name, src):
    r = {"category": CAT[cat], "name": name, "days": days(name), "rates": {}, "sources": [src], "tok": tokens(name)}
    routes.append(r); return r

with open(here / "taxi_rates.csv", encoding="utf-8") as f:
    rd = csv.reader(f, delimiter="|"); next(rd)
    for row in rd:
        sec, name, *vals, src = row
        r = add(sec, name, "taxi_card_2025_26 " + src)
        for i, car in enumerate(CARS):
            d, ret = to_int(vals[2 * i]), to_int(vals[2 * i + 1])
            if d or ret: r["rates"][car] = (d, ret)

# Nubra local table (printed in the Innova column of the car card) -> separate category "within-nubra"
nubra_local = {}
with open(here / "nubra_local.csv", encoding="utf-8") as f:
    rd = csv.reader(f, delimiter="|"); next(rd)
    for st, d, ret in rd:
        r = add("NUBRA_LOCAL", st, "taxi_card_2025_26 p20-21 (from Diskit, Innova column)")
        r["rates"]["innova"] = (to_int(d), to_int(ret))

MANUAL = {  # tempo sno -> exact car-card name, for lines whose wording differs too much for token matching
    85: "Alchi-Likir-Lamayuru-Temisgam-Hemisshukpachan-Rezong in 1 day",
    86: "Alchi-Likir-Rezong-Lamayuru-Temisgam-Aang back via Hemisshukpachan in 2 days",
    84: "Temisgam pickup-Lamayuru back to Leh",
    82: "Hall of Fame-Magnetic Hill-Pathar Sahib-Sangam-Spituk-Alchi-Likir",
    83: "Hall of Fame-Magnetic Hill-Pathar Sahib-Sangam-Spituk",
    78: "Alchi-Likir-Basgo-Ulley Tokpo",
    87: "Dah-Beema-Sanjak back to Leh via Lamayuru in 2 days",
    88: "Dah-Beema back to Leh via Lamayuru in 2 days",
    73: "Alchi-Mangu-Sumda Chun",
    48: "Rumbak-Jingchen via Choglamsar Bridge", 49: "Rumbak-Jingchen via Spituk Bridge",
    56: "Secmol Center Phey", 25: "Indian Oil Phyang", 38: "Phey Rafting Point",
    143: "Changla", 144: "Changla Zingral", 151: "Chushul in 2 days, Pangong via Nyoma", 152: "Chushul via Tangtse in 1 day",
    153: "Chushul via Tangtse in 2 days", 156: "Hanle", 154: "Demjok", 150: "Chumur", 164: "Kuyul", 166: "Loma Bend",
    167: "Mahey Bridge", 168: "Mahey Sumdo", 171: "Maan via Pangong in 2 days", 172: "Maan-Merak via Pangong in 2 days",
    176: "Nyoma", 177: "Pangong Lake, Spangmik in 1 day", 178: "Pangong Lake, Spangmik in 2 days",
    195: "Tangyar via Wari-la", 199: "Warila-Phoo", 200: "Tsomoriri via Mahay Bridge",
    201: "Dhad-Tsokar-Tsomoriri back via Mahay Bridge in 2 days", 202: "Tsokar-Tsomoriri via Taglang La back via Mahay Bridge in 2 days",
    203: "Brandy Nallah", 204: "Darcha-Jispa", 206: "Dhad via Taglangla", 208: "Keylong", 209: "Kharnak via Taglangla",
    210: "Manali in 2 days", 213: "Serchu", 214: "Spang", 215: "Taglang La", 216: "Tsokar via Taglang La", 217: "Zara via Taglang La",
    220: "Tsokar-Tsomoriri-Manali in 2/3 days", 221: "Tsokar-Tsomoriri-Jispa in 2/3 days", 222: "Tsokar-Tsomoriri-Keylong in 2/3 days",
    223: "Tsomoriri-Tsokar-Dipring in 1/2 days", 224: "Sarchu via Tsomoriri-Tsokar in 1/2 days", 225: "Tsomoriri-Tsokar-Baralacha in 1/2 days",
    226: "Nyoma-Loma Bend-Tsomoriri via Mahay Bridge in 1/2 days",
    231: "CP", 232: "Charasa", 233: "Digger", 234: "Diskit", 235: "Hunder", 236: "Khaltsar",
    237: "Khardung La Top", 238: "Khardong Village", 239: "Kuri", 240: "North Pullu", 241: "Panamik", 242: "Partapur", 243: "Sasoma",
    244: "Skuru", 245: "South Pullu", 246: "Staksha", 247: "Sumoor", 249: "Thoise",
    250: "Diskit-Hunder in 1 day", 251: "Diskit-Hunder in 2 days", 253: "Diskit-Hunder-Sumoor in 2 days",
    254: "Diskit-Hunder-Sumoor-Panamik in 2 days", 255: "Diskit-Hunder-Sumoor-Panamik via Warila in 2 days",
    256: "Diskit-Hunder-Turtuk in 2 days",
    257: "Diskit-Hunder-Turtuk-Pangong via Shyok in 3 days", 258: "Diskit-Hunder-Turtuk-Pangong via Shyok in 4 days",
    259: "Diskit-Hunder-Sumoor-Panamik-Turtuk-Pangong via Shyok in 3 days",
    260: "Diskit-Hunder-Pangong via Shyok in 2 days", 261: "Diskit-Hunder-Pangong via Shyok in 3 days",
    271: "Digger via Warila",
    272: "Diskit-Hunder-Turtuk-Pangong via Shyok-Tsomoriri via Tsaga La back via Tsokar-Taglang La in 5 days (Code 1)",
    273: "Diskit-Hunder-Turtuk-Pangong via Shyok-Tsomoriri via Chushul, Yaya Tso back via Tsokar-Taglang La in 5 days",
    276: "Diskit-Hunder to Pangong via Warila and Changla 3 days",
    278: "Include Insa in Code 2 trip", 279: "Include Hanle in Code 1 & 2 trip", 282: "Include Manali drop in Code 1 & 2 trip",
    283: "Kargil", 284: "Kargil via Batalik in 2 days", 285: "Kargil via Sanjak in 2 days", 286: "Kargil-Kumbathang",
    287: "Dah-Beema-Kargil via Batalik back to Leh via Lamayuru in 3 days", 288: "Srinagar via Kargil-Batalik in 2 days",
    289: "Drass War Memorial 2 days", 290: "Drass War Memorial 1 day", 291: "Sonamarg", 292: "Baltal",
    293: "Srinagar drop in 1 day", 294: "Srinagar in 2 days", 295: "Jammu in 2 days", 296: "Kargil-Drass via Batalik in 2 days",
    298: "Diskit-Hunder-Sumoor-Panamik-Base Camp in 3 days", 299: "Diskit-Hunder-Sumoor-Panamik-Base Camp-Pangong via Shyok in 3 days",
    302: "Airport to around Leh within 7 km",
    112: "Spituk-Phyang", 113: "Spituk-Phyang-Sankar", 115: "Shanti Stupa-Leh Palace-Sankar", 116: "Shanti Stupa-Sankar",
    117: "Shanti Stupa-Leh Palace-Tsemo", 118: "Shanti Stupa-Hall of Fame-Market", 119: "Shanti Stupa-Leh Palace-Market",
    120: "Shanti Stupa-Leh Palace", 121: "Shanti Stupa-Market", 122: "Leh Palace-Market", 124: "Leh Market",
    125: "Matho-Stakna", 127: "Takthok-Chemday", 128: "Stok-Stakna-Matho", 129: "Palam-Stok via Spituk Pharka",
    130: "Stok-Stakna-Matho-Hemis", 131: "Stok-Stakna", 132: "Shey-Thiksay", 133: "Shey-Thiksay-Hemis",
    134: "Shey-Thiksay-Hemis-Sindhu Ghat-Rancho School", 135: "Shey-Thiksay-Hemis-Sindhu Ghat-Rancho School-Zangdok Palgiri",
    136: "Shey-Thiksay-Stok", 137: "Shey-Thiksay-Stok-Hemis", 138: "Shey-Thiksay-Hemis-Stakna", 139: "Chemday-Takthok-Hemis",
    140: "Chemday-Takthok-Stok-Stakna-Matho", 141: "Shey-Thiksay-Hemis-Stakna-Stok-Matho-Chemday-Takthok",
}
NO_MATCH = {104, 229, 230}
MANUAL.update({28: "Lingshat Gonpa", 33: "Mulbek", 40: "Phokarzong", 92: ("around-leh", "Choglamsar Bridge"),
    98: ("around-leh", "Hall of Fame"), 123: ("leh-sightseeing", "Hall of Fame"), 99: "Disket-tsal / Housing Colony",
    188: ("eastern-ladakh", "Stok Palace"), 180: "Shang Village"})
MANUAL_LOCAL = {309: "Chamgaeh", 312: "Chulunkha", 318: "Khardong Top", 320: "Khemi", 323: "Kuri", 325: "Murgi", 337: "Terchey",
    342: "Tyakshi", 343: "Udmaroo Bridge", 345: "Yarmagonbo", 346: "Youlkham", 348: "Tongstot"}  # tempo "HALL OF FAME" sightseeing duplicates around-leh entry 98; keep tempo 98 matched instead

by_name = {}
for r in routes:
    by_name.setdefault((r["name"], r["category"] != "within-nubra"), r)
unmatched = []
by_cat = {(r["category"], r["name"]): r for r in routes}
with open(here / "tempo_rates.csv", encoding="utf-8") as f:
    rd = csv.reader(f, delimiter="|"); next(rd)
    for sno, sec, name, d, p in rd:
        sno = int(sno); d, p = to_int(d), to_int(p)
        src = f"maxicab_12_seater_2025_26 sno {sno}"
        target = None
        if sno in MANUAL_LOCAL:
            target = by_cat.get(("within-nubra", MANUAL_LOCAL[sno]))
        elif sno in NO_MATCH:
            target = None
        elif sno in MANUAL:
            key = MANUAL[sno]
            target = by_cat.get(key) if isinstance(key, tuple) else by_name.get((key, True))
            if target is None: print("MANUAL MISS", sno, MANUAL[sno])
        elif sno not in NO_MATCH:
            tk = tokens(name)
            cands = [r for r in routes if r["tok"] == tk and "tempo" not in r["rates"]
                     and (r["category"] == "within-nubra") == (sec == "NUBRA_LOCAL")]
            if len(cands) == 1: target = cands[0]
        if target is None:
            title = name.title().replace(" Via ", " via ").replace(" In ", " in ").replace(" To ", " to ").replace("1/2 Days", "1/2 days").replace(" Days", " days").replace(" Day", " day")
            target = add(sec, title, src); unmatched.append((sno, sec, name))
        else:
            target["sources"].append(src)
        if sec == "NUBRA_LOCAL" and target["category"] == "within-nubra":
            pass
        target["rates"]["tempo"] = (d, p)

VEH = CARS + ["tempo"]
def slug(s):
    s = re.sub(r"[^a-z0-9]+", "-", s.lower()).strip("-")
    return s if len(s) <= 80 else s[:81].rsplit("-", 1)[0]
seen = set()
with open(out, "w", encoding="utf-8", newline="") as f:
    w = csv.writer(f)
    w.writerow(["code", "category", "name", "duration_days", "is_adjustment"] + [f"{v}_{k}" for v in VEH for k in ("drop", "return")] + ["sources"])
    for r in routes:
        code = slug(r["category"] + "-" + r["name"]); base = code; i = 2
        while code in seen: code = f"{base}-{i}"; i += 1
        seen.add(code)
        adj = "deduct" if re.search(r"deduct", r["name"], re.I) else ("add" if r["category"] == "add-ons" else "")
        cells = []
        for v in VEH:
            d, ret = r["rates"].get(v, (None, None))
            cells += ["" if d is None else d, "" if ret is None else ret]
        w.writerow([code, r["category"], r["name"], r["days"], adj] + cells + ["; ".join(r["sources"])])
for r in routes:
    if "tempo" in r["rates"] and "innova" in r["rates"]:
        a = r["rates"]["tempo"]; b = r["rates"]["innova"]
        for x, y in zip(a, b):
            if x and y and not (1.1 < x / y < 1.45): print("RATIO?", round(x / y, 2), r["name"], a, b)
print("routes:", len(routes), "tempo unmatched (kept as own rows):", len(unmatched))
for u in unmatched: print("  ", u)
