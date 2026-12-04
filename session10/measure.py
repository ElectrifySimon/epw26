import re, sys, statistics as st
sys.path.insert(0, "/home/simon/.hermes/profiles/quinn/skills/productivity/event-reportage-page/scripts")
WORD = re.compile(r"[A-Za-z\u00c0-\u00ff]+(?:['\u2019-][A-Za-z\u00c0-\u00ff]+)*")
SENT = re.compile(r"(?<=[.!?])\s+(?=[A-Z\u201c\"])")
raw = open(sys.argv[1], encoding="utf-8").read()
paras = []
for block in raw.split("\n\n"):
    b = block.strip()
    if not b or b.startswith("#") or re.match(r"^\d{1,2} \w+ \d{4} \|", b):
        continue
    if b.startswith("[FIGURE"):
        continue
    paras.append(b.replace("\n", " "))
MOVES = ("in ", "on ", "turning ", "asked", "noting", "opening", "offering", "pointing",
         "looking ", "a question", "a comment", "a panel", "moderated ")
named = move = other = 0
for i, p in enumerate(paras, 1):
    ws = p.split()
    head = ws[0].lower()
    if p[:1].isupper() and "," in " ".join(ws[:8]):
        kind = "NAMED"; named += 1
    elif any(head.startswith(m) for m in MOVES):
        kind = "move"; move += 1
    else:
        kind = "other"; other += 1
    sents = [s.strip() for s in SENT.split(p) if s.strip()]
    lens = [len(WORD.findall(s)) for s in sents]
    print(f"{i:2d} {kind:5s} w={len(WORD.findall(p)):3d} s={len(sents)} {lens}")
print("named", named, "move", move, "other", other, "total", len(paras))
