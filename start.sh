#!/usr/bin/env bash
# CHEMWORKS on Linux and macOS.
#   ./start.sh         install what is missing, build, and open the game in the browser
#   ./start.sh work    the same, and start Claude Code in this folder
#   ./start.sh test    build and run the browser tests (needs Chrome or Chromium)
#   ./start.sh menu    add CHEMWORKS to the applications menu, to start it with one click
set -euo pipefail
cd "$(dirname "$(readlink -f "$0")")"
MODE="${1:-play}"
PORT=4173 # saves belong to this address, so the port never changes

stop() { echo "$1" >&2; if [ -t 0 ]; then read -rp 'Press Enter to close. ' _; fi; exit 1; }

if [ "$MODE" = menu ]; then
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

command -v node >/dev/null || stop 'Node.js is missing. Install version 22 or newer from https://nodejs.org and run this again.'
node -e 'const [a, b] = process.versions.node.split(".").map(Number); process.exit(a > 22 || (a === 22 && b >= 12) || (a === 20 && b >= 19) ? 0 : 1)' \
  || stop "Node.js $(node --version) is too old. Install version 22 or newer from https://nodejs.org and run this again."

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
        npx vite preview --port "$PORT" --strictPort --open >/dev/null 2>&1 &
        server=$!
        trap 'kill "$server" 2>/dev/null || true' EXIT
        claude ;;
  test) if [ -n "${CI:-}" ] || [ "${2:-}" = --no-gpu ]; then npm run test:no-gpu; else npm test; fi ;;
  *) stop "Unknown option: $MODE. Use play, work, test or menu." ;;
esac
