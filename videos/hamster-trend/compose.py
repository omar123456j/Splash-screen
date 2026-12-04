# Composes the final 1080x1920 video: brand background + phone card (original footage)
# + camera moves + tile highlight rings + captions + outro. Audio = original trend sound.
import sys, subprocess, math, numpy as np
from PIL import Image, ImageDraw, ImageFilter
SRC_FRAMES = sys.argv[1]          # dir with 0001.png ... (1080x1916)
SRC_VIDEO = sys.argv[2]           # original mp4 (for audio)
OUT = sys.argv[3]
FPS, N = 25, 376
NAVY = (27, 27, 58); WHITE = (255, 255, 255)
L = lambda n: Image.open(f'layers/{n}.png').convert('RGBA')
BG = Image.open('layers/bg.png').convert('RGB')
HEADER = L('header'); PILLS = {k: L(k) for k in ['pill1','pill2','pill3','pill4','pill5','pill6']}
LOGO = L('logo'); LOGO = LOGO.resize((430, round(LOGO.height * 430 / LOGO.width)), Image.LANCZOS)
OTEXT, OFOLLOW, OLABEL, N12, N13 = L('otext'), L('ofollow'), L('olabel'), L('n12'), L('n13')

# source geometry (1080x1916)
SW, SH = 1080, 1916
T = {'f12': (226, 176, 362, 284), 'coins': (2, 696, 358, 1170), 'head': (362, 696, 718, 1170),
     'manu': (722, 696, 1078, 1170), 'deja': (2, 1176, 358, 1650), 'vid': (362, 1176, 718, 1650),
     'float': (722, 1176, 1078, 1650)}
SEG = [(0.00, 2.04, 'f12', 'pill1', 1.30), (2.04, 4.04, 'coins', 'pill2', 1.14),
       (4.04, 6.04, 'head', 'pill3', 1.14), (6.04, 8.04, 'manu', 'pill4', 1.14),
       (8.04, 10.54, 'float', 'pill5', 1.14), (10.54, 12.54, 'all', 'pill6', 1.0)]
OUTRO = 12.54
BEATS = [1.28, 2.04, 3.28, 4.04, 5.28, 6.04, 7.28, 8.04, 9.28, 10.54, 11.28, 12.04]

# card placement on canvas
CW = 720; CH = round(SH * CW / SW); CX = (1080 - CW) // 2; CY = 440; R = 46

def ease_io(p): p = min(max(p, 0), 1); return 4*p*p*p if p < .5 else 1 - (-2*p + 2)**3 / 2
def ease_out(p): p = min(max(p, 0), 1); return 1 - (1 - p)**3
def back(p, s=1.9):
    p = min(max(p, 0), 1); return 1 + (s + 1) * (p - 1)**3 + s * (p - 1)**2

def cam_target(seg):
    _, _, tgt, _, z = seg
    if tgt == 'all': return (540, 958, 1.0)
    x0, y0, x1, y1 = T[tgt]; return ((x0 + x1) / 2, (y0 + y1) / 2, z)

def camera(t):
    for i, s in enumerate(SEG):
        if s[0] <= t < s[1] or i == len(SEG) - 1:
            cur = cam_target(s); prev = cam_target(SEG[i - 1]) if i else (540, 958, 1.0)
            if i == 0: prev = (540, 958, 1.0)
            k = ease_io((t - s[0]) / 0.5)
            return tuple(a + (b - a) * k for a, b in zip(prev, cur)), i
    return (540, 958, 1.0), len(SEG) - 1

def window(fx, fy, z):
    w, h = SW / z, SH / z
    cx = 540 + (fx - 540) * .9; cy = 958 + (fy - 958) * .9
    cx = min(max(cx, w / 2), SW - w / 2); cy = min(max(cy, h / 2), SH - h / 2)
    return cx - w / 2, cy - h / 2, w, h

RMASK = Image.new('L', (CW, CH), 0); ImageDraw.Draw(RMASK).rounded_rectangle((0, 0, CW - 1, CH - 1), R, fill=255)

def rounded(draw, box, r, outline, width):
    draw.rounded_rectangle(box, r, outline=outline, width=width)

def paste_c(canvas, im, cx, y, scale=1.0, alpha=1.0):
    if scale <= 0.01 or alpha <= 0: return
    if abs(scale - 1) > 1e-3:
        im = im.resize((max(1, round(im.width * scale)), max(1, round(im.height * scale))), Image.LANCZOS)
    if alpha < 1:
        a = im.split()[3].point(lambda v: int(v * alpha)); im = im.copy(); im.putalpha(a)
    canvas.alpha_composite(im, (round(cx - im.width / 2), round(y - im.height / 2)))

