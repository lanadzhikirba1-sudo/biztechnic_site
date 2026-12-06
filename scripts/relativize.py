"""Переписывает абсолютные пути статического экспорта Next.js на относительные,
чтобы сайт открывался из любой папки (без сервера). Внутренние ссылки ведут на .../index.html,
клиентская навигация Next отключается перехватом кликов (обычные переходы по страницам)."""
import os, re, sys
root = sys.argv[1]
INTERCEPT = ('<script>addEventListener("click",function(e){var a=e.target.closest&&e.target.closest("a[href]");'
             'if(!a||a.target||e.ctrlKey||e.metaKey)return;var h=a.getAttribute("href");'
             'if(/^(https?:|mailto:|tel:|#)/.test(h))return;e.preventDefault();e.stopImmediatePropagation();location.href=h},true)</script>')
for dp, _, fs in os.walk(root):
    for f in fs:
        p = os.path.join(dp, f)
        if f.endswith('.html'):
            depth = os.path.relpath(dp, root).count(os.sep) + (0 if os.path.relpath(dp, root) == '.' else 1)
            up = '../' * depth or './'
            s = open(p, encoding='utf-8').read()
            s = s.replace('"/_next/', f'"{up}_next/').replace("'/_next/", f"'{up}_next/")
            def link(m):
                path, frag = m.group(2), m.group(3) or ''
                path = path.strip('/')
                return f'{m.group(1)}="{up}{path + "/" if path else ""}index.html{frag}"'
            s = re.sub(r'(href)="/([^"#?]*?)(#[^"]*)?"', link, s)
            s = re.sub(r'src="/(?!/)', f'src="{up}', s)
            s = s.replace('<head>', '<head>' + INTERCEPT, 1)
            open(p, 'w', encoding='utf-8').write(s)
        elif f.endswith('.css'):
            s = open(p, encoding='utf-8').read()
            open(p, 'w', encoding='utf-8').write(s.replace('/_next/static/media/', '../media/'))
