# 名前 F P L1 SEED
rm -f /tmp/$1.live; F=$2 LIVE=/tmp/$1.live P=$3 L1=$4 SEED=${5:-1} timeout -s TERM ${6:-1500} node t_nat.js /tmp/$1.json > /tmp/$1.out 2>&1
