# 전직 직업 그림(heroPx) 생성 — design/prompt2-design.txt 를 다시 쓴다(개발용, 배포되지 않는다)
# 사용: python tools/genheroes.py   (three-seals 폴더에서) → node tools/checkart.cjs → node tools/buildart.cjs
# 필드(rows): 14x15 정면, 머리가 큰 체형.  전투 대기(battle)·행동(act): 17x15 뒷모습, 팔과 무기만 다르다.
import re
SRC = 'design/prompt2-design.txt'
old = open(SRC, encoding='utf-8').read()
pals = {m.group(1): m.group(2) for m in re.finditer(r"^  (\w+):\{ px:2, pal:\{(.*?)\},\s*$", old, re.M)}

def ov(rows, r, c, s):
    row = list(rows[r])
    for i, ch in enumerate(s):
        if ch != ' ':
            row[c + i] = ch
    rows[r] = ''.join(row)

def mk(head, body, W):
    rows = head + body
    assert len(rows) == 15, len(rows)
    for i, r in enumerate(rows):
        assert len(r) == W, (i, r, len(r))
    return list(rows)

# ---------- 필드 (14칸, 정면) ----------
FACE = ["..ohsessesho..", "..ossessesso..", "..ocssssssco..", "...oossssoo..."]
HOODFACE = ["..obsessesbo..", "..obsessesbo..", "..obcsssscbo..", "...oobssboo..."]
HELMFACE = ["..obsessesbo..", "..ossessesso..", "..ocssssssco..", "...oossssoo..."]
F_HELM = ["..............", "....oooooo....", "...obbbbbbo...", "..oblbbbbbdo..", "..okkkkkkkko.."]
F_BAND = ["..............", "....oooooo....", "...ohhhhhho...", "..ohhhhhhhho..", "..olbbbbbbbobb"]
F_HAT = ["......oo......", ".....olbo.....", "....olbbdo....", "...okkkkkko...", ".oollbbbbddoo."]
F_HOOD = ["..............", "....oooooo....", "...obbbbbbo...", "..oblbbbbbbo..", "..obbddddbbo.."]
F_MITR = ["......oo......", ".....oaao.....", "....oallao....", "...oallllao...", "..ohhsssshho.."]
F_HALO = ["....llllll....", "....oooooo....", "...ohhhhhho...", "..ohhhhhhhho..", "..ohhsssshho.."]
F_SNIP = ["..........l...", "....ooooolo...", "...obbbbbbdo..", "...okkkkkkko..", ".oobbbbbbbbdo."]
F_CAP = ["....oo........", "...obboooo....", "...obbbbbbol..", "..obbbbbbbbol.", "..ohhsssshho.."]
FB = ["...olbbbbdo...", "..oslbbbbdso..", "...okkkkkko...", "...olbbbbdo...", "....on..no....", "....oo..oo...."]
FR = ["...olbbbbdo...", "..oslbbbbdso..", "...olbkkbdo...", "..olbbbbbbdo..", "..olbbbbbbdo..", "..oooooooooo.."]

def fcape(r, robe=False):  # 망토: 몸 양옆으로 퍼진다
    ov(r, 11, 1, ".d"); ov(r, 11, 11, "d.")
    ov(r, 12, 1, "od"); ov(r, 12, 11, "do")
    ov(r, 13, 1, "odd"); ov(r, 13, 10, "ddo")
    ov(r, 14, 1, "ooo"); ov(r, 14, 10, "ooo")
    if robe:
        ov(r, 13, 1, "od"); ov(r, 13, 11, "do"); ov(r, 14, 1, "oooooooooooo")

def flocks(r):  # 치유사: 길게 내린 옆머리
    ov(r, 8, 2, "h"); ov(r, 8, 11, "h"); ov(r, 9, 2, "h"); ov(r, 9, 11, "h")

def fshield(r):
    ov(r, 9, 0, "ooo"); ov(r, 10, 0, "oalo"); ov(r, 11, 0, "oaao"); ov(r, 12, 1, "oo")

