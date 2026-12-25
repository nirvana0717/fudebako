#!/bin/bash
# mura/src の 分けた ソースを つなげて mura/index.html を 作る
# つかいかた: bash mura/src/build.sh
#   claude.ai の ページ用（ホーム画面用の タグ だけ ぬいた 同じ物）: bash mura/src/build.sh claude 出力先.html
set -e
D="$(cd "$(dirname "$0")" && pwd)"; M="$(dirname "$D")"
T="$(mktemp -d)"; cp "$D"/p_* "$T"/
{ cat "$T/p_head.html"; for f in p_ura p_sprites p_items p_map p_world p_tiles p_synth p_game p_comp p_sub p_main; do cat "$T/$f.js"; echo; done; printf '</script>\n</body>\n</html>\n'; } > "$M/index.html"
rm -rf "$T"; echo "built $M/index.html"
if [ "${1:-}" = claude ]; then sed '/<!--PWA-->/,/<!--\/PWA-->/d' "$M/index.html" > "$2"; echo "built $2"; fi
