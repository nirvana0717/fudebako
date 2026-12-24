#!/bin/bash
# mura/src の 分けた ソースを つなげて mura/index.html を 作る
# つかいかた: bash mura/src/build.sh        （12.24-62 の 安定版）
#             bash mura/src/build.sh wip    （src_wip の 作りかけファイルで 上書きして 組み立て）
set -e
D="$(cd "$(dirname "$0")" && pwd)"; M="$(dirname "$D")"
T="$(mktemp -d)"; cp "$D"/p_* "$T"/
if [ "$1" = "wip" ]; then cp "$M"/src_wip/p_* "$T"/; fi
{ cat "$T/p_head.html"; for f in p_ura p_sprites p_items p_map p_world p_tiles p_synth p_game p_comp p_sub p_main; do cat "$T/$f.js"; echo; done; printf '</script>\n</body>\n</html>\n'; } > "$M/index.html"
rm -rf "$T"; echo "built $M/index.html"
