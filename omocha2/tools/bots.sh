#!/bin/bash
# 4とおりの 自動プレイを ならべて 走らせる：tools/bots.sh [人数]
cd "$(dirname "$0")/.."; mkdir -p /tmp/s; for a in "all ${1:-6}" "n ${1:-6}" "all ${1:-6} dumb" "n ${1:-6} dumb"; do node tools/bot.js $a > "/tmp/s/bot_${a// /_}.txt" & done; wait; for a in "all ${1:-6}" "n ${1:-6}" "all ${1:-6} dumb" "n ${1:-6} dumb"; do echo "== $a"; tail -n +2 "/tmp/s/bot_${a// /_}.txt"; done
