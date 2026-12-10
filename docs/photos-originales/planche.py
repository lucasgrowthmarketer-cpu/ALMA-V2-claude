"""Génère planche.html (validation D10 photo par photo) à partir de resultats.json et verifier.json.
Usage : python3 docs/photos-originales/planche.py
"""
import html
import json
from pathlib import Path

DIR = Path(__file__).resolve().parent
res = json.load(open(DIR / 'resultats.json'))
verif = json.load(open(DIR / 'verifier.json'))

# Constats faits à l'œil sur les alertes (planche de contrôle du 10/12/2026)
NOTES = {
    'phenix/md-jet.webp': ('refus', "La table noire brillante est en grande partie effacée. À ne pas remplacer : demander une photo au constructeur."),
    'phenix/projet-5x.webp': ('refus', "Une partie de la table et du bâti noirs est effacée. À ne pas remplacer : demander une photo au constructeur."),
    'phenix/dual-cut.webp': ('alerte', "Fond noir non uni (dégradé) : quelques bords sombres de la table peuvent être rognés. À regarder de près."),
    'axile/g.webp': ('alerte', "Fond noir avec halo : la partie basse sombre (convoyeur à copeaux) est en partie rognée. À regarder de près."),
    'axile/v.webp': ('alerte', "Fond noir avec halo : vérifier le socle sombre à droite."),
    'lasit/rototag.webp': ('ok', "Fausse alerte : le fond vert d'origine est bien retiré, la machine est complète."),
}

LOGOS = [
    ('everising', 'everising.webp', 'everising-officiel.png', 'https://www.everising.com/images/logo/logo.png',
     "Version officielle sur fond transparent, lisible sur fond blanc (l'actuelle est vert foncé sur noir)."),
    ('lasit', 'lasit.webp', 'lasit-officiel.png', 'https://www.lasitlaser.com/wp-content/uploads/2026/03/LASIT_Logo_Colori-scaled-1.png',
     "Grand format transparent (2560 px) : l'actuel est minuscule dans un carré blanc."),
    ('robojob', 'robojob-new.svg', 'robojob-officiel.svg', 'https://robojob.eu/static/img/logo.07d563c1715c.svg',
     "Logotype complet en SVG : l'actuel est un carré noir avec un « R » seul."),
]

SANS = """<ul>
<li><b>Logitower</b> : logo quasi invisible sur fond blanc. Sur logitower.eu, le logo est livré en deux morceaux (« Logi » vertical orange et « Tower » gris), sans version d'un seul tenant exploitable. À demander au constructeur.</li>
<li><b>Axile</b> : gris foncé sur noir. Le site axile.com ne livre pas son logo dans le HTML (chargé par script). À récupérer à la main ou à demander.</li>
<li><b>Tyro</b> : le logo actuel se lit « ROTY », à vérifier. Le domaine tyro.fr n'est pas celui du constructeur ; site officiel à identifier.</li>
<li><b>Unitech</b> : carré noir avec une petite marque. Site du constructeur non identifié.</li>
<li><b>ONA</b> : seule une version blanche existe sur onaedm.com (invisible sur fond blanc). L'actuel, minuscule dans une grande marge, peut être recadré.</li>
<li><b>IMET</b> : imet.it affiche le logo d'un thème WordPress (« SANAT »), pas celui d'IMET. L'actuel, petit dans une grande marge, peut être recadré.</li>
<li><b>Akira Seiki</b> et <b>XYZ</b> : le logo officiel du constructeur est identique à celui du site (rectangle gris pour Akira, bloc noir pour XYZ). Rien de mieux disponible.</li>
<li><b>Hartford</b> : seule une version blanche existe sur le site officiel ; l'actuel (blanc sur noir) est cohérent avec la marque.</li>
</ul>"""

e = lambda s: html.escape(str(s))
BADGES = {
    'ok': '<span class="b ok">OK</span>',
    'alerte': '<span class="b warn">Rognage possible</span>',
    'refus': '<span class="b ko">Déconseillé</span>',
}


def choix(name, a, b):
    return (f'<div class="choix"><label><input type="radio" name="{e(name)}" value="{a[0]}"> {a[1]}</label> '
            f'<label><input type="radio" name="{e(name)}" value="{b[0]}"> {b[1]}</label></div>')


