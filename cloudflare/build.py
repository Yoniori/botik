#!/usr/bin/env python3
"""מכין את dist/ לאחסון ב-Cloudflare: רק קבצים שבגיט, בלי קבצי העבודה.

  python3 -I cloudflare/build.py

wrangler מעלה מהדיסק ולא מגיט. לכן לא מפנים אותו לשורש המאגר, אלא לתיקייה הזאת.
"""
import os, shutil, subprocess, sys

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
