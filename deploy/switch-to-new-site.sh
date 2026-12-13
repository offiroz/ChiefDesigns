#!/usr/bin/env bash
# ═══════════════════════════════════════════════════════════════
#  החלפת האתר החי לאתר החדש, בשרת chief-designs-2026.
#
#  מריצים כ-root בקונסול של השרת:
#    curl -fsSL https://raw.githubusercontent.com/offiroz/ChiefDesigns/main/deploy/switch-to-new-site.sh | bash
#
#  לפני כל שינוי נשמר גיבוי מלא של /etc/nginx ב-/root/nginx-before-switch-<זמן>.
#  אם nginx -t נכשל, הגיבוי חוזר מעצמו והאתר הישן נשאר באוויר.
#  קונפיג שמשרת גם תת-דומיינים אחרים לא נוגעים בו: הסקריפט עוצר.
#  בנוסף: HTTP/2 נכבה בכל האתרים (CVE-2026-123633, CVE-2026-123007).
#
#  ההודעות באנגלית, כי קונסול הדפדפן של DigitalOcean משבש עברית.
# ═══════════════════════════════════════════════════════════════
set -uo pipefail

REF="${REF:-main}"
RAW="https://raw.githubusercontent.com/offiroz/ChiefDesigns/$REF/deploy/nginx"
CONF=/etc/nginx/sites-available/chiefdesigns.co.il.conf
LINK=/etc/nginx/sites-enabled/chiefdesigns.co.il.conf
HEADERS=/etc/nginx/snippets/security-headers.conf
SITE=/var/www/chiefdesigns-next/current
CERT=/etc/letsencrypt/live/chiefdesigns.co.il
STAMP=$(date +%F-%H%M%S)
BACKUP=/root/nginx-before-switch-$STAMP

fail() { echo; echo "STOPPED: $*"; echo "Nothing was changed. Send this output to Claude."; exit 1; }

# ── 1. בדיקות. עוד לא משתנה כלום ──
[ "$(id -u)" = 0 ] || fail "run as root"
[ -f "$SITE/index.html" ] || fail "new site not found at $SITE"
if [ ! -f "$CERT/fullchain.pem" ]; then
  ls /etc/letsencrypt/live 2>/dev/null
  fail "certificate not found at $CERT"
fi

TMP=$(mktemp)
curl -fsSL "$RAW/chiefdesigns.co.il.conf" -o "$TMP" || fail "could not download the nginx config"

# קונפיגים פעילים שמשרתים את הדומיין הראשי
OLD=()
for f in /etc/nginx/sites-enabled/* /etc/nginx/conf.d/*.conf; do
  [ -e "$f" ] || continue
  [ "$(readlink -f "$f")" = "$CONF" ] && continue
  # רק ההנחיה server_name עצמה, לא המשתנה $server_name בתוך return
  names=$(grep -Eho '(^|[{;[:space:]])server_name[[:space:]]+[^;]*' "$f" | sed -E 's/.*server_name[[:space:]]+//' | tr -s ' \t' '\n\n' | sed '/^$/d' | sort -u)
  echo "$names" | grep -Eqx '(www\.)?chiefdesigns\.co\.il' || continue
  other=$(echo "$names" | grep -Evx '(www\.)?chiefdesigns\.co\.il|_|[0-9.]+|\[?[0-9a-fA-F:]+\]?')
  [ -z "$other" ] || fail "$f also serves: $(echo $other)"
  OLD+=("$f")
done
echo "Configs to replace: ${OLD[*]:-none}"

# ── 2. גיבוי ──
cp -a /etc/nginx "$BACKUP" || fail "backup failed"
echo "Backup: $BACKUP"

restore() {
  echo
  echo "nginx -t FAILED. Restoring the previous setup..."
  rm -rf /etc/nginx && cp -a "$BACKUP" /etc/nginx
  nginx -t && systemctl reload nginx
  echo "Restored. The old site is still live. Send the error above to Claude."
  exit 1
}

# ── 3. הקונפיג החדש ──
V=$(nginx -v 2>&1 | grep -oE '[0-9]+\.[0-9]+\.[0-9]+' | head -1)
if [ "$(printf '%s\n' 1.25.1 "$V" | sort -V | head -1)" != "1.25.1" ]; then
  # עד 1.25.1 אין הנחיית http2. בלעדיה HTTP/2 כבוי בכל מקרה.
  sed -i '/^[[:space:]]*http2 off;/d' "$TMP"
fi
install -m 644 "$TMP" "$CONF"
mkdir -p /etc/nginx/snippets /var/www/certbot
if [ ! -f "$HEADERS" ]; then
  curl -fsSL "$RAW/snippets/security-headers.conf" -o "$HEADERS" || restore
fi

DISABLED=/root/nginx-disabled-$STAMP
mkdir -p "$DISABLED"
for f in "${OLD[@]}"; do mv "$f" "$DISABLED/" && echo "Disabled: $f"; done
ln -sfn "$CONF" "$LINK"

# ── 4. HTTP/2 כבוי בכל האתרים ──
for f in /etc/nginx/sites-enabled/* /etc/nginx/conf.d/*.conf /etc/nginx/nginx.conf; do
  [ -f "$f" ] || continue
  sed -i --follow-symlinks -E \
    -e 's/(listen[^;]*)[[:space:]]http2([[:space:];])/\1\2/' \
    -e '/^[[:space:]]*http2[[:space:]]+on;/d' "$f"
done

# ── 5. בדיקה והפעלה ──
nginx -t || restore
systemctl reload nginx
echo "nginx reloaded (version $V)."

# ── 6. בדיקת עשן, ישר מול השרת הזה ──
sleep 1
echo
for p in "" privacy/ terms/ accessibility/ privacy.html; do
  c=$(curl -s -o /dev/null -w '%{http_code}' --resolve chiefdesigns.co.il:443:127.0.0.1 "https://chiefdesigns.co.il/$p")
  echo "$c  /$p"
done
c=$(curl -s -o /dev/null -w '%{http_code}' --resolve www.chiefdesigns.co.il:443:127.0.0.1 https://www.chiefdesigns.co.il/)
echo "$c  www -> chiefdesigns.co.il"
echo
echo "DONE. Expected: 200 200 200 200 301 301"
echo "Back to the old site:  rm -rf /etc/nginx && cp -a $BACKUP /etc/nginx && systemctl reload nginx"
