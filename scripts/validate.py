#!/usr/bin/env python3
"""data/tournaments.json の形式チェック。毎週の更新後、コミット前に実行する。
使い方: python3 scripts/validate.py [data/tournaments.json] [--prune]
  --prune を付けると、開催日（date_end があればそれ）が今日（日本時間）より前の大会を取り除いて保存する。
"""
import json, re, sys, datetime

PREFS = set('北海道 青森県 岩手県 宮城県 秋田県 山形県 福島県 茨城県 栃木県 群馬県 埼玉県 千葉県 東京都 神奈川県 新潟県 富山県 石川県 福井県 山梨県 長野県 岐阜県 静岡県 愛知県 三重県 滋賀県 京都府 大阪府 兵庫県 奈良県 和歌山県 鳥取県 島根県 岡山県 広島県 山口県 徳島県 香川県 愛媛県 高知県 福岡県 佐賀県 長崎県 熊本県 大分県 宮崎県 鹿児島県 沖縄県'.split())
TAGS = {'A', 'B', 'C', 'D', 'E', 'F', '団体戦', '小中高生', '初心者・無段', '年代別', '招待・観戦', 'その他'}
TYPES = {'公認・主催（大会ページあり）', '公認・主催（予定表）', '後援（予定表）', '地域の大会'}
DATE = re.compile(r'^\d{4}-\d{2}-\d{2}$')


def check_date(s):
    return isinstance(s, str) and DATE.match(s) and datetime.date.fromisoformat(s)


def main():
    args = [a for a in sys.argv[1:] if not a.startswith('--')]
    path = args[0] if args else 'data/tournaments.json'
    prune = '--prune' in sys.argv
    with open(path, encoding='utf-8') as f:
        data = json.load(f)
    errs = []
    if not check_date(data.get('updated_at')):
        errs.append('updated_at が YYYY-MM-DD ではありません')
    ts = data.get('tournaments')
    if not isinstance(ts, list) or not ts:
        errs.append('tournaments が空です')
        ts = []
    seen = set()
    for i, t in enumerate(ts):
        where = f"#{i} {t.get('name', '?')}"
        for k in ('date', 'name', 'division', 'tags', 'venue', 'pref', 'organizer', 'type', 'sources'):
            if k not in t:
                errs.append(f'{where}: {k} がありません')
        if not check_date(t.get('date')):
            errs.append(f'{where}: date が不正 {t.get("date")}')
        if t.get('date_end') is not None and not check_date(t['date_end']):
            errs.append(f'{where}: date_end が不正')
        if t.get('deadline') is not None and not check_date(t['deadline']):
            errs.append(f'{where}: deadline が不正 {t.get("deadline")}')
        if t.get('pref') not in PREFS:
            errs.append(f'{where}: pref が都道府県名ではありません {t.get("pref")}')
        bad = set(t.get('tags', [])) - TAGS
        if bad or not t.get('tags'):
            errs.append(f'{where}: tags が不正 {sorted(bad) or "空"}')
        if t.get('type') not in TYPES:
            errs.append(f'{where}: type が不正 {t.get("type")}')
        for s in t.get('sources', []):
            if not str(s.get('url', '')).startswith('https://') or not s.get('label'):
                errs.append(f'{where}: sources に https でないURLかラベルなし')
        if not t.get('sources'):
            errs.append(f'{where}: 出典がありません')
        key = (t.get('date'), t.get('name'), t.get('division'))
        if key in seen:
            errs.append(f'{where}: 同じ日付・大会名・区分が重複')
        seen.add(key)
    today = datetime.datetime.now(datetime.timezone(datetime.timedelta(hours=9))).date().isoformat()
    upcoming = [t for t in ts if (t.get('date_end') or t.get('date', '')) >= today]
    if errs:
        print('NG')
        print('\n'.join(errs))
        sys.exit(1)
    if prune and len(upcoming) != len(ts):
        data['tournaments'] = upcoming
        with open(path, 'w', encoding='utf-8') as f:
            json.dump(data, f, ensure_ascii=False, indent=1)
            f.write('\n')
        print(f'終わった大会 {len(ts) - len(upcoming)} 件を削除しました')
    names = {t['name'] for t in upcoming}
    opened = sum(1 for t in upcoming if t.get('deadline') and t['deadline'] >= today)
    print(f'OK: {len(names)}大会 / {len(upcoming)}区分（今日以降） / 受付中 {opened} / 全{len(ts)}行 / updated_at {data["updated_at"]}')


if __name__ == '__main__':
    main()