F = {}
r = mk(F_HELM + HELMFACE, FB, 14); fshield(r); F['guardian'] = r
r = mk(F_HELM + HELMFACE, FB, 14); ov(r, 2, 1, "l"); ov(r, 2, 12, "l"); ov(r, 3, 0, "ll"); ov(r, 3, 12, "ll"); ov(r, 1, 6, "aa"); fshield(r)
ov(r, 12, 11, "do"); ov(r, 13, 10, "ddo"); ov(r, 14, 10, "ooo"); F['paladin'] = r
r = mk(F_BAND + FACE, FB, 14); ov(r, 5, 13, "b"); F['blademaster'] = r
r = mk(F_BAND + FACE, FB, 14); ov(r, 5, 12, "lb"); ov(r, 6, 13, "b"); ov(r, 7, 13, "l"); fcape(r); F['swordsaint'] = r
r = mk(F_HAT + FACE, FR, 14); F['archsage'] = r
r = mk(F_HAT + FACE, FR, 14); ov(r, 0, 10, "a"); ov(r, 1, 9, "aaa"); ov(r, 2, 10, "a"); fcape(r, True); F['archmage'] = r
r = mk(F_HOOD + HOODFACE, FR, 14); F['shadowmage'] = r
r = mk(F_HOOD + HOODFACE, FR, 14); r[0] = "...oo....oo..."; r[1] = "..obboooobbo.."; ov(r, 3, 6, "aa"); fcape(r, True); F['nightsage'] = r
r = mk(F_MITR + FACE, FR, 14); flocks(r); F['highpriest'] = r
r = mk(F_MITR + FACE, FR, 14); flocks(r); ov(r, 1, 2, "l"); ov(r, 2, 11, "l"); ov(r, 0, 3, "l"); ov(r, 3, 12, "l"); fcape(r, True); F['saint'] = r
r = mk(F_HALO + FACE, FR, 14); flocks(r); F['judge'] = r
r = mk(F_HALO + FACE, FR, 14); flocks(r)
ov(r, 8, 0, "l"); ov(r, 8, 13, "l"); ov(r, 9, 0, "ll"); ov(r, 9, 12, "ll"); ov(r, 10, 0, "ll"); ov(r, 10, 12, "ll"); ov(r, 11, 1, "l"); ov(r, 11, 12, "l"); F['arbiter'] = r
r = mk(F_SNIP + FACE, FB, 14); F['sniper'] = r
r = mk(F_SNIP + FACE, FB, 14); ov(r, 5, 8, "l"); ov(r, 6, 8, "l"); fcape(r); F['deadshot'] = r
r = mk(F_CAP + FACE, FB, 14); F['ranger'] = r
r = mk(F_CAP + FACE, FB, 14); ov(r, 0, 11, "l"); ov(r, 1, 11, "l"); fcape(r); F['stormarcher'] = r

# ---------- 전투 (17칸, 뒷모습) ----------
# 적은 화면 위쪽에 있으므로 아군은 늘 등을 보인다. 대기(battle)와 행동(act)은 머리·몸이 같고
# 팔과 무기만 움직인다 — 자세가 바뀔 때 그림이 통째로 바뀌어 튀는 일이 없다.
KHAIR = [".ohhhhhhhho......", ".oHhhhhhhHo......", "..oHhhhhHo.......", "...oooooo........"]
KHOOD = [".obbbbbbbdo......", ".obbbbbbddo......", "..obbbbddo.......", "...oooooo........"]
KHELM = [".okkkkkkkko......", ".obbbbbbbdo......", "..obbbbddo.......", "...oooooo........"]
K_HELM = [".................", "...oooooo........", "..obbbbbbo.......", ".oblbbbbbbo......", ".obbbbbbbdo......"]
K_BAND = [".................", "...oooooo........", "..ohhhhhho.......", ".ohhhhhhhho......", ".obbbbbbbbo......"]
K_HAT = [".....oo..........", "....olbo.........", "...olbbdo........", "..okkkkkko.......", "oollbbbbbddoo...."]
K_HOOD = [".................", "...oooooo........", "..obbbbbbo.......", ".oblbbbbbbo......", ".obbbbbbbdo......"]
K_MITR = [".....oo..........", "....oaao.........", "...oallao........", "..oallllao.......", ".ohhhhhhhho......"]
K_HALO = ["...llllll........", "...oooooo........", "..ohhhhhho.......", ".ohhhhhhhho......", ".ohhhhhhhho......"]
K_SNIP = [".l...............", "..loooooo........", "..obbbbbbo.......", "..okkkkkko.......", "oobbbbbbbbdoo...."]
K_CAP = ["....l............", "...lloooo........", "..oobbbbbo.......", "oobbbbbbbbo......", ".ohhhhhhhho......"]
BB = ["...olbbbbdo......", "...olbbbbdo......", "...okkkkkko......", "...olbbbbdo......", "..ono...ono......", "..ooo...ooo......"]
BR = ["...olbbbbdo......", "...olbbbbdo......", "...olbkkbdo......", "..olbbbbbbdo.....", ".olbbbbbbbbdo....", ".oooooooooooo...."]

def glow(r, pts):
    for x, y in pts:
        ov(r, y, x, "l")

