/*!
 * かるたん 大会情報ウィジェット (karutan-taikai)
 * 使い方: <div id="karutan-taikai"></div><script src=".../embed.js" defer></script>
 * データ: data/tournaments.json（毎週更新）
 */
(function () {
  'use strict';
  var REPO = 'yutomoritake/karutan-taikai';
  var DATA_URLS = [
    'https://raw.githubusercontent.com/' + REPO + '/main/data/tournaments.json',
    'https://cdn.jsdelivr.net/gh/' + REPO + '@main/data/tournaments.json'
  ];
  var REG = {'北海道':'北海道・東北','青森県':'北海道・東北','岩手県':'北海道・東北','宮城県':'北海道・東北','秋田県':'北海道・東北','山形県':'北海道・東北','福島県':'北海道・東北',
    '東京都':'関東','神奈川県':'関東','埼玉県':'関東','千葉県':'関東','栃木県':'関東','群馬県':'関東','茨城県':'関東',
    '新潟県':'北陸・甲信越','富山県':'北陸・甲信越','石川県':'北陸・甲信越','福井県':'北陸・甲信越','長野県':'北陸・甲信越','山梨県':'北陸・甲信越',
    '静岡県':'東海','岐阜県':'東海','三重県':'東海','愛知県':'東海',
    '滋賀県':'近畿','京都府':'近畿','大阪府':'近畿','兵庫県':'近畿','奈良県':'近畿','和歌山県':'近畿',
    '鳥取県':'中国・四国','島根県':'中国・四国','岡山県':'中国・四国','広島県':'中国・四国','山口県':'中国・四国','徳島県':'中国・四国','香川県':'中国・四国','愛媛県':'中国・四国','高知県':'中国・四国',
    '福岡県':'九州・沖縄','佐賀県':'九州・沖縄','長崎県':'九州・沖縄','熊本県':'九州・沖縄','大分県':'九州・沖縄','宮崎県':'九州・沖縄','鹿児島県':'九州・沖縄','沖縄県':'九州・沖縄'};
  var REGS = ['北海道・東北','関東','北陸・甲信越','東海','近畿','中国・四国','九州・沖縄'];
  var GR = ['A','B','C','D','E','F','団体戦','小中高生','初心者・無段','年代別','招待・観戦'];
  var W = '日月火水木金土';

  var CSS = [
    ':host{all:initial;display:block;font-family:inherit;color:#1b2030;line-height:1.6;font-size:16px;-webkit-text-size-adjust:100%}',
    '*{box-sizing:border-box;min-width:0}',
    'a{color:#1f5fbf}',
    'button,select,input{font:inherit}',
    'button:focus-visible,select:focus-visible,input:focus-visible,a:focus-visible{outline:3px solid #c63a1f;outline-offset:2px}',
    '.kt-head{background:#17295a;color:#fff;border-radius:10px;padding:18px 16px 16px}',
    '.kt-head h2{margin:0 0 6px;font-size:22px;line-height:1.3;font-weight:700;color:#fff}',
    '.kt-head p{margin:0;font-size:14px;color:#d5dcef}',
    '.kt-stats{display:flex;flex-wrap:wrap;gap:6px 22px;margin-top:12px;font-size:13px;color:#c4cce3}',
    '.kt-stats b{display:block;font-size:24px;line-height:1.15;color:#fff}',
    '.kt-near{margin-top:14px}',
    '.kt-near h3{margin:0 0 8px;font-size:15px;color:#fff}',
    '.kt-cards{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:8px}',
    '.kt-card{background:#fff;color:#1b2030;border-radius:6px;padding:10px 10px 9px;outline:1px solid #c63a1f;outline-offset:-5px;text-decoration:none;display:flex;flex-direction:column;gap:2px}',
    '.kt-card .l{font-size:12px;font-weight:700;color:#c63a1f}',
    '.kt-card .d{font-size:19px;font-weight:700;color:#c63a1f;line-height:1.2}',
    '.kt-card .n{font-size:14px;font-weight:700;line-height:1.4}',
    '.kt-card .m{font-size:12px;color:#525a6b}',
    '.kt-ctrl{display:flex;flex-wrap:wrap;gap:10px 14px;align-items:flex-end;margin:16px 0 8px}',
    '.kt-ctrl label{display:flex;flex-direction:column;gap:3px;font-size:12px;color:#525a6b}',
    'select,input[type=search]{font-size:16px;min-height:42px;padding:5px 9px;border:1px solid #cfd5e1;border-radius:6px;background:#fff;color:#1b2030}',
    'input[type=search]{width:min(220px,100%)}',
    '.kt-ctrl label.kt-chk{flex-direction:row;align-items:center;min-height:42px;font-size:14px;color:#1b2030;gap:6px}',
    '.kt-chk input{width:19px;height:19px;accent-color:#c63a1f;margin:0}',
    '.kt-chips{display:flex;flex-wrap:wrap;gap:6px;margin:0 0 6px}',
    '.kt-chips button{font-size:13px;min-height:36px;padding:3px 11px;border-radius:18px;border:1px solid #cfd5e1;background:#fff;color:#1b2030;cursor:pointer}',
    '.kt-chips button[aria-pressed=true]{background:#17295a;border-color:#17295a;color:#fff}',
    '.kt-count{font-size:13px;color:#525a6b;margin:6px 0}',
    '.kt-list{list-style:none;margin:0;padding:0;border-top:2px solid #1b2030}',
    '.kt-item{display:grid;grid-template-columns:7.2em 1fr;gap:4px 14px;padding:12px 2px;border-bottom:1px solid #dde1ea;scroll-margin-top:80px}',
    '.kt-item.kt-hl{background:#fdeeea}',
    '.kt-dl{font-weight:700;font-size:14px;line-height:1.4}',
    '.kt-dl .o{color:#c63a1f}',
    '.kt-dl .x{color:#6b7385;font-weight:400}',
    '.kt-soon{display:inline-block;font-size:11px;background:#fdeeea;color:#c63a1f;border-radius:9px;padding:0 6px;margin-top:2px}',
    '.kt-dl small{display:block;font-weight:400;font-size:11.5px;color:#525a6b}',
    '.kt-name{font-weight:700;font-size:15px;line-height:1.45}',
    '.kt-div{font-size:14px}',
    '.kt-meta{font-size:13px;color:#3c4456;margin-top:2px}',
    '.kt-note{font-size:12.5px;color:#525a6b;margin-top:2px}',
    '.kt-tag{display:inline-block;font-size:11.5px;padding:0 7px;border-radius:9px;margin:3px 3px 0 0;background:#f1f3f8;border:1px solid #dde1ea}',
    '.kt-type{font-size:11.5px;color:#6b7385}',
    '.kt-src{margin-top:3px;font-size:13px}',
    '.kt-src a{margin-right:10px}',
    '.kt-empty,.kt-msg{padding:22px 8px;text-align:center;color:#525a6b}',
    '.kt-foot{margin-top:14px;font-size:12.5px;color:#525a6b;background:#f4f6fa;border-radius:8px;padding:10px 12px}',
    '.kt-foot ul{margin:4px 0 0;padding-left:1.2em}',
    '@media(max-width:520px){.kt-item{grid-template-columns:1fr}.kt-dl br{display:none}.kt-dl .kt-soon{margin-left:6px}}'
  ].join('');

  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];
    });
  }
  function safeUrl(u) { return /^https:\/\//.test(u) ? encodeURI(decodeURI(u)) : '#'; }
  function todayJst() {
    var d = new Date(Date.now() + 9 * 3600 * 1000);
    return d.toISOString().slice(0, 10);
  }
  function dnum(s) { var p = s.split('-').map(Number); return Date.UTC(p[0], p[1] - 1, p[2]) / 864e5; }
  function fmt(s, withYear) {
    var p = s.split('-').map(Number);
    var w = W[new Date(Date.UTC(p[0], p[1] - 1, p[2])).getUTCDay()];
    return (withYear ? p[0] + '年' : '') + p[1] + '月' + p[2] + '日（' + w + '）';
  }
  function tagLabel(t) { return t.length === 1 ? t + '級' : t; }

  function fetchData(i) {
    if (i >= DATA_URLS.length) return Promise.reject(new Error('load failed'));
    return fetch(DATA_URLS[i] + '?t=' + Math.floor(Date.now() / 3e5), {cache: 'no-cache'})
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .catch(function () { return fetchData(i + 1); });
  }

  function mount(host) {
    if (host.__kt) return; host.__kt = 1;
    var src = host.getAttribute('data-src');
    if (src && /^(https:\/\/|http:\/\/localhost[:/])/.test(src)) DATA_URLS.unshift(src);
    var root = host.attachShadow ? host.attachShadow({mode: 'open'}) : host;
    root.innerHTML = '<style>' + CSS + '</style><div class="kt-msg">大会情報を読み込んでいます…</div>';
    fetchData(0).then(function (data) { render(root, data); }).catch(function () {
      root.innerHTML = '<style>' + CSS + '</style><div class="kt-msg">大会情報を読み込めませんでした。時間をおいて開き直してください。</div>';
    });
  }

  function render(root, data) {
    var today = todayJst();
    var rows = (data.tournaments || []).map(function (t, i) {
      var r = Object.assign({i: i}, t);
      r.tags = r.tags || [];
      r.reg = REG[r.pref] || 'その他';
      r.st = !r.deadline ? 'none' : r.deadline >= today ? 'open' : 'closed';
      r.left = r.deadline ? dnum(r.deadline) - dnum(today) : null;
      return r;
    }).filter(function (r) { return (r.date_end || r.date) >= today; });

    var names = {}; rows.forEach(function (r) { names[r.name] = 1; });
    var openN = rows.filter(function (r) { return r.st === 'open'; }).length;
    var near = rows.filter(function (r) { return r.st === 'open'; })
      .sort(function (a, b) { return a.deadline.localeCompare(b.deadline) || a.date.localeCompare(b.date); }).slice(0, 4);

    var h = '<style>' + CSS + '</style>';
    h += '<div class="kt-head"><h2>' + esc(data.title || 'これからの競技かるた大会') + '</h2>';
    h += '<p>申込締切が近い順に並べています。' + (data.updated_at ? esc(fmt(data.updated_at, true)) + '更新。' : '') + '</p>';
    h += '<div class="kt-stats"><div><b>' + Object.keys(names).length + '</b>大会</div><div><b>' + rows.length + '</b>日程・級別の区分</div><div><b>' + openN + '</b>いま申込受付中</div></div>';
    if (near.length) {
      h += '<div class="kt-near"><h3>申込締切が近い大会</h3><div class="kt-cards">' + near.map(function (r) {
        return '<a class="kt-card" href="#" data-go="' + r.i + '"><span class="l">' + (r.left === 0 ? '今日まで' : 'あと' + r.left + '日') + '</span><span class="d">' + esc(fmt(r.deadline)) + '</span><span class="n">' + esc(r.name) + '</span><span class="m">' + esc(r.division) + '・' + esc(r.pref) + '</span></a>';
      }).join('') + '</div></div>';
    }
    h += '</div>';
    h += '<div class="kt-ctrl"><label>地域<select id="reg"><option value="">すべて</option>' + REGS.map(function (x) { return '<option>' + x + '</option>'; }).join('') + '</select></label>';
    h += '<label>大会名・会場で検索<input type="search" id="q" placeholder="例：静岡、新春"></label>';
    h += '<label class="kt-chk"><input type="checkbox" id="open">受付中だけ</label></div>';
    h += '<div class="kt-chips" id="chips" role="group" aria-label="級・対象で絞り込む">' + ['すべて'].concat(GR).map(function (g) {
      return '<button type="button" data-g="' + esc(g) + '" aria-pressed="' + (g === 'すべて') + '">' + esc(g === 'すべて' ? g : tagLabel(g)) + '</button>';
    }).join('') + '</div>';
    h += '<p class="kt-count" id="count"></p><ul class="kt-list" id="list"></ul>';
    h += '<div class="kt-foot">申込は各大会の案内と所属かるた会の指示に従ってください。<ul>';
    h += '<li>「未掲載」は大会ページや案内に締切の記載がないものです。</li>';
    h += '<li>年間予定表だけで確認した大会は、日程や会場が変わることがあります。</li>';
    h += '<li>終わった大会はページを開いた日に自動で外れます。' + (data.checked_note ? esc(data.checked_note) + '。' : '') + '</li></ul></div>';
    root.innerHTML = h;

    var $ = function (s) { return root.querySelector(s); };
    var sel = {};
    var rank = {open: 0, closed: 1, none: 2};
    function cmp(a, b) {
      var r = rank[a.st] - rank[b.st]; if (r) return r;
      if (a.st === 'open') return a.deadline.localeCompare(b.deadline) || a.date.localeCompare(b.date);
      return a.date.localeCompare(b.date);
    }
    function draw() {
      var q = $('#q').value.trim(), reg = $('#reg').value, op = $('#open').checked, gs = Object.keys(sel);
      var shown = rows.filter(function (r) {
        return (!reg || r.reg === reg) && (!op || r.st === 'open') &&
          (!gs.length || r.tags.some(function (t) { return sel[t]; })) &&
          (!q || (r.name + r.venue + r.pref + r.organizer + r.division).indexOf(q) >= 0);
      }).sort(cmp);
      $('#count').textContent = shown.length + '件を表示中（全' + rows.length + '件）';
      $('#list').innerHTML = shown.length ? shown.map(function (r) {
        var dl = r.st === 'none' ? '<span class="x">締切：未掲載</span>' :
          r.st === 'open' ? '<span class="o">締切 ' + esc(fmt(r.deadline)) + '</span><br><span class="kt-soon">' + (r.left === 0 ? '今日まで' : 'あと' + r.left + '日') + '</span>' :
          '<span class="x">締切 ' + esc(fmt(r.deadline)) + '<br>締切済み</span>';
        if (r.deadline_note) dl += '<small>' + esc(r.deadline_note) + '</small>';
        return '<li class="kt-item" id="kt' + r.i + '"><div class="kt-dl">' + dl + '</div><div>' +
          '<div class="kt-name">' + esc(r.name) + '</div>' +
          (r.division ? '<div class="kt-div">' + esc(r.division) + '</div>' : '') +
          '<div class="kt-meta">開催 ' + esc(r.date_label || fmt(r.date, true)) + '／' + esc(r.venue) + '（' + esc(r.pref) + '）</div>' +
          '<div class="kt-meta">主催：' + esc(r.organizer) + '</div>' +
          (r.note ? '<div class="kt-note">' + esc(r.note) + '</div>' : '') +
          '<div>' + r.tags.filter(function (t) { return t !== 'その他'; }).map(function (t) { return '<span class="kt-tag">' + esc(tagLabel(t)) + '</span>'; }).join('') + ' <span class="kt-type">' + esc(r.type) + '</span></div>' +
          '<div class="kt-src">' + (r.sources || []).map(function (s) { return '<a href="' + esc(safeUrl(s.url)) + '" target="_blank" rel="noopener">' + esc(s.label) + '</a>'; }).join('') + '</div>' +
          '</div></li>';
      }).join('') : '<li class="kt-empty">条件に合う大会がありません。</li>';
    }
    $('#chips').addEventListener('click', function (e) {
      var b = e.target.closest('button'); if (!b) return;
      var g = b.getAttribute('data-g');
      if (g === 'すべて') sel = {}; else if (sel[g]) delete sel[g]; else sel[g] = 1;
      var any = Object.keys(sel).length > 0;
      root.querySelectorAll('#chips button').forEach(function (x) {
        var k = x.getAttribute('data-g');
        x.setAttribute('aria-pressed', String(k === 'すべて' ? !any : !!sel[k]));
      });
      draw();
    });
    $('#reg').addEventListener('change', draw);
    $('#open').addEventListener('change', draw);
    $('#q').addEventListener('input', draw);
    root.querySelector('.kt-head').addEventListener('click', function (e) {
      var a = e.target.closest('[data-go]'); if (!a) return;
      e.preventDefault();
      sel = {}; $('#reg').value = ''; $('#q').value = ''; $('#open').checked = false;
      root.querySelectorAll('#chips button').forEach(function (x) { x.setAttribute('aria-pressed', String(x.getAttribute('data-g') === 'すべて')); });
      draw();
      var el = root.querySelector('#kt' + a.getAttribute('data-go'));
      if (el) {
        root.querySelectorAll('.kt-hl').forEach(function (x) { x.classList.remove('kt-hl'); });
        el.classList.add('kt-hl'); el.scrollIntoView({behavior: 'smooth', block: 'start'});
      }
    });
    draw();
  }

  function init() {
    var hosts = document.querySelectorAll('#karutan-taikai, [data-karutan-taikai]');
    for (var i = 0; i < hosts.length; i++) mount(hosts[i]);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', init); else init();
})();
