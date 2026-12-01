"""Build assets/stars.v2.json from HYG v4.1 (CC BY-SA 4.0).
Schema per row: [id, ra_deg, dec_deg, V, B-V|null, name, dist_pc|null, pmra_masyr(*cos dec), pmdec_masyr, rv_kms|null, con (IAU 3-letter)]
Selection: V <= 7.5, Sun excluded, sorted by V. Names: IAU proper name, else Bayer/Flamsteed with collapsed spaces.
"""
import csv, json, re, sys, hashlib
from pathlib import Path
src = Path(sys.argv[1]); out = Path(__file__).resolve().parents[1] / 'assets'
GREEK = {'Alp':'α','Bet':'β','Gam':'γ','Del':'δ','Eps':'ε','Zet':'ζ','Eta':'η','The':'θ','Iot':'ι','Kap':'κ','Lam':'λ','Mu':'μ','Nu':'ν','Xi':'ξ','Omi':'ο','Pi':'π','Rho':'ρ','Sig':'σ','Tau':'τ','Ups':'υ','Phi':'φ','Chi':'χ','Psi':'ψ','Ome':'ω'}
SUP = str.maketrans('0123456789', '⁰¹²³⁴⁵⁶⁷⁸⁹')
def bayer_name(bf):
    # HYG 'bf': optional Flamsteed number, Bayer 3-letter code, optional superscript digit, constellation. e.g. '12Del2Lyr', '30Eta Leo', '61    Cyg', 'Kap1Scl'
    bf = re.sub(r'\s+', ' ', bf or '').strip()
    if not bf: return ''
    m = re.match(r'^(\d+)?\s*([A-Z][a-z]{1,2})?(\d)?\s*([A-Z][A-Za-z]{2})$', bf)
    if not m: return bf
    flam, greek, sup, con = m.groups()
    if greek and greek in GREEK:
        return GREEK[greek] + (sup.translate(SUP) if sup else '') + ' ' + con
    if flam: return flam + ' ' + con
    return bf

rows = []
with src.open(encoding='utf-8') as f:
    for r in csv.DictReader(f):
        if r['id'] == '0' or not r['mag'] or float(r['mag']) > 7.5: continue
        name = r['proper'] or bayer_name(r['bf'])
        dist = float(r['dist']) if r['dist'] else None
        if dist is None or dist >= 100000 or dist <= 0: dist = None
        rv = float(r['rv']) if r['rv'] else None
        if rv == 0.0: rv = None  # HYG stores 0.0 for unknown radial velocity
        rows.append([
            ('HIP ' + r['hip']) if r['hip'] else ('HYG ' + r['id']),
            round(float(r['ra']) * 15, 6), round(float(r['dec']), 6), float(r['mag']),
            float(r['ci']) if r['ci'] else None, name,
            round(dist, 4) if dist is not None else None,
            round(float(r['pmra'] or 0), 2), round(float(r['pmdec'] or 0), 2),
            round(rv, 1) if rv is not None else None,
            r['con'] or '',
        ])
rows.sort(key=lambda x: x[3])
(out / 'stars.v2.json').write_text(json.dumps(rows, ensure_ascii=False, separators=(',', ':')) + '\n', encoding='utf-8')
manifest = {
    'schema': ['id', 'ra_deg', 'dec_deg', 'V', 'B-V', 'name', 'dist_pc', 'pmra_masyr_cosdec', 'pmdec_masyr', 'rv_kms', 'con'],
    'source': 'HYG v4.1 (astronexus, CC BY-SA 4.0), epoch & equinox J2000.0; proper motions are Hipparcos (1997) values as carried by HYG; rv provenance undocumented in HYG',
    'input_sha256': hashlib.sha256(src.read_bytes()).hexdigest(),
    'count': len(rows), 'with_dist': sum(1 for r in rows if r[6] is not None), 'with_rv': sum(1 for r in rows if r[9] is not None),
    'selection': 'V <= 7.5, Sun excluded', 'rounding': 'ra/dec 1e-6 deg, dist 1e-4 pc, pm 0.01 mas/yr, rv 0.1 km/s',
}
(out / 'stars.v2.manifest.json').write_text(json.dumps(manifest, indent=1, ensure_ascii=False), encoding='utf-8')
print(json.dumps(manifest, indent=1))
