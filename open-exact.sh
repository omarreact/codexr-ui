#!/bin/sh
cd "$(dirname "$0")"
(sleep 1; xdg-open http://127.0.0.1:8642/ >/dev/null 2>&1) &
node serve.mjs
