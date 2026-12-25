# 決定版（ユーザーOK済み）— 実装仕様
Proposals for reference: ux/A/proposal.md, ux/B/proposal.md, ux/C/proposal.md (C has code pointers & risks — read it first). Mockups: C/m1_bar.png (bottom bar), B/mock_c_eq.png (equipment screen), C/m5_bench_up.png (workbench power-up).

User decisions:
- Do NOT put a 「そうびする」 button on the craft result card. Equipping is done ONLY via the equipment buttons (bottom bar slots / menu そうび screen).
- New gear is never auto-equipped (remove all auto-equip in quickCraft/finishCraft/give()/boss drops etc.).
- Make sure quest texts and item/tutorial explanations don't break. Especially test the opening until the first weapon is obtained & equipped & hunting starts.

## 1. Bottom bar
- Remove the quest box (keep #qt element hidden via display:none if code writes to it every frame — safer). Put 4 slots ぶき・ふく・かざり・くつ (current equipped item icon; empty = faded slot label). Keep どうぐ and メニュー buttons.
- Tap a slot → picker window in the same place/style as the どうぐ quick bar (#qbar), time stopped, mutually exclusive with #qbar. Shows 「はずす」(or すで for weapon) + owned items of that slot, each with ▲green/▼red diff vs current (atk for weapon, def for others; plus short special text like さむさ○). One tap equips and closes. 4 columns, up to 16 cells on one page; ＜＞ after that, opening on the page of the worn item.
- NEW badge on a slot when there is owned gear of that slot never equipped/seen (track S.gnew or similar; clear when the picker is opened or item equipped).
- On 雪の山 (cold) when owning a cold-protection clothes but not wearing it, glow the ふく slot; same for volcano heat shoes (うろこのくつ).
- Map open: the quest box used to open the big map on tap; big map stays reachable from minimap tap (already exists). 
- Menu button shows 「！」 when a new quest hasn't been viewed (S.qShown or a new flag; clear when the クエスト tab is shown).

## 2. Menu
- Tabs order: クエスト・もちもの・そうび・せってい. Opening the menu goes to クエスト tab if there is an unviewed new quest, else last tab.
- クエスト tab: big box with current quest title + full text (no truncation, title ~20px, body ~15px), big button 「地図で 行き先を 見る」 (opens big map). Below or via buttons: おつかい (sqMenu + おつかい ずかん) and ぼうけんの みち on separate sub-pages (buttons) to avoid crowding.
- もちもの tab: default 「もっている物だけ」 in larger cells (4 columns), with a toggle button 「ずかんで 見る」 switching to the current zukan-order view (with ???/faded). Subtabs: そざい・食べ物・家具・作物・いきもの (remove そうび subtab; equipment lives in そうび tab; いきもの/作物 can force zukan view since they're not inventory). Food cells show 「おなか+28」 etc. 「水を のむ」 becomes the first cell in 食べ物. Detail text + action button (食べる / 家に おく etc.) placed at the BOTTOM of the panel (thumb area), fixed position.
- Zukan counts, NEW badges, fish strip, URA get buttons keep working.

- **Changed 2026-12-25 (user): every もちもの / ずかん tab shows 16 cells per page (4x4), 作物 and いきもの included; icon, full name and count must stay inside the cell frame.** The fish strip became a 「魚 n / 7」 count in the header line.

## 3. Equipment screen (menu そうび tab) — paper-doll like B/mock_c_eq.png
- Center: big たくみ sprite (wearing current gear). Around it 4 slot frames: ぶき (left, hand), ふく (left lower/body), かざり (right top/neck), くつ (right lower/feet). Tap a frame to select that slot.
- Stats row: こうげき・まもり・はやさ・とくべつ (e.g. さむさ○ / あつさ○ / ぬかるみ○ / ー).
- Below: grid of owned items for the selected slot (+ はずす/すで), 4 columns; rows by cell count (はずす + items): up to 8 = 2 rows, 9-12 = 3, 13-16 = 4 (on low screens the paper doll shrinks to labels + icons), 17+ = ＜＞ pages, opening on the page that holds the worn item.
- **Changed 2026-12-25 (user, after trying it on the phone): tapping an item equips it AT ONCE. No preview, no confirm button, no bottom detail frame.** After a tap the stats row shows the new value with ▲▼ against the previous gear. The name/effect of what is worn is in たくみ's speech bubble (.esay) right under the paper doll.
- **The whole screen must fit without scrolling**, also inside the Claude app, whose header leaves about 402 x 742 CSS px (iPhone 16 Pro).
- Remove the どうぐ slot from here (moves to workbench). Remove 器用さ ランク from here (it's shown on workbench).

## 4. Workbench パワーアップ
- Tabs at top of 作業台: 作る / パワーアップ. Power-up lists おの・くわ・ハンマー・おけ (only tools owned; unowned shown as ？？？ row), each row: icon, name, tier badge current→next, effect before→after (toolEff), material count n/2 (red if short), big 「強く する」 button (disabled-looking 「あと Nこ」 when short; tapping it says キキの お店で 買えるかも). Max tier shows 「いちばん 強い！」. Logic = move existing Mup_ handler.
- Red dot on パワーアップ tab when some upgrade is affordable.
- First time the player holds 2 黒曜石 (and owns an upgradable tool), at that moment (paused, queued, never overlapping) show a one-time explanation pointing at... (if not at bench, a short monologue: 「黒曜石が 2こ そろった！ 作業台の パワーアップで どうぐを 強く できるぞ」).

## 5. Gear acquisition
- No auto-equip anywhere. Result card unchanged except no equip text (remove 「そうびした！」「きてみた！」 etc.).
- First time each slot type (w/a/x/k) is obtained: after the bench panel closes (or right after get if not at bench), paused tutorial via the existing tutorial() system: point at the bottom-bar slot → then (after tapping) at the NEW item in the picker. Queue properly with other popups (whenFree / existing queue) — never two blocking things at once; dialogue first, then explanation, then zukan popup.
- Quests requiring wearing (毛皮の ふく / ワニ皮のくつ / あたたかい ふく and any quest whose chk uses S.w / S.arm / S.ft / S.acc): after crafting, たくみ says 「下の ○○の マスで そうびしよう！」 (only if not equipped).
- Equipment explanation lines that said 「メニューの そうびで」 / boomerang 「メニューで そうびすると」 → reword to the bottom-bar slots.

## 6. Opening flow (critical)
- 「はじめての ぶき」: after crafting 木のやり the quest must not advance to hunting with bare hands. Change completion to require S.w==='kiyari' (or any weapon) and show the slot tutorial right after crafting; once equipped, quest completes and advScene/hunting proceeds as before.
- Check every QUESTS chk/ready and tutorials that reference equipment, the quest box (#qt), 'メニュー→ずかん', the ずかん tab, etc., and fix wording/targets. Tutorials that pointed at the quest box should point to the menu button or be reworded.
- Item get explanations (tip 'item', 'zukan' etc.) must describe the new places (もちもの in メニュー; ずかん is inside もちもの via 「ずかんで 見る」).

## Rules
- In-game text: kanji ≤ 4th grade, kid style with spaces; no smartphone emoji (pixel icons via existing px()/icon()). Explanations at the exact moment, game paused; never stack popups.
- iPhone 14 Pro Max portrait; iPhone SE not supported. Panels fixed-size, no scrolling, paging with ＜＞ (no swipe).
