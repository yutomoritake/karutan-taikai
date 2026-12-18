# karutan-taikai

競技かるたの「これからの大会」一覧を、かるたんのホームページ（karutan-karuta.com）に表示するためのデータと表示用スクリプトです。

- `data/tournaments.json` … 大会データ（毎週更新）
- `embed.js` … データを読み込んで一覧を表示するスクリプト（締切順、級・地域・受付中で絞り込み）
- `scripts/validate.py` … データの形式チェック
- `UPDATE.md` … 毎週の更新手順

## WordPressへの貼り方

固定ページに「カスタムHTML」ブロックを追加し、次の2行を貼ります。

```html
<div id="karutan-taikai"></div>
<script src="https://cdn.jsdelivr.net/gh/yutomoritake/karutan-taikai@main/embed.js" defer></script>
```

データは `raw.githubusercontent.com` から毎回読み込むので、このリポジトリの JSON を更新すると数分でページにも反映されます。`embed.js` 自体を直したときは jsDelivr のキャッシュ（最大12時間）を消すために
`https://purge.jsdelivr.net/gh/yutomoritake/karutan-taikai@main/embed.js` を一度開きます。

## データの形式

```json
{
 "title": "これからの競技かるた大会",
 "updated_at": "YYYY-MM-DD",
 "checked_note": "確認した情報源の説明（1文）",
 "tournaments": [
  {
   "date": "YYYY-MM-DD",            // 開催日（2日間なら初日）
   "date_end": "YYYY-MM-DD",        // 任意。2日以上の大会の最終日
   "date_label": "3月13・14日",      // 任意。表示用の日付
   "name": "第60回全国競技かるた静岡大会",
   "division": "D・E・F級",
   "tags": ["D","E","F"],           // A〜F / 団体戦 / 小中高生 / 初心者・無段 / 年代別 / 招待・観戦 / その他
   "venue": "藤枝市武道館 第1道場",
   "pref": "静岡県",
   "deadline": "YYYY-MM-DD",        // 申込締切。不明なら null
   "deadline_note": "20時",          // 任意
   "organizer": "静岡県かるた協会",   // 不明なら「未掲載」
   "type": "公認・主催（大会ページあり）", // ほか「公認・主催（予定表）」「後援（予定表）」「地域の大会」
   "sources": [{"label": "大会ページ", "url": "https://..."}],
   "note": "任意のメモ"
  }
 ]
}
```

開催日が過ぎた大会は、ページを開いた日（日本時間）に自動で非表示になります。