rows = []
for r in res:
    rel = r['rel']
    st, note = NOTES.get(rel, ('alerte' if r['alerte'] else 'ok', ''))
    note_html = f' · <em>{e(note)}</em>' if note else ''
    rows.append(f'''<article class="row {st}">
  <header><strong>{e(rel)}</strong> {BADGES[st]}<span class="meta">fiche {e(r['fiche'])} · fond {e(r['categorie'])} · {e(r['taille'])} px · {e(r['methode'])}</span></header>
  <div class="pair">
    <figure><div class="card"><img src="avant/{e(rel)}" alt="avant"></div><figcaption>Avant (site actuel)</figcaption></figure>
    <figure><div class="card"><img src="apres/{e(rel)}" alt="après"></div><figcaption>Après (détouré, fond blanc des cartes)</figcaption></figure>
  </div>
  <p class="ind">Pixels distincts du fond effacés : <b>{r['efface']} %</b> (dont sombres {r['sombres_effaces']} %) · surface de la machine : {r['couverture']} %{note_html}</p>
  <p class="path">Original : <code>frontend-next/public/images/machines/{e(rel)}</code></p>
  {choix(rel, ('valide', 'Valider'), ('refuse', 'Refuser'))}
</article>''')

vrows = []
for v in verif:
    p = v['path']
    rel = p.replace('frontend-next/public/images/machines/', '')
    vrows.append(f'''<article class="row">
  <header><strong>{e(rel)}</strong> <span class="b">Non traitée</span><span class="meta">fiche {e(v['fiche'])}</span></header>
  <div class="pair one"><figure><div class="card"><img src="../../{e(p)}" alt="original"></div><figcaption>Photo actuelle</figcaption></figure></div>
  <p class="path"><code>{e(p)}</code></p>
  {choix(rel, ('a-detourer', 'À détourer'), ('laisser', 'Laisser telle quelle'))}
</article>''')

lrows = []
for slug, cur, prop, src, note in LOGOS:
    lrows.append(f'''<article class="row">
  <header><strong>Logo {slug}</strong></header>
  <div class="pair">
    <figure><div class="card logo"><img src="../../frontend-next/public/images/logos/{cur}" alt="actuel"></div><figcaption>Actuel : <code>{cur}</code></figcaption></figure>
    <figure><div class="card logo"><img src="logos-proposes/{prop}" alt="proposé"></div><figcaption>Proposé : <code>logos-proposes/{prop}</code></figcaption></figure>
  </div>
  <p class="ind"><em>{e(note)}</em> Source : <a href="{src}">{e(src)}</a></p>
  {choix('logo-' + slug, ('valide', 'Valider'), ('refuse', 'Refuser'))}
</article>''')

CSS = """
:root{--o:#ef6110;--n:#1a1c1b}
body{margin:0;background:#fff;color:#444;font:15px/1.5 Inter,Helvetica,Arial,sans-serif}
main{max-width:1100px;margin:0 auto;padding:24px 16px 160px}
h1{color:var(--n);font-size:30px;margin:0 0 8px}
h2{color:var(--n);margin:48px 0 8px;border-bottom:1px solid #e5e7eb;padding-bottom:8px}
h3{color:var(--n);margin:28px 0 8px}
.row{border:1px solid #e5e7eb;border-left:3px solid #e5e7eb;padding:16px;margin:16px 0;border-radius:8px}
.row.alerte{border-left-color:#f59e0b}.row.refus{border-left-color:#dc2626}.row.ok{border-left-color:#16a34a}
.row header{display:flex;flex-wrap:wrap;gap:8px;align-items:center}.meta{color:#888;font-size:13px}
.b{font-size:12px;padding:2px 8px;border-radius:999px;background:#e5e7eb}
.b.ok{background:#dcfce7;color:#166534}.b.warn{background:#fef3c7;color:#92400e}.b.ko{background:#fee2e2;color:#991b1b}
.pair{display:grid;grid-template-columns:1fr 1fr;gap:16px;margin:12px 0}.pair.one{grid-template-columns:1fr}
@media (max-width:640px){.pair{grid-template-columns:1fr}}
figure{margin:0}figcaption{font-size:13px;color:#888;margin-top:4px;word-break:break-word}
.card{height:260px;background:linear-gradient(135deg,#f3f4f6,#e5e7eb);border-radius:8px;overflow:hidden;display:flex}
.card img{width:100%;height:100%;object-fit:contain;background:#fff;padding:8px;box-sizing:border-box}
.card.logo{height:120px}.card.logo img{padding:16px}
.ind,.path{font-size:13px;margin:4px 0;word-break:break-word}code{font-size:12px}
.choix label{margin-right:16px;cursor:pointer}
#bilan{position:fixed;left:0;right:0;bottom:0;background:#fff;border-top:2px solid var(--o);padding:10px 16px}
#bilan textarea{width:100%;height:70px;font-size:12px;box-sizing:border-box}
button{background:var(--o);color:#fff;border:0;border-radius:999px;padding:8px 18px;font-weight:600;cursor:pointer}
"""

