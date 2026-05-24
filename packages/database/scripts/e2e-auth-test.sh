#!/usr/bin/env bash
# End-to-end auth test against localhost:8000
set -euo pipefail

API="${API_BASE:-http://localhost:8000}"
EMAIL="${TEST_EMAIL:-kumarmohitjon123456789@gmail.com}"
PASSWORD="${TEST_PASSWORD:-E2ETestPass123!}"
NAME="${TEST_NAME:-E2E Test User}"
COOKIE_JAR=$(mktemp)
trap 'rm -f "$COOKIE_JAR"' EXIT

log() { echo ""; echo "=== $* ==="; }

curl_json() {
  local method=$1 path=$2 data=${3:-}
  if [[ -n "$data" ]]; then
    curl -sS -c "$COOKIE_JAR" -b "$COOKIE_JAR" -w "\n__HTTP__%{http_code}" \
      -X "$method" "$API$path" -H 'Content-Type: application/json' -d "$data"
  else
    curl -sS -c "$COOKIE_JAR" -b "$COOKIE_JAR" -w "\n__HTTP__%{http_code}" \
      -X "$method" "$API$path"
  fi
}

http_code() { echo "$1" | sed -n 's/.*__HTTP__\([0-9]*\)$/\1/p'; }
body() { echo "$1" | sed 's/__HTTP__[0-9]*$//'; }

log "Health"
r=$(curl_json GET /api/health)
echo "$(body "$r")" | python3 -m json.tool
code=$(http_code "$r")
[[ "$code" == "200" ]] || { echo "FAIL health $code"; exit 1; }

log "Signup"
r=$(curl_json POST /api/authentication/create-with-email-and-password \
  "{\"fullName\":\"$NAME\",\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}")
echo "$(body "$r")"
code=$(http_code "$r")
[[ "$code" == "200" ]] || echo "Signup returned $code (may already exist)"

log "Verify email via DB (dev shortcut)"
cd "$(dirname "$0")/.."
pnpm exec dotenv -- pnpm exec tsx scripts/verify-user-dev.ts "$EMAIL"

log "Login"
r=$(curl_json POST /api/authentication/login-with-email-and-password \
  "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}")
echo "$(body "$r")" | python3 -m json.tool
code=$(http_code "$r")
[[ "$code" == "200" ]] || { echo "FAIL login $code"; exit 1; }

log "Sessions list (authenticated)"
r=$(curl_json GET /api/sessions)
echo "$(body "$r")" | python3 -m json.tool
code=$(http_code "$r")
[[ "$code" == "200" ]] || { echo "FAIL sessions.list $code"; exit 1; }

log "Second login (new session, separate cookie jar)"
COOKIE_JAR2=$(mktemp)
r=$(curl -sS -c "$COOKIE_JAR2" -b "$COOKIE_JAR2" -w "\n__HTTP__%{http_code}" \
  -X POST "$API/api/authentication/login-with-email-and-password" \
  -H 'Content-Type: application/json' \
  -d "{\"email\":\"$EMAIL\",\"password\":\"$PASSWORD\"}")
echo "$(body "$r")"
code=$(http_code "$r")
rm -f "$COOKIE_JAR2"
[[ "$code" == "200" ]] || { echo "FAIL second login $code"; exit 1; }

log "Sessions list after second login"
r=$(curl_json GET /api/sessions)
echo "$(body "$r")" | python3 -m json.tool

log "Refresh tokens"
r=$(curl -sS -c "$COOKIE_JAR" -b "$COOKIE_JAR" -w "\n__HTTP__%{http_code}" \
  -X POST "$API/auth/refresh")
echo "$(body "$r")"
code=$(http_code "$r")
[[ "$code" == "200" ]] || { echo "FAIL refresh $code"; exit 1; }

log "Sessions after refresh (rotation)"
r=$(curl_json GET /api/sessions)
echo "$(body "$r")" | python3 -m json.tool

log "Revoke all except current"
r=$(curl_json POST /api/sessions/revoke-all '{"keepCurrent":true}')
echo "$(body "$r")" | python3 -m json.tool
code=$(http_code "$r")
[[ "$code" == "200" ]] || { echo "FAIL revoke-all $code"; exit 1; }

log "Sessions after revoke-all"
r=$(curl_json GET /api/sessions)
echo "$(body "$r")" | python3 -m json.tool

log "Refresh should still work (current kept)"
r=$(curl -sS -c "$COOKIE_JAR" -b "$COOKIE_JAR" -w "\n__HTTP__%{http_code}" \
  -X POST "$API/auth/refresh")
echo "$(body "$r")"
code=$(http_code "$r")
[[ "$code" == "200" ]] || { echo "FAIL refresh after revoke-all $code"; exit 1; }

echo ""
echo "All E2E checks passed."
