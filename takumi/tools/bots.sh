#!/bin/bash
# いくつかの うまさで 同時に 遊ばせる：tools/bots.sh ステージ数
cd "$(dirname "$0")"; for a in "1 .5" "2 .2" "3 .85" "4 .5"; do timeout ${2:-75} node bot.js $a ${1:-30} > "/tmp/bot_${a// /_}.txt" 2>&1 & done; wait; for f in "1_.5" "4_.5" "2_.2" "3_.85"; do echo "== $f"; tail -${3:-1} /tmp/bot_$f.txt | cut -c1-300; done
