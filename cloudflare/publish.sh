#!/bin/bash
# מעלה ל-Cloudflare את מה שכבר נדחף ל-main, ובודק שכל הקבצים עלו. מריצים אחרי git push.
#   bash cloudflare/publish.sh          העלאה ובדיקה
#   bash cloudflare/publish.sh --dry    רק בנייה ובדיקת ההגדרות, בלי העלאה
set -euo pipefail
cd "$(dirname "$0")/.."
W=../dm-bot/worker/node_modules/.bin/wrangler
export WRANGLER_SEND_METRICS=false
if [ "${1:-}" = "--dry" ]; then
  python3 -I cloudflare/build.py --allow-dirty
  "$W" deploy --dry-run --config cloudflare/wrangler.toml
  exit
fi
git fetch -q origin
[ "$(git rev-parse HEAD)" = "$(git rev-parse origin/main)" ] || { echo "העותק הזה לא זהה ל-main שנדחף. לא מעלים."; exit 1; }
python3 -I cloudflare/build.py
"$W" deploy --config cloudflare/wrangler.toml
sleep 10
python3 -I cloudflare/compare.py dist edge   # 0 תקין, 1 קבצים שונים, 2 גיטהאב עדיין עונה