def frame(i):
    t = i / FPS
    can = BG.copy().convert('RGBA')
    # ---- card ----
    (fx, fy, z), si = camera(t)
    wx, wy, ww, wh = window(fx, fy, z)
    src = Image.open(f'{SRC_FRAMES}/{i + 1:04d}.png').convert('RGB')
    crop = src.resize((CW, CH), Image.LANCZOS, box=(wx, wy, wx + ww, wy + wh))
    card = Image.new('RGBA', (CW + 60, CH + 60), (0, 0, 0, 0)); d = ImageDraw.Draw(card)
    d.rounded_rectangle((26, 26, CW + 26 + 18, CH + 26 + 18), R + 10, fill=NAVY + (255,))       # offset shadow
    d.rounded_rectangle((0 + 10, 0 + 10, CW + 30 + 10 - 10, CH + 30 + 10 - 10), R + 10, fill=WHITE + (255,))  # border
    card.paste(crop, (20, 20), RMASK)
    # rings (in card space)
    ov = Image.new('RGBA', card.size, (0, 0, 0, 0)); od = ImageDraw.Draw(ov)
    s = SEG[si]; tgts = list(T.keys())[1:] if s[2] == 'all' else [s[2]]
    for j, tg in enumerate(tgts):
        p = (t - s[0] - (0.25 + j * 0.07 if s[2] == 'all' else 0.18)) / 0.28
        if p <= 0: continue
        sc = 1 + 0.35 * (1 - ease_out(p)); a = min(1, p * 1.6)
        x0, y0, x1, y1 = T[tg]
        X0 = (x0 - wx) * CW / ww + 20; X1 = (x1 - wx) * CW / ww + 20
        Y0 = (y0 - wy) * CH / wh + 20; Y1 = (y1 - wy) * CH / wh + 20
        mx, my, hw, hh = (X0 + X1) / 2, (Y0 + Y1) / 2, (X1 - X0) / 2 * sc + 6, (Y1 - Y0) / 2 * sc + 6
        pulse = 0 if p < 1 else 2 * math.sin((t - s[0]) * 2 * math.pi / 0.74)
        box = (mx - hw, my - hh, mx + hw, my + hh)
        od.rounded_rectangle(box, 26, outline=NAVY + (int(255 * a),), width=int(16 + pulse))
        od.rounded_rectangle((box[0] + 5, box[1] + 5, box[2] - 5, box[3] - 5), 22, outline=WHITE + (int(255 * a),), width=int(8 + pulse / 2))
    m = Image.new('L', card.size, 0); m.paste(RMASK, (20, 20))
    ov.putalpha(Image.fromarray(np.minimum(np.asarray(ov.split()[3]), np.asarray(m))))
    card.alpha_composite(ov)
    # beat bump
    bump = max([0] + [1 - (t - b) / 0.18 for b in BEATS if 0 <= t - b < 0.18]) * 0.012
    if bump: card = card.resize((round(card.width * (1 + bump)), round(card.height * (1 + bump))), Image.BILINEAR)
    can.alpha_composite(card, (round(CX - 20 - (card.width - CW - 60) / 2), round(CY - 20 - (card.height - CH - 60) / 2)))
    # ---- header & pill ----
    paste_c(can, HEADER, 540, 175, back(t / 0.38), min(1, t / 0.12))
    pp = (t - s[0]) / 0.32
    paste_c(can, PILLS[s[3]], 540, 360, back(pp) if pp < 1 else 1, min(1, pp * 3))
    # ---- outro ----
    if t >= OUTRO:
        u = t - OUTRO
        oy = round(1920 * (1 - ease_out(u / 0.42)))
        panel = BG.copy().convert('RGBA')
        paste_c(panel, LOGO, 540, 400, back((u - 0.25) / 0.4), min(1, (u - 0.25) * 4))
        paste_c(panel, OTEXT, 540, 845, back((u - 0.45) / 0.35), min(1, (u - 0.45) * 4))
        # counter 12 -> 13 roll at 13.28
        cu = t - 13.28; cy0 = 1110; mask_box = (300, cy0 - 140, 780, cy0 + 140)
        cnt = Image.new('RGBA', panel.size, (0, 0, 0, 0))
        if u > 0.55:
            k = ease_io(cu / 0.22) if cu > 0 else 0
            paste_c(cnt, N12, 540, cy0 - 280 * k, back((u - 0.55) / 0.3) if cu <= 0 else 1)
            if cu > 0: paste_c(cnt, N13, 540, cy0 + 280 * (1 - k), 1 + 0.12 * max(0, 1 - (cu - 0.22) / 0.25) if cu > .22 else 1)
        cm = Image.new('L', panel.size, 0); ImageDraw.Draw(cm).rectangle(mask_box, fill=255)
        cnt.putalpha(Image.fromarray(np.minimum(np.asarray(cnt.split()[3]), np.asarray(cm))))
        panel.alpha_composite(cnt)
        paste_c(panel, OLABEL, 540, 1285, 1, min(1, max(0, (u - 0.6) * 4)))
        fp = (u - 1.0) / 0.35
        pulse = 1 + (0.03 * math.sin((u - 1.35) * 2 * math.pi / 0.74) if fp > 1 else 0)
        paste_c(panel, OFOLLOW, 540, 1450, (back(fp) if fp < 1 else 1) * pulse, min(1, max(0, fp * 3)))
        if oy > 0:
            ImageDraw.Draw(can).rectangle((0, oy - 22, 1080, oy), fill=NAVY + (255,))
        can.alpha_composite(panel, (0, oy))
    return can.convert('RGB')

if __name__ == '__main__':
    if len(sys.argv) > 4:   # preview specific frames
        for n in sys.argv[4:]: frame(int(n)).save(f'{OUT}_{n}.png')
        sys.exit()
    ff = subprocess.Popen(['ffmpeg', '-v', 'error', '-y', '-f', 'rawvideo', '-pix_fmt', 'rgb24', '-s', '1080x1920',
        '-r', str(FPS), '-i', '-', '-i', SRC_VIDEO, '-map', '0:v', '-map', '1:a', '-c:v', 'libx264',
        '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-b:a', '192k',
        '-movflags', '+faststart', '-shortest', OUT], stdin=subprocess.PIPE)
    for i in range(N):
        ff.stdin.write(frame(i).tobytes())
    ff.stdin.close(); ff.wait(); print('done', OUT)
