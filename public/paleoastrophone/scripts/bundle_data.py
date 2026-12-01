"""assets/data.v2a.js + data.v2b.js = window.SKY_DATA (stars, texture data URI, manifest), split in two files
so that no file exceeds 2 MB (repository rule). If assets/stars.v2.json is absent (published repository), the
star list is read back from the two existing files, so the bundle can still be rebuilt."""
import base64, json, re
from pathlib import Path
assets = Path(__file__).resolve().parents[1] / 'assets'
src = assets / 'stars.v2.json'
if src.exists():
    stars = json.loads(src.read_text(encoding='utf-8'))
else:
    a = (assets / 'data.v2a.js').read_text(encoding='utf-8'); b = (assets / 'data.v2b.js').read_text(encoding='utf-8')
    stars = json.loads(re.search(r'=(\[.*\]);\s*$', a, re.S).group(1)) + json.loads(re.search(r'SKY_STARS_B=(\[.*?\]);', b, re.S).group(1))
half = len(stars) // 2
dump = lambda x: json.dumps(x, ensure_ascii=False, separators=(',', ':'))
texture = 'data:image/webp;base64,' + base64.b64encode((assets / 'milky-way.webp').read_bytes()).decode()
manifest = json.loads((assets / 'stars.v2.manifest.json').read_text(encoding='utf-8'))
(assets / 'data.v2a.js').write_text('window.SKY_STARS_A=' + dump(stars[:half]) + ';\n', encoding='utf-8')
(assets / 'data.v2b.js').write_text('window.SKY_STARS_B=' + dump(stars[half:]) + ';\nwindow.SKY_DATA={stars:window.SKY_STARS_A.concat(window.SKY_STARS_B),texture:' + dump(texture) + ',manifest:' + dump(manifest) + '};\n', encoding='utf-8')
old = assets / 'data.v2.js'
if old.exists(): old.unlink()
for f in ('data.v2a.js', 'data.v2b.js'): print(f, (assets / f).stat().st_size, 'bytes')