def klong(r):  # 치유사: 등까지 내려오는 머리
    ov(r, 8, 3, "ohhhhhho"); ov(r, 9, 4, "hhhhhh"); ov(r, 10, 5, "hhhh")

def kcape(r, robe=False):  # 뒤에서는 망토가 등을 덮는다
    ov(r, 9, 2, "odddddddo"); ov(r, 10, 2, "oddlddddo"); ov(r, 11, 1, "oddddddddo"); ov(r, 12, 1, "oddddddddo")
    if not robe:
        ov(r, 13, 1, "oddddddddo")

def ktails(r, long=False):  # 머리띠 매듭과 늘어진 끈
    ov(r, 5, 5, "bb"); ov(r, 6, 5, "b b")
    if long:
        ov(r, 7, 5, "l l")

# 무기: act=False 는 옆에 들고 선 모습, act=True 는 적(위쪽)을 향해 뻗은 모습
def w_shield(r, act):  # 방패를 앞으로 밀어 올린다
    dy = -3 if act else 0
    ov(r, 10 + dy, 10, "s")
    ov(r, 7 + dy, 12, "ooo"); ov(r, 8 + dy, 11, "oaaao"); ov(r, 9 + dy, 11, "oalao"); ov(r, 10 + dy, 11, "oalao"); ov(r, 11 + dy, 11, "oaaao"); ov(r, 12 + dy, 12, "oao"); ov(r, 13 + dy, 13, "o")
    if act:
        ov(r, 8, 10, "s"); ov(r, 2, 11, "a"); ov(r, 2, 15, "a"); ov(r, 1, 13, "a")

def w_blade(r, act):  # 칼을 머리 위로 올려 벤다
    if not act:
        ov(r, 10, 10, "ss"); ov(r, 9, 11, "kk")
        for x, y in [(12, 8), (13, 7), (13, 6), (14, 5), (14, 4), (15, 3)]:
            ov(r, y, x, "a")
    else:
        ov(r, 8, 10, "ss"); ov(r, 7, 12, "s"); ov(r, 6, 11, "kkk")
        for y in range(0, 6):
            ov(r, y, 12, "a")
        for x, y in [(14, 0), (15, 1), (16, 3), (16, 5)]:  # 칼이 지나간 자리
            ov(r, y, x, "a")

def w_pole(r, act, top):  # 지팡이를 들어 올린다
    for y in range(top, 12 if act else 15):
        ov(r, y, 13, "k")
    ov(r, 8 if act else 10, 10, "sss")

def w_orb(r, act):
    w_pole(r, act, 3); ov(r, 0, 13, "l"); ov(r, 1, 12, "lal"); ov(r, 2, 12, "lll")
    if act:
        for x, y in [(10, 1), (15, 0), (16, 2), (15, 4), (11, 3)]:
            ov(r, y, x, "a")

def w_scythe(r, act):
    w_pole(r, act, 2); ov(r, 1, 11, "aaaa"); ov(r, 2, 14, "aaa"); ov(r, 3, 16, "a"); ov(r, 4, 16, "a")
    if act:
        glow(r, [(10, 0), (15, 0), (11, 3), (15, 5)])

def w_ring(r, act):
    w_pole(r, act, 4); ov(r, 0, 12, "lll"); ov(r, 1, 11, "l a l"); ov(r, 2, 11, "l a l"); ov(r, 3, 12, "lll")
    if act:
        for x, y in [(10, 0), (16, 0), (16, 4), (10, 4), (13, 1), (13, 2)]:
            ov(r, y, x, "a")

def w_gavel(r, act):
    w_pole(r, act, 3); ov(r, 1, 11, "akkka"); ov(r, 2, 11, "akkka")
    if act:
        for x, y in [(10, 0), (16, 0), (13, 0), (16, 4), (10, 4)]:
            ov(r, y, x, "a")

def w_bow(r, act):  # 활을 위로 겨눠 쏜다
    if not act:
        ov(r, 9, 10, "ss"); ov(r, 4, 11, "kk"); ov(r, 14, 11, "kk")
        for x, y in [(13, 5), (14, 6), (14, 7), (15, 8), (15, 9), (15, 10), (14, 11), (14, 12), (13, 13)]:
            ov(r, y, x, "k")
    else:
        ov(r, 8, 10, "sss"); ov(r, 7, 13, "s")
        for x, y in [(10, 6), (11, 5), (12, 4), (13, 4), (14, 4), (15, 5), (16, 6)]:
            ov(r, y, x, "k")
        for y in range(0, 7):
            ov(r, y, 13, "a")

