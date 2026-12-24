#!/usr/bin/env bash
# CHEMWORKS on Linux and macOS.
#   ./start.sh         install what is missing, build, and open the game in the browser
#   ./start.sh work    the same, and start Claude Code in this folder
#   ./start.sh test    build and run the browser tests (needs Chrome or Chromium)
#   ./start.sh menu    add CHEMWORKS to the applications menu, to start it with one click
set -euo pipefail
cd -- "$(dirname -- "${BASH_SOURCE[0]}")"
MODE="${1:-play}"
PORT=4173 # saves belong to this address, so the port never changes

stop() { echo "$1" >&2; if [ -t 0 ]; then read -rp 'Press Enter to close. ' _; fi; exit 1; }

if [ "$MODE" = menu ]; then
  [ "$(uname -s)" = Linux ] || stop 'The menu entry is only for Linux.'
  dir="${XDG_DATA_HOME:-$HOME/.local/share}/applications"
  mkdir -p "$dir"
  cat > "$dir/chemworks.desktop" <<ENTRY
[Desktop Entry]
Type=Application
Name=CHEMWORKS
Comment=Contract chemistry lab
Exec="$PWD/start.sh"
Icon=$PWD/desktop/icon.png
Terminal=true
Categories=Game;
ENTRY
  echo 'CHEMWORKS is in your applications menu now.'
  exit 0
fi

command -v node >/dev/null || stop 'Node.js is missing. Install the newest LTS version from https://nodejs.org and run this again.'
node -e 'const [a, b] = process.versions.node.split(".").map(Number); process.exit(a > 22 || (a === 22 && b >= 12) || (a === 20 && b >= 19) ? 0 : 1)' \
  || stop "Node.js $(node --version) does not work here, it has to be 20.19+ or 22.12+. Install the newest LTS version from https://nodejs.org and run this again."

# is the game answering on its port?
running() { node -e "fetch('http://localhost:$PORT/', { signal: AbortSignal.timeout(2000) }).then((r) => r.text()).then((t) => process.exit(t.includes('CHEMWORKS') ? 0 : 1), () => process.exit(1))"; }
show() { (xdg-open "http://localhost:$PORT/" || open "http://localhost:$PORT/") >/dev/null 2>&1 || echo "Open http://localhost:$PORT/ in your browser."; }

if [ "$MODE" = play ] && running; then
  echo 'CHEMWORKS is already running.'
  show
  exit 0
fi

# node_modules from another system or an older version does not work here
stamp="node_modules/.installed-for"
want="$(uname -sm) $(cksum < package-lock.json)"
if [ "$(cat "$stamp" 2>/dev/null || true)" != "$want" ]; then
  echo 'Installing (first time only)...'
  npm ci --no-audit --no-fund
  echo "$want" > "$stamp"
fi
npm run build

case "$MODE" in
  play) echo "CHEMWORKS runs at http://localhost:$PORT/. Close this window to stop it."
        exec npx vite preview --port "$PORT" --strictPort --open ;;
  work) command -v claude >/dev/null || stop 'Claude Code is missing. See https://code.claude.com/docs for how to install it.'
        if ! running; then
          log="$(mktemp)"
          node node_modules/vite/bin/vite.js preview --port "$PORT" --strictPort > "$log" 2>&1 &
          server=$!
          trap 'kill "$server" 2>/dev/null || true; rm -f "$log"' EXIT
          for _ in $(seq 20); do running && break; kill -0 "$server" 2>/dev/null || break; sleep 0.5; done
          running || { cat "$log" >&2; stop "The game could not start on port $PORT."; }
        fi
        show
        claude ;;
  test) if [ -n "${CI:-}" ] || [ "${2:-}" = --no-gpu ]; then npm run test:no-gpu; else npm test; fi ;;
  *) stop "Unknown option: $MODE. Use play, work, test or menu." ;;
esac
