#!/usr/bin/env bash
set -euo pipefail
ROOT="$(cd "$(dirname "$0")" && pwd)"
export PATH="/Applications/XAMPP/xamppfiles/bin:/usr/local/bin:$PATH"

echo "Starting Laravel API on http://127.0.0.1:8000 ..."
(cd "$ROOT/laravel" && php artisan serve --host=127.0.0.1 --port=8000) &
API_PID=$!

echo "Starting AngularJS frontend on http://127.0.0.1:8080 ..."
(cd "$ROOT/angularjs" && php -S 127.0.0.1:8080) &
UI_PID=$!

cleanup() {
  kill "$API_PID" "$UI_PID" 2>/dev/null || true
}
trap cleanup EXIT INT TERM

echo ""
echo "Frontend: http://127.0.0.1:8080"
echo "API:      http://127.0.0.1:8000/api"
echo "Press Ctrl+C to stop."
wait
