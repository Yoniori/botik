#!/usr/bin/env python3
"""מכין את dist/ לאחסון ב-Cloudflare: רק קבצים שבגיט, בלי קבצי העבודה.

  python3 -I cloudflare/build.py

wrangler מעלה מהדיסק ולא מגיט. לכן לא מפנים אותו לשורש המאגר, אלא לתיקייה הזאת.
"""
import json, os, re, shutil, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, "dist")
SKIP = {".gitignore", ".nojekyll", "CNAME"}

files = subprocess.run(["git", "-C", ROOT, "ls-files", "-z"], capture_output=True, check=True).stdout.decode().split("\0")
files = sorted(f for f in files if f and f not in SKIP and not f.startswith("cloudflare/"))
dirty = subprocess.run(["git", "-C", ROOT, "status", "--porcelain", "--untracked-files=no"], capture_output=True, check=True, text=True).stdout
if dirty and "--allow-dirty" not in sys.argv:
    sys.exit("יש שינויים שלא נשמרו בגיט:\n" + dirty)

if os.path.isdir(DIST):
    shutil.rmtree(DIST)
for f in files:
    dst = os.path.join(DIST, f)
    os.makedirs(os.path.dirname(dst), exist_ok=True)
    shutil.copyfile(os.path.join(ROOT, f), dst)

# פרטי המוכר בדף התנאים. המאגר ציבורי, ולכן בגיט יש רק סוגריים, והפרטים נכנסים כאן מקובץ מקומי. בלי הפרטים לא מעלים
TERMS, LOCAL = os.path.join(DIST, "terms.html"), os.path.join(os.path.dirname(ROOT), "academy/learner-area/terms-course.py")
KEYS = ["מספר עוסק או זהות", "כתובת למכתבים", "מייל"]
page = open(TERMS, encoding="utf-8").read()
if any(f"[{k}]" in page for k in KEYS):
    line = re.search(r"^SELLER = (\{.*\})$", open(LOCAL, encoding="utf-8").read(), re.M) if os.path.exists(LOCAL) else None
    seller = json.loads(line[1]) if line else {}
    if not all(seller.get(k) for k in KEYS):
        shutil.rmtree(DIST)
        sys.exit("חסרים פרטי המוכר לדף התנאים. לא מעלים.")
    secret = [re.sub(r"\D", "", seller[KEYS[0]]), seller[KEYS[1]]]
    for f in files:
        if any(s.encode() in open(os.path.join(ROOT, f), "rb").read() for s in secret):
            shutil.rmtree(DIST)
            sys.exit(f"פרט אישי נמצא במאגר הציבורי, בקובץ {f}. לא מעלים.")
    for k in KEYS:
        page = page.replace(f"[{k}]", seller[k])
    open(TERMS, "w", encoding="utf-8").write(page)

# כתובות שגיטהאב מגיש היום בלי .html, ותיקיות
rules, pages = [], [f for f in files if f.endswith(".html")]
for f in pages:
    if os.path.basename(f) == "index.html":
        d = os.path.dirname(f)
        if d:
            rules.append(f"/{d} /{d}/ 301")
            rules.append(f"/{d}/ /{f} 200")
            rules.append(f"/{d}/index /{f} 200")
        else:
            rules.append(f"/ /{f} 200")
            rules.append(f"/index /{f} 200")
    else:
        rules.append(f"/{f[:-5]} /{f} 200")
open(os.path.join(DIST, "_redirects"), "w").write("\n".join(rules) + "\n")
shutil.copyfile(os.path.join(ROOT, "cloudflare", "_headers"), os.path.join(DIST, "_headers"))
print(f"{len(files)} קבצים, {len(rules)} כללי כתובות -> dist/")
