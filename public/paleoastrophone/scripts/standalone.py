"""Single-file build: dist/Paleo_Astro_Phone_v2_<stamp>.html with CSS, data and bundled JS inlined."""
import re, sys
from datetime import datetime
from pathlib import Path
root = Path(__file__).resolve().parents[1]
html = (root / 'index.html').read_text(encoding='utf-8')
css = (root / 'style.css').read_text(encoding='utf-8')
data = (root / 'assets/data.v2a.js').read_text(encoding='utf-8') + (root / 'assets/data.v2b.js').read_text(encoding='utf-8')
js = (root / 'dist/viewer.js').read_text(encoding='utf-8')
html = html.replace('<link rel="stylesheet" href="style.css">', '<style>\n' + css + '\n</style>')
html = html.replace('<script defer src="assets/data.v2a.js"></script>\n<script defer src="assets/data.v2b.js"></script>\n<script defer src="dist/viewer.js"></script>', '')
html = html.replace('</body>', '<script>\n' + data + '</script>\n<script>\n' + js.replace('</script', '<\\/script') + '\n</script>\n</body>')
stamp = sys.argv[1] if len(sys.argv) > 1 else datetime.now().strftime('%Y-%m-%d_%H%M')
out = root / 'dist' / f'Paleo_Astro_Phone_v2_{stamp}.html'
out.write_text(html, encoding='utf-8')
print(out, out.stat().st_size, 'bytes')
