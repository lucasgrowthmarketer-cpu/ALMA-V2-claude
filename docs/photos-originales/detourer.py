"""D10 : détourage des photos machines sur fond noir ou gris (docs/projet-claude/09, backlog D10).

Usage : .venv-photos/bin/python docs/photos-originales/detourer.py liste.json
- copie l'original dans docs/photos-originales/avant/<marque>/<fichier>
- détoure (rembg, modèle isnet-general-use), pose la machine sur le fond blanc des cartes du site (#ffffff)
- exporte en WebP, même nom et mêmes dimensions, dans docs/photos-originales/apres/<marque>/<fichier>
- ne touche pas à frontend-next/public : le remplacement se fait après validation de Lucas
- écrit resultats.json (indicateurs de rognage) pour la planche
"""
import json, shutil, sys
from pathlib import Path
from PIL import Image, ImageChops, ImageFilter
from rembg import new_session, remove

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / 'docs/photos-originales'
FOND = (255, 255, 255)
session = new_session('isnet-general-use')

def lum(p):
    r, g, b = p[:3]
    return 0.2126 * r + 0.7152 * g + 0.0722 * b

def couleur_fond(img):
    """Couleur moyenne et écart type (luminance) d'un cadre de 3 % autour de l'image."""
    w, h = img.size
    b = max(2, int(min(w, h) * 0.03))
    px = img.load()
    vals = [px[x, y] for y in range(h) for x in range(w) if x < b or y < b or x >= w - b or y >= h - b]
    moy = tuple(sum(v[i] for v in vals) / len(vals) for i in range(3))
    ls = [lum(v) for v in vals]
    m = sum(ls) / len(ls)
    ecart = (sum((l - m) ** 2 for l in ls) / len(ls)) ** 0.5
    return moy, ecart

def masque_fond_uni(img, bg, seuil=45):
    """Pixels qui s'écartent de la couleur d'un fond uni : récupère les parties sombres
    de la machine que le modèle confond avec un fond noir."""
    fond = Image.new('RGB', img.size, tuple(int(round(c)) for c in bg))
    diff = ImageChops.difference(img, fond).convert('RGB')
    r, g, b = diff.split()
    somme = ImageChops.add(ImageChops.add(r, g), b)
    m = somme.point(lambda v: 255 if v > seuil else 0)
    # nettoyage : supprime les points isolés, referme les petits trous, adoucit le bord
    m = m.filter(ImageFilter.MedianFilter(5)).filter(ImageFilter.MaxFilter(3)).filter(ImageFilter.MinFilter(3))
    return m.filter(ImageFilter.GaussianBlur(0.8))

def traiter(item):
    src = ROOT / item['path']
    rel = Path(item['path']).relative_to('frontend-next/public/images/machines')
    avant, apres = OUT / 'avant' / rel, OUT / 'apres' / rel
    avant.parent.mkdir(parents=True, exist_ok=True); apres.parent.mkdir(parents=True, exist_ok=True)
    shutil.copy2(src, avant)

    img = Image.open(src).convert('RGB')
    bg, ecart_fond = couleur_fond(img)
    cut = remove(img, session=session, post_process_mask=True)  # RGBA
    alpha_rembg = cut.getchannel('A')
    # Fond uni (noir pur ou gris uniforme) : union du masque rembg et de l'écart à la couleur du fond
    hybride = ecart_fond < 12
    alpha = ImageChops.lighter(alpha_rembg, masque_fond_uni(img, bg)) if hybride else alpha_rembg
    fond = Image.new('RGB', img.size, FOND)
    fond.paste(img, mask=alpha)
    fond.save(apres, 'WEBP', quality=90, method=6)

    # Indicateurs de rognage : pixels qui se distinguent du fond d'origine mais effacés par le masque
    small = img.resize((300, int(300 * img.height / img.width)))
    a_small = alpha.resize(small.size)
    px, pa = small.load(), a_small.load()
    distincts = efface = sombres_effaces = 0
    for y in range(small.height):
        for x in range(small.width):
            p = px[x, y]
            d = sum(abs(p[i] - bg[i]) for i in range(3))
            if d > 60:
                distincts += 1
                if pa[x, y] < 128:
                    efface += 1
                    if lum(p) < 90:
                        sombres_effaces += 1
    couverture = sum(1 for v in a_small.get_flattened_data() if v >= 128) / (small.width * small.height)
    taux = efface / distincts if distincts else 0
    return {
        **item,
        'rel': str(rel),
        'taille': f'{img.width} x {img.height}',
        'methode': 'rembg + fond uni' if hybride else 'rembg',
        'efface_rembg_seul': None,
        'couverture': round(couverture * 100, 1),
        'efface': round(taux * 100, 1),
        'sombres_effaces': round(sombres_effaces / distincts * 100, 1) if distincts else 0,
        'alerte': taux > 0.04 or couverture < 0.08,
    }

if __name__ == '__main__':
    items = json.load(open(sys.argv[1]))
    res = []
    for it in items:
        r = traiter(it)
        print(('ALERTE ' if r['alerte'] else 'ok     ') + r['rel'], '| effacé', r['efface'], '% | sombres', r['sombres_effaces'], '% | couverture', r['couverture'], '%', flush=True)
        res.append(r)
    json.dump(res, open(OUT / 'resultats.json', 'w'), ensure_ascii=False, indent=2)
