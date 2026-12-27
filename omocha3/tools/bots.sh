# 5ステージ × いろいろな 遊び方を ならべて 走らせる：sh tools/bots.sh [回数]。かっこの 中は のこりの 月・たおれた 数・さいごに いた 数
cd "$(dirname "$0")"; N=${1:-20}
for i in 0 1 2 3 4; do node calib.js $i 0 0 $N > /tmp/c$i & done; wait; cat /tmp/c0 /tmp/c1 /tmp/c2 /tmp/c3 /tmp/c4
