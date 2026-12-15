#!/usr/bin/env python3
"""Build docs/*.html from docs-src/*.md.  Needs: pip install markdown

The header, footer and <head> come from download.html, so the site's menu is edited in one place.
"""
import html
import json
import re
import sys
from pathlib import Path

import markdown

ROOT = Path(__file__).resolve().parent.parent
SRC, OUT = ROOT / "docs-src", ROOT / "docs"
HOME = "quick-start"  # served as docs/


def slug_of(title):
    """The file name of a page in nav.json: "Wi-Fi" is wi-fi.md."""
    return title.lower().replace(" ", "-")


def url(slug):
    return "./" if slug == HOME else f"{slug}.html"


def up(text):
    """Relative links of a page in the root, as seen from docs/."""
    text = re.sub(r'(href|src)="(?!https?:|#|/)(?:\./)?([^"]*)"', r'\1="../\2"', text)
    return text.replace("../docs/", "./").replace(' aria-current="page"', "")


def devices(status):
    """{devices: supported} or {devices: testing} in a page: a table from data/devices.json."""
    rows = [d for d in json.loads((ROOT / "data/devices.json").read_text())["devices"] if d["status"] == status]
    table = ["| Device | Screen | Chip |", "| --- | --- | --- |"]
    for d in rows:
        note = f" ({d['note']})" if d.get("note") else ""
        table.append(f"| {d['name']}{note} | {d['screen'].replace(' × ', '&nbsp;×&nbsp;')} | {d['chip']} |")
    return "\n".join(table)


def read(slug):
    md = markdown.Markdown(extensions=["meta", "tables", "fenced_code", "admonition", "attr_list", "sane_lists", "toc"],
                           extension_configs={"toc": {"toc_depth": "2"}})
    text = re.sub(r"^\{devices: (\w+)\}$", lambda m: devices(m[1]), (SRC / f"{slug}.md").read_text(), flags=re.M)
    body = md.convert(text)
    title = re.search(r"<h1[^>]*>(.*?)</h1>\s*", body, re.S)
    lead = re.search(r"<p>(.*?)</p>\s*", body[title.end():], re.S)
    body = body[title.end() + lead.end():]

    def link(m):
        target = m[1]
        if not (SRC / f"{target}.md").exists():
            sys.exit(f"{slug}.md links to {target}.md, which does not exist")
        return f'href="{url(target)}{m[2] or ""}"'
    fix = lambda s: re.sub(r'href="([\w-]+)\.md(#[\w-]+)?"', link, s)
    body = re.sub(r"<table>.*?</table>", r'<div class="scroll">\g<0></div>', fix(body), flags=re.S)
    body = body.replace("<img ", '<img width="1440" height="960" loading="lazy" ')
    return {"slug": slug, "title": title[1], "lead": fix(lead[1]), "body": body,
            "toc": [t for t in md.toc_tokens[0]["children"]] if md.toc_tokens and md.toc_tokens[0]["level"] == 1 else md.toc_tokens,
            "steps": "steps" in md.Meta}


def main():
    shell = (ROOT / "download.html").read_text()
    head = up(re.search(r"<!doctype html>.*?</head>", shell, re.S)[0])
    top = up(re.search(r'<a class="skip".*?</header>', shell, re.S)[0]).replace('<a href="./">Docs</a>', '<a href="./" aria-current="page">Docs</a>')
    foot = up(re.search(r'<footer class="foot">.*?</footer>', shell, re.S)[0])
    groups = json.loads((SRC / "nav.json").read_text())
    titles = {slug_of(p): p for g in groups for p in g["pages"] if isinstance(p, str)}
    order = list(titles)
    pages = {s: read(s) for s in order if (SRC / f"{s}.md").exists()}
    unlisted = {p.stem for p in SRC.glob("*.md")} - set(order)
    if unlisted:
        sys.exit(f"not in nav.json: {', '.join(sorted(unlisted))}")
    missing = [s for s in order if s not in pages]
    for s, p in pages.items():
        if p["title"] != titles[s]:
            sys.exit(f"{s}.md is titled {p['title']}, nav.json says {titles[s]}")

    def side(current):
        rows = []
        for g in groups:
            rows.append(f"<h2>{g['title']}</h2>\n<ul>")
            for p in g["pages"]:
                if isinstance(p, dict):
                    rows.append(f'<li><a href="../{p["href"]}">{p["title"]}</a></li>')
                elif slug_of(p) in pages:
                    here = ' aria-current="page"' if slug_of(p) == current else ""
                    rows.append(f'<li><a href="{url(slug_of(p))}"{here}>{p}</a></li>')
                else:  # planned: shown, not linked
                    rows.append(f"<li><span>{p}</span></li>")
            rows.append("</ul>")
        return "\n".join(rows)

    OUT.mkdir(exist_ok=True)
    for old in OUT.glob("*.html"):
        old.unlink()
    built = [s for s in order if s in pages]
    for i, slug in enumerate(built):
        p = pages[slug]
        plain = html.escape(html.unescape(re.sub("<[^>]+>", "", p["lead"])).replace("\n", " "))
        h = re.sub(r"<title>.*?</title>", f"<title>{p['title']}: PaperPlane Docs</title>", head)
        h = re.sub(r'(property="og:title" content=")[^"]*', rf"\g<1>{p['title']}: PaperPlane Docs", h)
        h = re.sub(r'((?:name="description"|property="og:description") content=")[^"]*', lambda m: m[1] + plain, h)
        toc = ""
        if len(p["toc"]) > 2 and not p["steps"]:
            items = "".join(f'<li><a href="#{t["id"]}">{t["name"]}</a></li>' for t in p["toc"])
            toc = f'<nav class="toc" aria-labelledby="toc"><h2 id="toc">On this page</h2><ul>{items}</ul></nav>'
        pager = ""
        for step, name in ((-1, "Previous"), (1, "Next")):
            if 0 <= i + step < len(built):
                q = pages[built[i + step]]
                pager += f'<a class="{name.lower()}" href="{url(q["slug"])}"><small>{name}</small>{q["title"]}</a>'
        (OUT / ("index.html" if slug == HOME else f"{slug}.html")).write_text(f"""{h}
<body>
{top}
<div class="docs">
<nav class="side" aria-label="Docs">
<button type="button" aria-expanded="false" aria-controls="side">Docs: {p["title"]}</button>
<div id="side">
{side(slug)}
</div>
</nav>
<main id="main">
<article class="doc{' numbered' if p['steps'] else ''}">
<h1>{p["title"]}</h1>
<p class="lead">{p["lead"]}</p>
{p["body"]}
</article>
<nav class="pager" aria-label="Previous and next page">{pager}</nav>
</main>
{toc}
</div>
{foot}
</body>
</html>
""")
    print(f"{len(built)} pages" + (f"; not written yet: {', '.join(missing)}" if missing else ""))


main()
