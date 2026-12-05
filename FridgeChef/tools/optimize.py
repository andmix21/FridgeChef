# tools/optimize.py
# Запуск из корня проекта:  pip install pillow  &&  python tools/optimize.py
import os
from PIL import Image

IDS = ['omelet', 'chicken', 'pancakes', 'risotto', 'draniki', 'shakshuka',
       'syrniki', 'grechka', 'pasta', 'salad', 'soup', 'friedrice']
SRC, OUT = 'photos-original', 'assets/img'

def fit(im, w, h):
    """Обрезает под пропорции w:h и ресайзит. НЕ апскейлит."""
    W, H = im.size
    if W / H > w / h:                       # шире цели — режем бока
        nw = int(H * w / h)
        x  = (W - nw) // 2
        im = im.crop((x, 0, x + nw, H))
    else:                                   # выше цели — режем верх/низ
        nh = int(W * h / w)
        y  = (H - nh) // 2
        im = im.crop((0, y, W, y + nh))
    tw, th = min(w, im.size[0]), min(h, im.size[1])   # ключ: не растягиваем
    if im.size == (tw, th):
        return im
    return im.resize((tw, th), Image.LANCZOS)

def save_jpeg(im, path, limit, min_q=55):
    """Пробует Q85→55; возвращает фактическое качество."""
    for q in range(85, min_q - 1, -4):
        im.save(path, 'JPEG', quality=q, optimize=True, progressive=True)
        if os.path.getsize(path) <= limit:
            return q
    return min_q

def save_webp(im, path, quality=78):
    im.save(path, 'WEBP', quality=quality, method=6)

os.makedirs(OUT + '/thumb', exist_ok=True)

for i in IDS:
    f = next((os.path.join(SRC, i + e) for e in ('.jpg', '.jpeg', '.png', '.webp')
              if os.path.exists(os.path.join(SRC, i + e))), None)
    if not f:
        print('нет фото:', i); continue
    src = Image.open(f).convert('RGB')
    print(f'исходник: {i} → {src.size[0]}×{src.size[1]}')

    big = fit(src, 800, 520)
    q1  = save_jpeg(big, f'{OUT}/{i}.jpg', 70 * 1024)
    save_webp(big, f'{OUT}/{i}.webp', 80)

    th  = fit(src, 320, 208)
    q2  = save_jpeg(th, f'{OUT}/thumb/{i}.jpg', 22 * 1024)   # было 14 КБ
    save_webp(th, f'{OUT}/thumb/{i}.webp', 75)

    print(f'  готово: big=Q{q1} thumb=Q{q2}  '
          f'({os.path.getsize(f"{OUT}/{i}.jpg")//1024} КБ / '
          f'{os.path.getsize(f"{OUT}/thumb/{i}.jpg")//1024} КБ)')