"""Turn the scraped disorder pages into clean Markdown files in src/content/disorders/.
Run: python3 scripts/import-disorders.py <content-inventory dir>
Body copy stays verbatim; only WordPress cruft is removed and run-in bold
headings ("**CAUSES**Text") become real headings.
"""
import re, sys, pathlib
src = pathlib.Path(sys.argv[1]) / 'pages' / 'about-us'
out = pathlib.Path('src/content/disorders')
SLUGS = {
    'sickle-cell-disease': 'sickle-cell-disease',
    'thalassemia': 'thalassemia',
    'pyruvate-kinase-deficiency-pkd': 'pyruvate-kinase-deficiency',
    'hemophilia': 'hemophilia',
    'aplastic-anemia': 'aplastic-anemia',
    'fanconi-anemia': 'fanconi-anemia',
}
def title(s):
    s = s.strip().rstrip(':').strip()
    return s[0].upper() + s[1:].lower() if s.isupper() else s
for old, new in SLUGS.items():
    t = (src / f'{old}.md').read_text(encoding='utf-8')
    parts = t.split('---', 2)
    body = parts[2]
    body = re.split(r'\[!\[iblooddisorders\]', body)[0]
    lines = body.strip().splitlines()
    lines = [l for l in lines if not re.match(r'^##\s', l) or lines.index(l) != 0]
    if lines and lines[0].startswith('## '):
        lines = lines[1:]
    body = '\n'.join(lines).strip()
    # run-in bold headings at line start: **CAUSES**Text / **Diagnosis:** Text / **Who is affected?:** Text
    body = re.sub(r'^\*\*([A-Z][A-Za-z\- ?’\']{2,60}?)\s*:?\s*\*\*\s*:?\s*(?=\S)', lambda m: f'## {title(m.group(1))}\n\n', body, flags=re.M)
    body = re.sub(r'^\*\*([A-Z][A-Za-z\- ?’\']{2,60}?):?\*\*\s*$', lambda m: f'## {title(m.group(1))}', body, flags=re.M)
    body = re.sub(r'^\*\*([A-Za-z][^*\n]{2,60}?)\*\*\s*\n', lambda m: f'## {title(m.group(1))}\n\n', body, flags=re.M)
    body = re.sub(r'^# ', '## ', body, flags=re.M)
    body = re.sub(r'^- - ', '- ', body, flags=re.M)
    body = re.sub(r'!\[[^\]]*\]\([^)]*\)\n?', '', body)  # images come back as designed figures
    body = body.replace('http://www.pkdguidelines.org', 'https://www.pkdguidelines.org')
    body = re.sub(r'[ \t]+\n', '\n', body)
    body = re.sub(r'\n{3,}', '\n\n', body)
    (out / f'{new}.md').write_text(body.strip() + '\n', encoding='utf-8')
    print(new, len(body.split()))