def w_xbow(r, act):  # 석궁을 위로 겨눠 쏜다
    if not act:
        ov(r, 9, 10, "ss"); ov(r, 9, 12, "kkkk")
        for x, y in [(13, 6), (14, 7), (15, 8), (15, 10), (14, 11), (13, 12)]:
            ov(r, y, x, "k")
    else:
        ov(r, 8, 10, "sss")
        ov(r, 5, 11, "kkkkk"); ov(r, 6, 10, "k"); ov(r, 6, 16, "k")
        for y in range(3, 8):
            ov(r, y, 13, "k")
        ov(r, 0, 13, "a"); ov(r, 1, 13, "a")

def wings(r):
    ov(r, 8, 0, "ll"); ov(r, 9, 0, "lll"); ov(r, 10, 0, "lll"); ov(r, 11, 1, "ll"); ov(r, 8, 11, "l"); ov(r, 9, 11, "l")

def helmwings(r):
    ov(r, 2, 0, "l"); ov(r, 3, 0, "l"); ov(r, 2, 10, "l"); ov(r, 3, 11, "l")

def star(r):
    ov(r, 0, 2, "a"); ov(r, 1, 1, "aaa"); ov(r, 2, 2, "a")

def ears(r):
    r[0] = "..oo...oo........"; r[1] = "..obooobo........"

# id: (머리, 뒤통수, 몸, [무기 전에 얹는 것], 무기, [무기 뒤에 얹는 것], 빛 조각)
SPEC = {
    'guardian':    (K_HELM, KHELM, BB, [], w_shield, [], []),
    'paladin':     (K_HELM, KHELM, BB, [helmwings, kcape], w_shield, [], []),
    'blademaster': (K_BAND, KHAIR, BB, [ktails], w_blade, [], []),
    'swordsaint':  (K_BAND, KHAIR, BB, [lambda r: ktails(r, True), kcape], w_blade, [], [(16, 8), (11, 4)]),
    'archsage':    (K_HAT, KHAIR, BR, [], w_orb, [], []),
    'archmage':    (K_HAT, KHAIR, BR, [star, lambda r: kcape(r, True)], w_orb, [], [(16, 6)]),
    'shadowmage':  (K_HOOD, KHOOD, BR, [], w_scythe, [], []),
    'nightsage':   (K_HOOD, KHOOD, BR, [ears, lambda r: kcape(r, True)], w_scythe, [], [(16, 1), (11, 5)]),
    'highpriest':  (K_MITR, KHAIR, BR, [klong], w_ring, [], []),
    'saint':       (K_MITR, KHAIR, BR, [lambda r: kcape(r, True), klong], w_ring, [], [(8, 0), (16, 6)]),
    'judge':       (K_HALO, KHAIR, BR, [klong], w_gavel, [], []),
    'arbiter':     (K_HALO, KHAIR, BR, [klong], w_gavel, [wings], [(16, 6)]),
    'sniper':      (K_SNIP, KHAIR, BB, [], w_xbow, [], []),
    'deadshot':    (K_SNIP, KHAIR, BB, [kcape], w_xbow, [], [(16, 9), (16, 12)]),
    'ranger':      (K_CAP, KHAIR, BB, [], w_bow, [], []),
    'stormarcher': (K_CAP, KHAIR, BB, [lambda r: ov(r, 0, 7, "l"), kcape], w_bow, [], [(16, 9), (16, 12)]),
}

def kbuild(id, act):
    head, back, body, pre, weapon, post, pts = SPEC[id]
    r = mk(head + back, body, 17)
    for f in pre:
        f(r)
    weapon(r, act)
    for f in post:
        f(r)
    glow(r, pts)
    return r

K = {id: kbuild(id, False) for id in SPEC}
A = {id: kbuild(id, True) for id in SPEC}

order = ['guardian', 'paladin', 'blademaster', 'swordsaint', 'archsage', 'archmage', 'shadowmage', 'nightsage',
         'highpriest', 'saint', 'judge', 'arbiter', 'sniper', 'deadshot', 'ranger', 'stormarcher']
q = lambda rows: ",\n      ".join('"' + x + '"' for x in rows)
out = ["heroPx:{"]
for id in order:
    pal = pals[id]
    if "c:'" not in pal:
        pal += ", c:'#eea596'"
    out.append("  %s:{ px:2, pal:{%s},\n    rows:[\n      %s ],\n    battle:[\n      %s ],\n    act:[\n      %s ],\n  }," % (id, pal, q(F[id]), q(K[id]), q(A[id])))
out.append("},\n")
open(SRC, 'w', encoding='utf-8', newline='\n').write("\n".join(out))
print(len(order), 'written')