JS = """
const KEY = 'alma-d10-choix';
function save() {
  const c = {};
  document.querySelectorAll('input[type=radio]:checked').forEach(i => c[i.name] = i.value);
  try { localStorage.setItem(KEY, JSON.stringify(c)); } catch (e) {}
}
try {
  const c = JSON.parse(localStorage.getItem(KEY) || '{}');
  Object.entries(c).forEach(([n, v]) => {
    const i = document.querySelector('input[name="' + CSS.escape(n) + '"][value="' + v + '"]');
    if (i) i.checked = true;
  });
} catch (e) {}
document.addEventListener('change', save);
function bilan() {
  const g = {};
  document.querySelectorAll('input[type=radio]:checked').forEach(i => (g[i.value] = g[i.value] || []).push(i.name));
  const total = document.querySelectorAll('article.row').length;
  const n = document.querySelectorAll('input[type=radio]:checked').length;
  document.getElementById('compte').textContent = n + ' / ' + total + ' décidées';
  document.getElementById('out').value = Object.entries(g).map(([k, v]) => k.toUpperCase() + ' (' + v.length + ') :\\n' + v.join('\\n')).join('\\n\\n');
}
"""

nb = {k: sum(1 for r in res if r['categorie'] == k) for k in ('noir', 'gris')}
page = f"""<!doctype html>
<html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Planche D10 photos</title><style>{CSS}</style></head><body><main>
<h1>D10 · Photos de machines et logos</h1>
<p>Rien n'est remplacé sur le site. Les cartes reproduisent l'affichage des cartes machines du site (photo en <code>object-contain</code> sur fond blanc). Pour chaque ligne, choisissez une option, puis cliquez sur « Générer le bilan » en bas de page et renvoyez le texte. Les choix sont gardés dans ce navigateur.</p>
<p><b>Méthode</b> : détourage rembg (modèle isnet-general-use). Sur les fonds unis (noir pur, gris uniforme), le masque est complété par l'écart à la couleur du fond, pour garder les parties sombres de la machine. Export WebP, même nom, mêmes dimensions, dans <code>apres/</code>. Originaux dans <code>avant/</code>.</p>
<p><b>Indicateur de rognage</b> : part des pixels qui se distinguent du fond d'origine (donc probablement la machine) et que le détourage a effacés. Au-dessus de 4 %, la ligne est signalée, puis contrôlée à l'œil.</p>
<h2>1. Photos traitées ({len(res)} : {nb['noir']} sur fond noir, {nb['gris']} sur fond gris uniforme)</h2>
{''.join(rows)}
<h2>2. Photos à vérifier à l'œil ({len(vrows)}, non traitées)</h2>
<p>Bord non uniforme : fond dégradé, décor, ou machine coupée au bord de l'image. Indiquez celles à détourer.</p>
{''.join(vrows)}
<h2>3. Logos</h2>
<h3>Logos officiels trouvés sur les sites des constructeurs ({len(lrows)})</h3>
{''.join(lrows)}
<h3>Logos sans meilleure version trouvée</h3>
{SANS}
</main>
<div id="bilan"><button type="button" onclick="bilan()">Générer le bilan</button> <span id="compte"></span>
<textarea id="out" readonly placeholder="Le bilan s'affiche ici, à copier."></textarea></div>
<script>{JS}</script>
</body></html>"""

(DIR / 'planche.html').write_text(page)
print(len(page), 'octets |', len(rows), 'traitées |', len(vrows), 'à vérifier |', len(lrows), 'logos')
