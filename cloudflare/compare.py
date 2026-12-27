#!/usr/bin/env python3
"""משווה כל כתובת באתר בין שני שרתים: קוד תשובה, הפניה, סוג קובץ ותוכן (sha256).

  python3 -I cloudflare/compare.py https://botikagent.com http://127.0.0.1:8931
  python3 -I cloudflare/compare.py github edge     האתר בגיטהאב מול Cloudflare, בלי קשר ל-DNS
  python3 -I cloudflare/compare.py dist edge       הקבצים שנבנו מול Cloudflare (רק קוד תשובה ותוכן)

github ו-edge פונים ישירות לשרת עם השם botikagent.com. כך בודקים את Cloudflare לפני שמעבירים אליו את הגולשים.
"""
import hashlib, http.client, os, re, socket, ssl, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
from urllib.parse import urlsplit

A, B = (u.rstrip("/") for u in sys.argv[1:3])
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
files = [f for f in subprocess.run(["git", "-C", ROOT, "ls-files"], capture_output=True, text=True, check=True).stdout.split("\n")
         if f and not f.startswith("cloudflare/") and f not in (".gitignore", ".nojekyll", "CNAME")]
paths = {"/" + f for f in files}
paths |= {re.sub(r"^https://[^/]+", "", u) for u in re.findall(r"<loc>(.*?)</loc>", open(os.path.join(ROOT, "sitemap.xml")).read())}
paths |= {"/" + f[:-5] for f in files if f.endswith(".html")}
for d in ("", "/guides", "/articles", "/skills", "/img", "/fonts", "/skills/botik-autocad"):
    paths |= {d + "/", d or "/"}
paths |= {"/nope", "/nope.html", "/guides/nope.html", "/guides/nope", "/GUIDES/autocad.html", "/guides/autocad.html/", "/guides/autocad/",
          "//guides/autocad.html", "/guides/autocad.html?utm=x", "/guides/autocad?utm=x", "/guides?utm=x", "/?fbclid=x", "/index", "/CNAME",
          "/_redirects", "/_headers", "/cloudflare/wrangler.toml", "/.gitignore", "/_src/build.py", "/plan.md"}


HOST = "botikagent.com"
DIRECT = {"github": "185.199.108.153", "edge": "104.16.0.1"}


class Direct(http.client.HTTPSConnection):
    def __init__(self, ip):
        super().__init__(HOST, timeout=30)
        self.ip = ip

    def connect(self):
        self.sock = ssl.create_default_context().wrap_socket(socket.create_connection((self.ip, 443), 30), server_hostname=HOST)


def get(base, path):
    if base in DIRECT:
        c, base = Direct(DIRECT[base]), "https://" + HOST
    else:
        u = urlsplit(base)
        c = (http.client.HTTPSConnection if u.scheme == "https" else http.client.HTTPConnection)(u.netloc, timeout=30)
    c.request("GET", path, headers=UA)
    r = c.getresponse(); body = r.read(); c.close()
    loc = (r.getheader("location") or "").replace(base, "")
    return (r.status, loc, (r.getheader("content-type") or "").lower().replace(" ", ""),
            hashlib.sha256(body).hexdigest()[:12] if r.status in (200, 404) else "", r.getheader("cache-control") or "",
            bool(r.getheader("x-github-request-id")))


# דפדפן רגיל: Cloudflare מוסיף את סקריפט המדידה רק לבקשות שנראות כמו דפדפן
UA = {"User-Agent": "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/143.0.0.0 Safari/537.36",
      "Accept": "text/html,application/xhtml+xml,*/*;q=0.8", "Accept-Language": "he", "Accept-Encoding": "identity"}

if A == "dist":
    bad = []
    with ThreadPoolExecutor(8) as ex:
        for f, r in zip(files, ex.map(lambda f: get(B, "/" + f), files)):
            if (r[0], r[3]) != (200, hashlib.sha256(open(os.path.join(ROOT, "dist", f), "rb").read()).hexdigest()[:12]):
                bad.append(f"/{f}  {r[0]}")
    print(f"{len(files)} קבצים, זהים: {len(files) - len(bad)}")
    print("\n".join(bad))
    # לפני שהעננה דלוקה Cloudflare עלול רק להעביר את הדפים מגיטהאב. אז התוכן זהה, אבל ההעלאה לא נבדקה.
    # בכתובת רגילה המחשב עלול עוד לזכור את הכתובת הישנה, עד שעה אחרי שינוי ב-DNS.
    via_github = get(B, "/index.html")[5]
    print("מי עונה:", "השרת עצמו, לא גיטהאב" if not via_github else
          "גיטהאב, דרך Cloudflare. ההעלאה עוד לא מוגשת!" if B in DIRECT else
          "גיטהאב, ישירות. המחשב הזה עוד זוכר את הכתובת הישנה, או שהעננות כבויות")
    sys.exit(1 if bad else 2 if via_github else 0)

with ThreadPoolExecutor(8) as ex:
    a = dict(zip(sorted(paths), ex.map(lambda p: get(A, p), sorted(paths))))
    b = dict(zip(sorted(paths), ex.map(lambda p: get(B, p), sorted(paths))))
same = [p for p in a if a[p][:4] == b[p][:4]]
print(f"{len(a)} כתובות, זהות: {len(same)}, שונות: {len(a) - len(same)}")
for p in sorted(a):
    if p not in same:
        print(f"\n{p}\n  A {a[p][:4]}\n  B {b[p][:4]}")
print("\ncache-control A:", sorted({v[4] for v in a.values()}), "\ncache-control B:", sorted({v[4] for v in b.values()}))
