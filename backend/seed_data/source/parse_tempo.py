"""One-off: turn the 12-seater rate list text layer into tempo_rates.csv."""
import re, sys
raw = open(sys.argv[1], encoding="utf-8").read().splitlines()
skip = re.compile(r"^(SNO STATION|PHONE NO|LADAKH MAXI|RATE LIST|FOR THE YEAR|MARCH TO|ROUTE \d|NEW ROUTE|AIR PORT TO VARIOUS|WITHIN NUBRA|IF THE TEMPO|DESTINATION WILL)")
lines = [l.strip() for l in raw if l.strip() and not skip.match(l.strip())]
rows, cur = [], None
for l in lines:
    m = re.match(r"^(\d{1,3})\s*(.*)$", l)
    if m and (cur is None or int(m.group(1)) > cur[0]) and int(m.group(1)) <= 355 and not re.fullmatch(r"\d+", l.split()[0] + "x"):
        # new row starts
        n = int(m.group(1))
        if cur is None or n == cur[0] + 1 or n == cur[0] + 2:
            if cur: rows.append(cur)
            cur = [n, m.group(2)]
            continue
    cur[1] += " " + l
rows.append(cur)
DROP_ONLY = {173, 293}
def section(n):
    for hi, s in [(72,"SHAM"),(89,"SHAM_SIGHTSEEING"),(111,"AROUND_LEH"),(142,"LEH_SIGHTSEEING"),(202,"STOK"),
                  (228,"MANALI"),(277,"NUBRA"),(282,"PACKAGE_ADDON"),(296,"SRINAGAR"),(301,"PACKAGE_TOUR"),
                  (302,"AIRPORT"),(349,"NUBRA_LOCAL")]:
        if n <= hi: return s
    return "CHARGES"
out = ["sno|section|station|drop|pickup"]
for n, text in rows:
    if n >= 350: continue
    text = re.sub(r"\s+", " ", text).strip()
    nums = re.findall(r"(\d{3,6})\s*$", text)
    m = re.match(r"^(.*?)((?:\s\d{3,6}){1,2})$", text)
    name, vals = m.group(1).strip(), m.group(2).split()
    if len(vals) == 2: d, p = vals
    elif n in DROP_ONLY: d, p = vals[0], ""
    else: d, p = "", vals[0]
    out.append(f"{n}|{section(n)}|{name}|{d}|{p}")
open(sys.argv[2], "w", encoding="utf-8").write("\n".join(out) + "\n")
print(len(out) - 1, "rows")
