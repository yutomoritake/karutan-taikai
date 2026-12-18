# 毎週の更新手順（自動実行用）

1. このリポジトリ（yutomoritake/karutan-taikai）の main を取得する。
2. 次の情報源を読み直す。
   - 全日本かるた協会「大会情報」一覧 https://www.karuta.or.jp/cup-info/ と、各大会ページ・案内PDF
   - 協会の年間予定表（主催・公認大会、後援事業）の最新版PDF
   - `type` が「地域の大会」の行の出典ページ（市・財団の告知）
3. `data/tournaments.json` を直す。
   - 新しく大会ページが出た大会を追加する（年間予定表だけの行に大会ページが出たら、`type` を「公認・主催（大会ページあり）」にし、締切・主催・出典を埋める）。
   - 締切・会場・日程の変更を反映する。締切が書かれていなければ `deadline: null`。
   - 出典のURLは読んだページのものだけを使う。
   - `updated_at` を今日（日本時間）にする。
4. `python3 scripts/validate.py --prune` を実行し、OK になることを確かめる（終わった大会はここで削除される）。
5. `大会データ更新 YYYY-MM-DD` のようなメッセージでコミットし、main に push する。
6. `https://raw.githubusercontent.com/yutomoritake/karutan-taikai/main/data/tournaments.json` を開き、`updated_at` が新しくなっていることを確かめる。
