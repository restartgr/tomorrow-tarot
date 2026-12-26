{
const $ = id => document.getElementById(id), E = Engine, T = TXT;
const esc = s => String(s ?? '').replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const store = { get(k, d) { try { return JSON.parse(localStorage.getItem('tarot.' + k)) ?? d; } catch { return d; } }, set(k, v) { try { localStorage.setItem('tarot.' + k, JSON.stringify(v)); } catch { } } };
const DOMN = { career: '事业', love: '感情', growth: '个人发展' };
const SPREADS = {
  full: { n: '完整运势', d: '七张牌，明天到一年', pos: [['明天'], ['半年事业'], ['半年感情'], ['半年发展'], ['一年事业'], ['一年感情'], ['一年发展']] },
  one: { n: '单张指引', d: '一张牌，快速问事', pos: [['指引', '此刻最需要听见的一句话']] },
  three: { n: '时间之流', d: '过去、现在、未来', pos: [['过去', '事情怎么走到这里'], ['现在', '你正站在哪里'], ['未来', '照目前走下去的方向']] },
  celtic: { n: '凯尔特十字', d: '十张牌，深入一件事', pos: [['现况', '事情的核心'], ['阻碍', '横在面前的力量'], ['目标', '你意识到的期望'], ['根基', '潜藏的原因'], ['过去', '正在离开的影响'], ['近期', '即将靠近的事'], ['自己', '你的态度与位置'], ['环境', '他人与外在条件'], ['希望与恐惧', '你既期待又担心的'], ['结果', '顺着走会到的地方']] }
};
// 城市数据库只认简体，送出前转换地名常用字
const SIMP = {}; '崑昆邁迈橫横濱滨杭杭重重哈哈爾尔瀋沈屏屏花花蓮莲溫温華华舊旧墨墨林林雲云投投竹竹園园東东華华倫伦多多磯矶澤泽廣广東东蘇苏無无寧宁濟济鄭郑陽阳龍龙長长門门濱滨連连瀋沈漢汉島岛灣湾義义蘭兰貴贵陰阴煙烟臺台縣县鎮镇莊庄興兴嶺岭齊齐馬马紐纽約约倫伦羅罗維维爾尔麗丽聖圣達达錫锡溫温廈厦鹽盐揚扬紹绍銀银順顺韓韩國国曉晓遼辽營营鐵铁開开贛赣饒饶榮荣濰潍淵渊頭头慶庆雲云歐欧薩萨諾诺內内羅罗盧卢漁渔風风儀仪樂乐鳳凤'.match(/../gu).forEach(x => { SIMP[x[0]] = x[1]; });
(window.T2S || '').match(/../gu)?.forEach(x => { SIMP[x[0]] ??= x[1]; });
const simp = s => [...s].map(c => SIMP[c] || c).join('');
const CITY = '北京,beijing|39.90|116.41|Asia/Shanghai;上海,shanghai|31.23|121.47|Asia/Shanghai;广州,廣州,guangzhou|23.13|113.26|Asia/Shanghai;深圳,shenzhen|22.54|114.06|Asia/Shanghai;成都,chengdu|30.57|104.07|Asia/Shanghai;重庆,重慶,chongqing|29.56|106.55|Asia/Shanghai;杭州,hangzhou|30.27|120.16|Asia/Shanghai;武汉,武漢,wuhan|30.59|114.31|Asia/Shanghai;西安,xian|34.34|108.94|Asia/Shanghai;南京,nanjing|32.06|118.80|Asia/Shanghai;苏州,suzhou|31.30|120.59|Asia/Shanghai;天津,tianjin|39.09|117.20|Asia/Shanghai;长沙,長沙,changsha|28.23|112.94|Asia/Shanghai;郑州,zhengzhou|34.75|113.63|Asia/Shanghai;青岛,青島,qingdao|36.07|120.38|Asia/Shanghai;济南,jinan|36.65|117.12|Asia/Shanghai;沈阳,瀋陽,shenyang|41.81|123.43|Asia/Shanghai;大连,大連,dalian|38.91|121.61|Asia/Shanghai;哈尔滨,哈爾濱,haerbin|45.80|126.53|Asia/Shanghai;长春,changchun|43.82|125.32|Asia/Shanghai;合肥,hefei|31.82|117.23|Asia/Shanghai;福州,fuzhou|26.07|119.30|Asia/Shanghai;厦门,廈門,xiamen|24.48|118.09|Asia/Shanghai;南昌,nanchang|28.68|115.86|Asia/Shanghai;昆明,kunming|25.04|102.71|Asia/Shanghai;贵阳,guiyang|26.65|106.63|Asia/Shanghai;南宁,nanning|22.82|108.37|Asia/Shanghai;海口,haikou|20.04|110.32|Asia/Shanghai;三亚,sanya|18.25|109.51|Asia/Shanghai;石家庄,shijiazhuang|38.04|114.51|Asia/Shanghai;太原,taiyuan|37.87|112.55|Asia/Shanghai;呼和浩特,huhehaote|40.84|111.75|Asia/Shanghai;兰州,lanzhou|36.06|103.83|Asia/Shanghai;西宁,xining|36.62|101.78|Asia/Shanghai;银川,yinchuan|38.49|106.23|Asia/Shanghai;乌鲁木齐,wulumuqi|43.83|87.62|Asia/Shanghai;拉萨,lasa|29.65|91.14|Asia/Shanghai;宁波,ningbo|29.87|121.54|Asia/Shanghai;温州,wenzhou|28.00|120.67|Asia/Shanghai;无锡,wuxi|31.49|120.31|Asia/Shanghai;常州,changzhou|31.81|119.97|Asia/Shanghai;南通,nantong|31.98|120.89|Asia/Shanghai;徐州,xuzhou|34.20|117.28|Asia/Shanghai;扬州,yangzhou|32.39|119.41|Asia/Shanghai;嘉兴,jiaxing|30.75|120.76|Asia/Shanghai;绍兴,shaoxing|30.00|120.58|Asia/Shanghai;金华,jinhua|29.08|119.65|Asia/Shanghai;台州,taizhou|28.66|121.42|Asia/Shanghai;东莞,dongguan|23.02|113.75|Asia/Shanghai;佛山,foshan|23.02|113.12|Asia/Shanghai;珠海,zhuhai|22.27|113.58|Asia/Shanghai;中山,zhongshan|22.52|113.39|Asia/Shanghai;惠州,huizhou|23.11|114.42|Asia/Shanghai;汕头,shantou|23.35|116.68|Asia/Shanghai;泉州,quanzhou|24.87|118.68|Asia/Shanghai;烟台,yantai|37.46|121.45|Asia/Shanghai;潍坊,weifang|36.71|119.16|Asia/Shanghai;临沂,linyi|35.10|118.36|Asia/Shanghai;洛阳,luoyang|34.62|112.45|Asia/Shanghai;唐山,tangshan|39.63|118.18|Asia/Shanghai;保定,baoding|38.87|115.47|Asia/Shanghai;襄阳,xiangyang|32.01|112.12|Asia/Shanghai;宜昌,yichang|30.69|111.29|Asia/Shanghai;株洲,zhuzhou|27.83|113.13|Asia/Shanghai;桂林,guilin|25.27|110.29|Asia/Shanghai;柳州,liuzhou|24.33|109.41|Asia/Shanghai;绵阳,mianyang|31.47|104.68|Asia/Shanghai;遵义,zunyi|27.73|106.93|Asia/Shanghai;芜湖,wuhu|31.35|118.43|Asia/Shanghai;赣州,ganzhou|25.83|114.93|Asia/Shanghai;吉林,jilin|43.84|126.55|Asia/Shanghai;包头,baotou|40.66|109.84|Asia/Shanghai;大理,dali|25.61|100.27|Asia/Shanghai;香港,hong kong|22.32|114.17|Asia/Hong_Kong;澳門,澳门|22.20|113.55|Asia/Macau;東京,东京,tokyo|35.69|139.69|Asia/Tokyo;橫濱,横滨,横浜|35.44|139.64|Asia/Tokyo;大阪,osaka|34.69|135.50|Asia/Tokyo;京都,kyoto|35.01|135.77|Asia/Tokyo;名古屋|35.18|136.91|Asia/Tokyo;福岡,福冈|33.59|130.40|Asia/Tokyo;札幌|43.06|141.35|Asia/Tokyo;新加坡,singapore|1.35|103.82|Asia/Singapore;吉隆坡|3.14|101.69|Asia/Kuala_Lumpur;曼谷|13.76|100.50|Asia/Bangkok;首爾,首尔|37.57|126.98|Asia/Seoul;倫敦,伦敦,london|51.51|-0.13|Europe/London;巴黎,paris|48.85|2.35|Europe/Paris;紐約,纽约,new york|40.71|-74.01|America/New_York;洛杉磯,洛杉矶|34.05|-118.24|America/Los_Angeles;舊金山,旧金山|37.77|-122.42|America/Los_Angeles;溫哥華,温哥华|49.28|-123.12|America/Vancouver;多倫多,多伦多|43.65|-79.38|America/Toronto;悉尼,雪梨,sydney|-33.87|151.21|Australia/Sydney;墨爾本,墨尔本|-37.81|144.96|Australia/Melbourne;台北,臺北,taipei|25.03|121.57|Asia/Taipei;新北,板橋|25.01|121.46|Asia/Taipei;桃園|24.99|121.31|Asia/Taipei;基隆|25.13|121.74|Asia/Taipei;宜蘭|24.75|121.75|Asia/Taipei;苗栗|24.56|120.82|Asia/Taipei;彰化|24.08|120.54|Asia/Taipei;南投|23.91|120.69|Asia/Taipei;雲林,斗六|23.71|120.54|Asia/Taipei;嘉義|23.48|120.45|Asia/Taipei;屏東|22.67|120.49|Asia/Taipei;台東,臺東|22.76|121.14|Asia/Taipei;新竹|24.80|120.97|Asia/Taipei;台中,臺中|24.15|120.67|Asia/Taipei;台南,臺南|22.99|120.21|Asia/Taipei;高雄|22.62|120.31|Asia/Taipei;花蓮|23.98|121.60|Asia/Taipei'
  .split(';').map(x => { const [n, lat, lon, tz] = x.split('|'), a = n.split(','); return { name: simp(a[0]), key: (n + ',' + simp(n)).toLowerCase(), lat: +lat, lon: +lon, tz }; });

/* ---------- 表单 ---------- */
const city = { born: null, now: null };
const pad = n => String(n).padStart(2, '0');
const isoOf = t => { const d = new Date(t); return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`; };
const today = () => isoOf(Date.now());
$('date').max = today();
$('spreads').innerHTML = Object.entries(SPREADS).map(([k, s], i) => `<label><input type="radio" name="spread" id="sp-${k}" value="${k}" ${i ? '' : 'checked'}>${s.n}<small>${s.d}</small></label>`).join('');
$('fan').innerHTML = [17, 19, 18].map(i => Art.card(CARDS[i], false)).join('');
document.documentElement.style.setProperty('--back', `url("data:image/svg+xml,${encodeURIComponent(Art.back)}")`);
const spreadKey = () => document.querySelector('[name=spread]:checked').value;
const syncForm = () => { $('person').hidden = spreadKey() !== 'full'; $('time').disabled = $('notime').checked; };
$('form').addEventListener('change', syncForm);

// 全国市、区县（js/places.js），一律用北京时间
const PLACES = (window.PLACES || '').split('\n').filter(Boolean).flatMap(l => { const [sub, v] = l.split(':'); return v.split(' ').map(x => { const [name, py, lat, lon] = x.split(','); return { name, sub, key: name + ',' + py, lat: +lat, lon: +lon, tz: 'Asia/Shanghai' }; }); });
const ALL = [...CITY, ...PLACES];
const HOME = CITY.filter(c => c.tz === 'Asia/Shanghai');
const AWAY = ['东京', '大阪', '京都', '香港', '澳门', '台北', '首尔', '新加坡', '曼谷', '吉隆坡', '伦敦', '巴黎', '纽约', '洛杉矶', '悉尼'].map(n => CITY.find(c => c.name === n)).filter(Boolean);
// 没输入时的默认列表：明天可能在外地，国外常去的城市也排在前面
const TOP = { born: HOME, now: [...HOME.slice(0, 8), ...AWAY, ...HOME.slice(8)] };
const norm = t => { const q = simp(t.trim().toLowerCase()); return /^[a-z' ]+$/.test(q) && !CITY.some(c => c.key.includes(q)) ? q.replace(/[' ]/g, '') : q; };
const bare = q => q.length > 2 ? q.replace(/(市|县|区)$/, '') : q;
const isName = (c, q) => c.key.split(',').some(k => k === q || k === bare(q));
function lookup(t) {
  const q = norm(t), b = bare(q), rank = c => isName(c, q) ? 0 : c.key.split(',').some(k => k.startsWith(b)) ? 1 : c.key.includes(b) || (c.sub && ((c.sub + c.name).includes(b) || (b.length > c.name.length && b.endsWith(c.name) && c.sub.includes(b.slice(0, -c.name.length).replace(/[省市]$/, ''))))) ? 2 : 9;
  return ALL.map(c => [rank(c), c]).filter(x => x[0] < 9).sort((x, y) => x[0] - y[0]).slice(0, 12).map(x => x[1]);
}
function combo(id) {
  const inp = $(id), box = $(id + '-list'); let timer, ctl, items = [], on = -1;
  const close = () => { box.hidden = true; inp.setAttribute('aria-expanded', 'false'); on = -1; };
  const choose = c => { city[id] = c; inp.value = c.name; close(); };
  const show = (list, msg) => {
    items = list; on = -1;
    box.innerHTML = list.map((c, i) => `<button type="button" role="option" tabindex="-1" data-i="${i}">${esc(c.name)}${c.sub ? `<small>　${esc(c.sub)}</small>` : ''}</button>`).join('') + (msg ? `<p>${msg}</p>` : '');
    box.hidden = !box.innerHTML; inp.setAttribute('aria-expanded', String(!box.hidden));
  };
  const find = () => {
    const q = inp.value.trim().toLowerCase(); clearTimeout(timer); ctl?.abort();
    const near = q ? lookup(q) : TOP[id];
    show(near, q && !near.length ? '搜索中' : '');
    if (q.length < 2) return;
    timer = setTimeout(async () => {
      ctl = new AbortController();
      try {
        const j = await (await fetch('https://geocoding-api.open-meteo.com/v1/search?count=6&language=zh&name=' + encodeURIComponent(simp(q)), { signal: ctl.signal })).json();
        const far = (j.results || []).filter(r => r.timezone && !(near.length && r.country_code === 'CN') && !near.some(c => Math.abs(c.lat - r.latitude) + Math.abs(c.lon - r.longitude) < .3)).map(r => ({ name: simp(r.name), sub: simp([r.admin1, r.country].filter(Boolean).join('，')), lat: r.latitude, lon: r.longitude, tz: r.timezone }));
        if (document.activeElement === inp) show([...near, ...far], near.length + far.length ? '' : '找不到这个城市，试试英文名称或附近的大城市');
      } catch (e) { if (e.name !== 'AbortError' && !near.length) show([], '城市搜索暂时连不上，请改选附近的大城市'); }
    }, 300);
  };
  inp.addEventListener('input', () => { city[id] = null; find(); });
  inp.addEventListener('focus', () => { if (!city[id]) find(); });
  inp.addEventListener('blur', () => setTimeout(() => {
    if (!city[id] && inp.value.trim()) { const q = inp.value.trim().toLowerCase(), hit = ALL.filter(c => isName(c, norm(q))), c = CITY.find(c => isName(c, norm(q))) || (hit.length === 1 && hit[0]); if (c) { city[id] = c; inp.value = c.name; } }
    close();
  }, 160));
  inp.addEventListener('keydown', e => {
    if (e.key === 'Escape') return close();
    if (box.hidden || !items.length) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); on = (on + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;[...box.querySelectorAll('button')].forEach((b, i) => { b.classList.toggle('on', i === on); if (i === on) b.scrollIntoView({ block: 'nearest' }); }); }
    if (e.key === 'Enter') { e.preventDefault(); choose(items[Math.max(0, on)]); }
  });
  box.addEventListener('mousedown', e => { e.preventDefault(); const b = e.target.closest('button'); if (b) choose(items[+b.dataset.i]); });
}
combo('born'); combo('now');
$('locate').onclick = () => {
  if (!navigator.geolocation) return $('err').textContent = '这个浏览器无法定位，请直接输入城市。';
  $('locate').textContent = '定位中';
  navigator.geolocation.getCurrentPosition(p => {
    city.now = { name: '当前位置', lat: Math.round(p.coords.latitude * 100) / 100, lon: Math.round(p.coords.longitude * 100) / 100, tz: Intl.DateTimeFormat().resolvedOptions().timeZone };
    $('now').value = city.now.name; $('locate').textContent = '明天在当前位置'; $('err').textContent = '';
  }, () => { $('locate').textContent = '明天在当前位置'; $('err').textContent = '没有取得位置，请直接输入城市。'; }, { timeout: 10000 });
};

// 出生日期可填公历或农历；内部一律存公历，农历用三个下拉选单换算过去
const isLunar = () => $('cal-lunar').checked, opt = (v, t) => `<option value="${v}">${t}</option>`;
const lunarDays = ['初一', '初二', '初三', '初四', '初五', '初六', '初七', '初八', '初九', '初十', '十一', '十二', '十三', '十四', '十五', '十六', '十七', '十八', '十九', '二十', '廿一', '廿二', '廿三', '廿四', '廿五', '廿六', '廿七', '廿八', '廿九', '三十'];
const lunarMonth = m => (m < 0 ? '闰' : '') + ['正', '二', '三', '四', '五', '六', '七', '八', '九', '十', '冬', '腊'][Math.abs(m) - 1] + '月';
$('ly').innerHTML = opt('', '年') + Array.from({ length: new Date().getFullYear() - 1900 }, (_, i) => new Date().getFullYear() - i).map(y => opt(y, y + ' 年')).join('');
function lunarOptions(m = $('lm').value, d = $('ld').value) {
  const y = +$('ly').value, ms = y ? LunarYear.fromYear(y).getMonthsInYear() : Array.from({ length: 12 }, (_, i) => ({ getMonth: () => i + 1, getDayCount: () => 30 }));
  $('lm').innerHTML = opt('', '月') + ms.map(x => opt(x.getMonth(), lunarMonth(x.getMonth()))).join('');
  $('lm').value = ms.some(x => x.getMonth() === +m) ? m : '';
  const n = ms.find(x => x.getMonth() === +$('lm').value)?.getDayCount() || 30;
  $('ld').innerHTML = opt('', '日') + lunarDays.slice(0, n).map((t, i) => opt(i + 1, t)).join('');
  $('ld').value = +d >= 1 && +d <= n ? d : '';
}
const toLunar = iso => { const [y, m, d] = iso.split('-').map(Number); return Solar.fromYmd(y, m, d).getLunar(); };
function dateNote() {
  const v = $('date').value, ok = /^\d{4}-/.test(v) && v >= '1901-01-01', l = ok && toLunar(v), [y, m, d] = v.split('-').map(Number);
  $('date').hidden = isLunar(); $('lunar').hidden = !isLunar();
  $('date-note').textContent = !ok ? '' : isLunar() ? `公历是 ${y} 年 ${m} 月 ${d} 日` : `农历是 ${l.getYear()} 年${lunarMonth(l.getMonth())}${lunarDays[l.getDay() - 1]}`;
}
function fillLunar() { const v = $('date').value; if (!v || v < '1901-01-01') return lunarOptions(); const l = toLunar(v); $('ly').value = l.getYear(); lunarOptions(String(l.getMonth()), String(l.getDay())); }
$('lunar').addEventListener('change', () => {
  lunarOptions(); const [y, m, d] = ['ly', 'lm', 'ld'].map(i => +$(i).value);
  $('date').value = y && m && d ? Lunar.fromYmd(y, m, d).getSolar().toYmd() : ''; dateNote();
});
$('date').addEventListener('input', dateNote);
for (const i of ['cal-solar', 'cal-lunar']) $(i).addEventListener('change', () => { if (isLunar()) fillLunar(); dateNote(); });
const FIELDS = ['date', 'time', 'gender', 'wear', 'occ', 'q'], CHECKS = ['notime', 'rev', 'cal-lunar'];
const saveForm = () => store.set('form', { ...Object.fromEntries(FIELDS.map(i => [i, $(i).value])), ...Object.fromEntries(CHECKS.map(i => [i, $(i).checked])), city, spread: spreadKey() });
function loadForm() {
  const f = store.get('form'); if (f) {
    FIELDS.forEach(i => { if (f[i] != null) $(i).value = f[i]; }); CHECKS.forEach(i => { if (f[i] != null) $(i).checked = f[i]; });
    for (const k of ['born', 'now']) if (f.city?.[k]) { city[k] = f.city[k]; $(k).value = city[k].name; }
    if (SPREADS[f.spread]) $('sp-' + f.spread).checked = true;
  }
  fillLunar(); dateNote(); syncForm();
}
$('wipe').onclick = () => { ['form', 'history', 'pass'].forEach(k => { try { localStorage.removeItem('tarot.' + k); } catch { } }); $('form').reset(); city.born = city.now = null; fillLunar(); dateNote(); syncForm(); drawHistory(); };

/* ---------- 天气 ---------- */
async function getWeather(c) {
  const u = `https://api.open-meteo.com/v1/forecast?latitude=${c.lat}&longitude=${c.lon}&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,precipitation_probability_max,wind_speed_10m_max,uv_index_max&timezone=auto&forecast_days=2`;
  const r = await fetch(u, { signal: AbortSignal.timeout(12000) }); if (!r.ok) throw Error(r.status);
  const d = (await r.json()).daily, g = k => d[k][1];
  return { date: g('time'), code: g('weather_code'), max: g('temperature_2m_max'), min: g('temperature_2m_min'), fmax: g('apparent_temperature_max'), fmin: g('apparent_temperature_min'), rain: g('precipitation_probability_max') ?? 0, wind: g('wind_speed_10m_max'), uv: g('uv_index_max') ?? 0 };
}
const localTomorrow = tz => E.addDays(new Date(Date.now() + E.offsetMin(Date.now(), tz) * 60000).toISOString().slice(0, 10), 1);
const sky = c => c === 0 ? '晴朗' : c <= 2 ? '晴时多云' : c === 3 ? '阴天' : c <= 48 ? '有雾' : c <= 57 ? '毛毛雨' : c <= 67 ? '下雨' : c <= 77 ? '下雪' : c <= 82 ? '阵雨' : c <= 86 ? '阵雪' : '雷雨';
const wet = w => w.rain >= 40 || w.code >= 51;

/* ---------- 抽牌 ---------- */
let S = null;
const rnd = n => { const a = new Uint32Array(1), m = Math.floor(2 ** 32 / n) * n; do crypto.getRandomValues(a); while (a[0] >= m); return a[0] % n; };
function view(id) { for (const k of ['home', 'history', 'table', 'result']) $(k).hidden = k !== id; if (id === 'home') { drawHistory(); } scrollTo({ top: 0, behavior: 'instant' }); }
$('form').addEventListener('submit', e => {
  e.preventDefault(); const key = spreadKey(), err = m => { $('err').textContent = m; };
  let profile = null;
  if (key === 'full') {
    const d = $('date').value;
    if (!d || d > today() || d < '1901-01-01') { err('请填写出生日期。'); return $(isLunar() ? 'ly' : 'date').focus(); }
    if (!$('notime').checked && !$('time').value) { err('请填写出生时间，或勾选不知道出生时间。'); return $('time').focus(); }
    for (const k of ['born', 'now']) if (!city[k]) { err(k === 'born' ? '请从列表选择出生城市。' : '请从列表选择明天所在城市。'); return $(k).focus(); }
    profile = { date: d, time: $('notime').checked ? '' : $('time').value, city: city.born, now: city.now, gender: $('gender').value, wear: $('wear').value, occ: $('occ').value };
  }
  err(''); saveForm();
  S = { key, q: $('q').value.trim(), profile, picks: [], rev: $('rev').checked, wx: profile ? getWeather(profile.now).catch(() => null) : Promise.resolve(null) };
  view('table'); $('t-title').textContent = SPREADS[key].n; shuffle(); $('t-title').focus({ preventScroll: true });
});
function shuffle() {
  S.deck = CARDS.map(c => c.id); for (let i = 77; i > 0; i--) { const j = rnd(i + 1);[S.deck[i], S.deck[j]] = [S.deck[j], S.deck[i]]; }
  S.deck = S.deck.map(id => ({ id, rev: S.rev && rnd(2) === 1 })); S.picks = []; S.open = new Set(); S.done = false;
  const d = $('deck'); d.hidden = false;
  d.innerHTML = S.deck.map((_, i) => `<button type="button" data-i="${i}" aria-label="第 ${i + 1} 张牌" style="--i:${i};--x:${rnd(240) - 120}px;--y:${rnd(160) - 80}px;--r:${rnd(120) - 60}deg"></button>`).join('');
  d.classList.remove('mix'); void d.offsetWidth; d.classList.add('mix'); setTimeout(() => d.classList.remove('mix'), 1100);
  drawSlots();
}
function drawSlots() {
  const pos = SPREADS[S.key].pos, n = S.picks.length, full = n === pos.length;
  $('slots').innerHTML = pos.map((p, i) => { const k = S.picks[i]; return `<button type="button" class="slot ${k ? 'full' : i === n ? 'next' : ''} ${S.open.has(i) ? 'open' : ''}" data-i="${i}" ${k ? '' : 'disabled'} aria-label="${p[0]}${k ? S.open.has(i) ? '：' + CARDS[k.id].name + (k.rev ? '逆位' : '正位') : '，点一下翻牌' : '，尚未抽牌'}"><div class="box">${k ? `<div class="flip">${`<div>${S.open.has(i) || full ? Art.card(CARDS[k.id], k.rev) : ''}</div>`}<div>${Art.back}</div></div>` : ''}</div>${p[0]}</button>`; }).join('');
  help();
}
function help() {
  const pos = SPREADS[S.key].pos, n = S.picks.length, full = n === pos.length, all = S.open.size === pos.length;
  $('t-help').textContent = !full ? `${S.q ? `想着“${S.q}”，` : '静下心，'}凭直觉选第 ${n + 1} 张牌：${pos[n][0]}。` : all ? '牌都翻开了。' : '点牌翻开，或一次全部翻开。';
  $('reshuffle').hidden = n > 0; $('auto').hidden = full; $('deck').hidden = full; $('flip').hidden = !full || all; $('read').hidden = !all;
}
function pick(i) {
  if (S.picks.length >= SPREADS[S.key].pos.length || S.picks.some(p => p.i === i)) return;
  S.picks.push({ ...S.deck[i], i }); $('deck').children[i].classList.add('gone'); $('deck').children[i].disabled = true; drawSlots();
  if (S.picks.length === SPREADS[S.key].pos.length) { $('flip').focus({ preventScroll: true }); $('table').scrollIntoView(); }
}
$('deck').onclick = e => { const b = e.target.closest('button'); if (b) pick(+b.dataset.i); };
$('auto').onclick = () => { const left = SPREADS[S.key].pos.length; while (S.picks.length < left) pick(rnd(78)); };
$('reshuffle').onclick = shuffle;
const openCard = i => { S.open.add(i); const el = $('slots').children[i], k = S.picks[i]; el.classList.add('open'); el.setAttribute('aria-label', SPREADS[S.key].pos[i][0] + '：' + CARDS[k.id].name + (k.rev ? '逆位' : '正位')); help(); };
$('slots').onclick = e => { const b = e.target.closest('.slot'); if (b && S.picks.length === SPREADS[S.key].pos.length) openCard(+b.dataset.i); };
$('flip').onclick = () => { S.picks.forEach((_, i) => setTimeout(() => openCard(i), i * 110)); };
$('quit').onclick = () => view('home');
$('read').onclick = async () => {
  if (S.done) return; S.done = true; $('read').textContent = '解读中';
  const w = await S.wx; $('read').textContent = '看解读';
  const rd = { id: Date.now(), key: S.key, q: S.q, cards: S.picks.map(({ id, rev }) => ({ id, rev })), profile: S.profile, wx: w, tomorrow: S.profile ? w?.date || localTomorrow(S.profile.now.tz) : null };
  store.set('history', [rd, ...store.get('history', [])].slice(0, 12)); showReading(rd);
};

/* ---------- 解读 ---------- */
const WD = '日一二三四五六';
const dt = iso => { const [y, m, d] = iso.split('-').map(Number); return { y, m, d, w: WD[new Date(y, m - 1, d).getDay()] }; };
const md = iso => { const x = dt(iso); return `${x.m} 月 ${x.d} 日`; }, ymd = iso => `${dt(iso).y} 年 ${md(iso)}`;
const face = k => CARDS[k.id][k.rev ? 'rev' : 'up'], cname = k => CARDS[k.id].name + (k.rev ? '（逆位）' : '（正位）');
const lum = h => { const v = [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16) / 255).map(x => x <= .03928 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
const inkOn = h => lum(h) > .2 ? '#2a0810' : '#fff8f1';
const bar = (n, v, max = 5, t = v.toFixed(1), c = '') => `<div><span>${n}</span><i style="--w:${v / max * 100}%${c ? ';--c:' + c : ''}"></i><b>${t}</b></div>`;

function dress(p, r, w, k) {
  const feel = w.fmax * .65 + w.fmin * .35, band = [3, 9, 15, 20, 25, 29].findIndex(x => feel < x), b = band < 0 ? 6 : band, occ = p.occ, L = r.lucky;
  const pickC = e => T.color[e][L.seed % 3], main = pickC(L.el), acc = L.second === L.el ? main : pickC(L.second);
  const ok = T.neutral.filter(n => n[2] !== L.avoid && Math.abs(lum(n[1]) - lum(main[1])) > .06), N = i => ok[(L.seed + i) % ok.length];
  const quiet = occ === 'work' || occ === 'formal', n1 = N(0), n2 = N(1), n3 = N(2);
  const cTop = quiet ? n1 : main, cAcc = quiet ? main : acc, cBottom = n2, cOuter = n3;
  const skirt = p.wear === 'f' && occ !== 'sport' && b >= 2 && L.seed % 2 === 0, shorts = b >= 5 && !quiet && !skirt;
  const bottom = skirt ? (b >= 5 ? '轻薄短裙或及膝裙' : '中长裙，冷的话加袜子') : shorts ? (occ === 'sport' ? '运动短裤' : '棉麻短裤') : b <= 1 && occ !== 'sport' ? T.bottom[occ] + '，内搭保暖裤' : b >= 5 ? '轻薄透气长裤' : T.bottom[occ];
  const rain = wet(w), snow = w.code >= 71 && w.code <= 86 && !(w.code >= 80 && w.code <= 82), sun = !rain && w.uv >= 6;
  const boot = snow || (b <= 1 && occ !== 'sport' && !quiet), shoe = snow ? '防滑保暖靴' : rain ? '防水的' + (occ === 'sport' ? '运动鞋' : '鞋款，避开麂皮') : b >= 5 && occ === 'casual' ? '凉鞋或透气休闲鞋' : boot ? '保暖短靴' : T.shoe[occ];
  const scarf = b <= 2 && occ !== 'sport';
  const outer = quiet && b === 3 ? '西装外套或薄风衣' : occ === 'sport' && b <= 3 ? ['保暖机能外套', '防风加绒外套', '防风外套', '轻量风衣'][b] : T.outer[b];
  const list = [outer && ['外层', outer, cOuter], ['上身', T.top[occ][b], cTop], ['下身', bottom, cBottom], ['鞋', shoe, n3], [scarf ? '围巾' : '包包', scarf ? '一条' + cAcc[0] + '围巾' : cAcc[0] + '的包或小配件', cAcc], rain && ['雨具', `降雨概率 ${w.rain}%，带伞`, acc], sun && ['防晒', `紫外线指数 ${Math.round(w.uv)}，帽子加防晒`, acc]].filter(Boolean);
  const tips = [];
  if (w.max - w.min >= 9) tips.push(`日夜温差 ${Math.round(w.max - w.min)} 度，选方便穿脱的层次。`);
  if (w.wind >= 30) tips.push('风大，外层选防风材质，避开宽大的裙摆与帽子。');
  const c = CARDS[k.id]; tips.push(T.suitStyle[c.major ? 'major' : c.suit]); tips.push(`你的金星在${E.SIGNS[r.nat.Venus.sign]}座，适合加入${T.venus[r.nat.Venus.sign]}。`);
  return { main, acc, list, tips, svg: Art.outfit({ ink: '#2a0810', warm: b, outer: !!outer, cOuter: cOuter[1], cTop: cTop[1], cBottom: cBottom[1], cShoe: n3[1], cAcc: cAcc[1], cUmb: acc[1], scarf, rain, sun, shoe: boot ? 'boot' : b >= 5 && occ === 'casual' && !rain ? 'sandal' : 'shoe', bottomKind: skirt ? 'skirt' : shorts ? 'shorts' : 'pants' }) };
}
const wrap = (n, s) => `<p><b>${n}</b>　${s}</p>`;
function forecast(r, dom, k, half) {
  const ms = half ? r.months.slice(0, 6) : r.months.slice(6), i = E.DOM.indexOf(dom), f = face(k);
  const hi = ms.reduce((a, b) => b.score[dom] > a.score[dom] ? b : a), lo = ms.reduce((a, b) => b.score[dom] < a.score[dom] ? b : a);
  const tr = r.transits.filter(t => t.domain === dom && (half ? t.day < 183 : t.day >= 183)), mn = m => `${m.y} 年 ${m.m} 月`;
  const card = CARDS[k.id], suit = T.suitDom[card.major ? 'major' : card.suit][i];
  const out = [['塔罗', `${cname(k)}，${f.kw}。${f[dom]}${suit}${f.tone >= 1 ? T.tone.good : f.tone >= 0 ? T.tone.mid : T.tone.low}${k.rev ? T.rev : ''}`]];
  out.push(half ? ['八字', `最顺的是 ${mn(hi)}，流月${hi.god}：${T.god[hi.god][i]}` + (lo.iso !== hi.iso ? `${mn(lo)}走${lo.god}，分数落到 ${lo.score[dom].toFixed(1)}，是这半年最需要放慢的时候，重大决定尽量避开。` : '')] : ['八字', `流年${r.year.gz}（${r.year.animal}年）对你是${r.year.god}：${T.god[r.year.god][i]}后半年以 ${mn(hi)}较有利，${mn(lo)}走${lo.god}，宜保守。`]);
  const groups = Object.values(tr.reduce((a, t) => { const g = t.planet + t.name; (a[g] ??= { ...t, days: [] }).days.push(ymd(t.date)); return a; }, {})).slice(0, 2);
  out.push(['星象', tr.length ? groups.map(t => `${t.days.join('、')}前后，行运${E.PLANETS[t.planet]}与你的本命${{ career: '太阳', love: '金星', growth: '水星' }[dom]}形成${t.name}：${T.transit[t.planet][dom][t.kind]}`).join('') : T.calm[dom]]);
  // 走势与做法
  const avg = a => a.reduce((s, m) => s + m.score[dom], 0) / a.length, d = avg(ms.slice(3)) - avg(ms.slice(0, 3)), span = half ? ['前三个月', '后三个月'] : ['第七到九个月', '最后三个月'];
  out.push(['走势', `${span[0]}平均 ${avg(ms.slice(0, 3)).toFixed(1)} 分，${span[1]}平均 ${avg(ms.slice(3)).toFixed(1)} 分，` + (d > .3 ? '越往后越顺。前段先准备、练习、铺路，不必因为起步慢而怀疑方向。' : d < -.3 ? '前段比较有力。想推动的事趁早开始，后段留给收尾和调整。' : '前后差不多。与其等待时机，不如维持固定的投入。')]);
  const g = half ? hi.god : r.year.god, e = half ? r.bz.good[0] : r.bz.good[1];
  out.push(['做法', T.act[g][i] + T.elDom[e][i]]);
  return out;
}
/* ---------- 大模型深度解读 ---------- */
const aiBox = () => window.TAROT_API ? `<section class="band paper" id="ai"><h2>深度解读</h2><p id="ai-note">由大模型依你的牌、八字、星盘和天气写成长篇解读。会把这些结果和你的问题传给模型供应商；出生日期、时间和城市不会直接送出，但八字本身可以推回生日。</p><form id="ai-form"><label>通行码<input type="password" id="ai-pass" autocomplete="off" required></label><button class="go" id="ai-go">生成深度解读</button></form><p id="ai-err" role="alert"></p><div id="ai-out"></div></section>` : '';
const rich = s => esc(s).split(/\n{2,}/).map(b => b.split('\n').map(l => l.startsWith('#') ? `<h3>${l.replace(/^#+\s*/, '')}</h3>` : /^[-*] /.test(l) ? `<p class="li">${l.slice(2)}</p>` : l.trim() ? `<p>${l}</p>` : '').join('')).join('').replace(/\*\*(.+?)\*\*/g, '<b>$1</b>');
const AIERR = { passcode: '通行码不对。', locked: '试错太多次，十分钟后再试。', quota: '今天的次数用完了，明天再来。', busy: '正在生成其他解读，稍等一下再按。', model: '模型暂时没有回应，请稍后再试。' };
// 深度解读的写法版本；写了问题却是旧写法的，收起来并提示重新生成
const AIV = 4, saved = rd => rd.aiv !== AIV && (rd.q || rd.profile?.trueSolar || rd.aiv === 0) ? `<p><b>这篇是按旧的八字或旧的写法写的。点“重新生成”，会用同样的牌重写。</b></p><details><summary>看旧内容</summary>${rich(rd.ai)}</details>` : rich(rd.ai);
function bindAI(rd, facts) {
  if (!$('ai')) return; const out = $('ai-out'), err = $('ai-err'), go = $('ai-go');
  $('ai-pass').value = store.get('pass', ''); if (rd.ai) { out.innerHTML = saved(rd); go.textContent = '重新生成'; }
  $('ai-form').addEventListener('submit', async e => {
    e.preventDefault(); if (go.disabled) return; go.disabled = true; go.textContent = '解读中'; err.textContent = ''; out.textContent = '正在把牌和命盘放在一起看，通常要等十几秒才会出现第一段。';
    let text = '', done = false;
    try {
      const r = await fetch(window.TAROT_API.replace(/\/$/, '') + '/reading', { method: 'POST', headers: { 'content-type': 'application/json', 'x-passcode': encodeURIComponent($('ai-pass').value) }, body: JSON.stringify(facts) });
      if (!r.ok) throw Error((await r.json().catch(() => ({}))).error || 'model');
      store.set('pass', $('ai-pass').value);
      const rd1 = r.body.getReader(), dec = new TextDecoder();
      for (;;) { const c = await rd1.read(); if (c.done) break; text += dec.decode(c.value, { stream: true }); out.innerHTML = rich(text); }
      done = true;
    } catch (x) { err.textContent = AIERR[x.message] || (text ? '内容中断了，可以重新生成。' : '连不上解读服务，请稍后再试。'); if (!text) out.innerHTML = rd.ai ? saved(rd) : ''; }
    if (done) { rd.ai = text; rd.aiv = AIV; store.set('history', store.get('history', []).map(x => x.id === rd.id ? { ...x, ai: text, aiv: AIV } : x)); }
    go.disabled = false; go.textContent = '重新生成';
  });
}
const fcard = (k, pos) => ({ 位置: pos, 牌: cname(k), 关键字: face(k).kw });

let plain = '';
function showReading(rd) { rd.key === 'full' ? renderFull(rd) : renderCards(rd); view('result'); }
const ending = `<section class="band end"><h2>留住这次占卜</h2><p>这次结果已存在这台设备，回首页可以再打开。</p><div class="acts"><button type="button" data-a="copy">复制文字</button><button type="button" data-a="print">打印或存成 PDF</button><button type="button" data-a="again">再占卜一次</button></div></section>`;

// 有问题时，结果的第一段就回答它
function askBox(rd, picks, r, day) {
  const info = Answer.parse(rd.q); if (!info) return { info, html: '', text: [] };
  const a = Answer.answer(info, picks, r, day, T);
  return { info, title: a.title, text: [`问：${rd.q}`, a.title, ...a.lines.map(x => x.join('：')), ''], html: `<div class="txt" id="answer"><p class="lead">你问“${esc(rd.q)}”</p><h2>${a.title}</h2>${a.lines.map(x => wrap(...x)).join('')}${window.TAROT_API ? '<p class="note">这一段是按问题的主题、时间和问法套用规则写的。想要针对你的具体情况回答，用下面的“深度解读”。</p>' : ''}</div>` };
}
// 在旧记录上改出生日期，用原来的牌重算
const fixForm = p => { const [y, m, d] = p.date.split('-').map(Number), num = (id, t, v, a, b) => `<label>${t}<input type="number" id="${id}" value="${v}" min="${a}" max="${b}" required></label>`; return `<details class="fix"><summary>八字不对？改生日重算（牌不变）</summary><form id="fix"><label>日期是<select id="fcal"><option value="solar">公历</option><option value="lunar">农历</option><option value="leap">农历闰月</option></select></label><div class="three">${num('fy', '年', y, 1901, new Date().getFullYear())}${num('fm', '月', m, 1, 12)}${num('fd', '日', d, 1, 31)}</div><label>出生时间（不知道就清空）<input type="time" id="ft" value="${esc(p.time)}"></label><button class="go">重算</button><p id="fix-err" role="alert"></p></form></details>`; };
function readFix() {
  const [y, m, d] = ['fy', 'fm', 'fd'].map(i => parseInt($(i).value, 10)), c = $('fcal').value; let iso;
  if (c === 'solar') { const t = new Date(Date.UTC(y, m - 1, d)); iso = t.getUTCMonth() === m - 1 && t.getUTCDate() === d ? t.toISOString().slice(0, 10) : null; }
  else { const x = LunarYear.fromYear(y).getMonthsInYear().find(x => x.getMonth() === (c === 'leap' ? -m : m)); iso = x && d >= 1 && d <= x.getDayCount() ? Lunar.fromYmd(y, x.getMonth(), d).getSolar().toYmd() : null; }
  return iso && iso >= '1901-01-01' && iso <= today() ? iso : null;
}
const lunarText = iso => { const l = toLunar(iso); return ` ${l.getYear()} 年${lunarMonth(l.getMonth())}${lunarDays[l.getDay() - 1]}`; };
function renderFull(rd) {
  const p = rd.profile, k = rd.cards, f0 = face(k[0]), r = E.compute(p, rd.tomorrow, f0.tone, CARDS[k[0].id].name), di = r.di, d = dt(rd.tomorrow), sc = di.score, w = rd.wx;
  const mood = sc.all >= 4 ? '顺风的一天，主动出击' : sc.all >= 3.3 ? '稳中有进，挑重点做' : sc.all >= 2.6 ? '平稳的一天，按节奏走' : '放慢脚步，先照顾自己';
  const ge = E.trad(di.god), notes = [`${di.gz}日，天干对你是${ge}。${T.god[ge][0]}`];
  if (di.chongDay) notes.push('明天日支与你的日支相冲，行程多留缓冲，说话放软。'); else if (di.heDay) notes.push('明天日支与你的日支相合，适合协调、谈合作。');
  if (di.chongYear) notes.push(`明天冲你的生肖（${r.bz.animal}），重要文件多检查一次。`);
  const astro = di.hits.length ? di.hits.map(h => `行运${E.PLANETS[h.t]}与本命${E.PLANETS[h.n]}${h.name}`).join('、') + (di.hits[0].kind === 'hard' ? '，有些张力，先处理最棘手的事。' : '，气氛顺畅，适合开口与表达。') : '行星与你的本命盘没有紧密相位，情绪平稳。';
  const parts = [['工作', 'career'], ['感情', 'love'], ['财运', 'money'], ['精力', 'energy']].map(([n, x]) => [n, sc[x], T.dayPart[x][sc[x] < 2.75 ? 0 : sc[x] < 3.75 ? 1 : 2]]);
  const L = r.lucky, main = T.color[L.el][L.seed % 3], avoid = T.color[L.avoid].map(c => c[0]).join('、');
  const o = w && dress(p, r, w, k[0]), ink = inkOn(main[1]);
  const wxHtml = w ? `<div class="wx"><b>${w.manual ? '' : sky(w.code) + '　'}${Math.round(w.min)} 到 ${Math.round(w.max)}°C</b></div><p>${esc(p.now.name)}${w.manual ? '，依你输入的气温' : `，体感 ${Math.round(w.fmin)} 到 ${Math.round(w.fmax)}°C，降雨概率 ${w.rain}%，最大风速 ${Math.round(w.wind)} km/h，紫外线指数 ${Math.round(w.uv)}`}。</p>`
    : `<p>没有取得天气预报。可以重试，或自己输入明天的气温来生成穿搭。</p><form class="manual" id="mform"><label>最低温 °C<input type="number" id="mmin" min="-40" max="50" required></label><label>最高温 °C<input type="number" id="mmax" min="-40" max="50" required></label><label class="check"><input type="checkbox" id="mrain">会下雨</label><button>生成穿搭</button><button type="button" data-a="retry">重试天气</button></form>`;
  const EC = ['#5d8a58', '#cf3518', '#b9822d', '#8b8791', '#24465c'], bz = r.bz, el = a => a.map(i => E.EL[i]).join('、');
  const signs = Object.entries(r.nat).map(([n, v]) => { const t = T.sign[v.sign]; return [n === 'Asc' ? '上升' : E.PLANETS[n], `${t[0]} ${v.deg}°`, n === 'Sun' ? t[1] : n === 'Moon' ? t[2] + (v.unsure ? '（当天月亮换座，没有出生时间无法确定）' : '') : n === 'Asc' ? t[3] : { Mercury: '思考与沟通', Venus: '喜好与爱情', Mars: '行动与冲劲', Jupiter: '扩张与好运', Saturn: '责任与课题' }[n]]; });
  const doms = E.DOM.map((dom, i) => ({ dom, a: k[1 + i], b: k[4 + i], ta: forecast(r, dom, k[1 + i], true), tb: forecast(r, dom, k[4 + i], false) }));
  const best = a => r.months.reduce((x, y) => y.score[a] > x.score[a] ? y : x), worst = a => r.months.reduce((x, y) => y.score[a] < x.score[a] ? y : x);
  const part = (t, c, tx) => `<div class="part"><div>${Art.card(CARDS[c.id], c.rev)}</div><div class="sub"><h3>${t}</h3>${tx.map(x => wrap(...x)).join('')}</div></div>`;
  const info = Answer.parse(rd.q), di3 = info && E.DOM.indexOf(info.dom), at = (i, pos) => ({ pos, name: cname(k[i]), face: face(k[i]) });
  const picks = !info ? [] : info.frame === 'day' ? [at(0, '这张牌')] : info.frame === 'half' ? [at(1 + di3, '半年内')] : info.frame === 'year' ? [at(4 + di3, '一年内')] : info.month ? [r.months.findIndex(m => m.m === info.month) < 6 ? at(1 + di3, '半年内') : at(4 + di3, '一年内')] : [at(1 + di3, '半年内'), at(4 + di3, '一年内')];
  const ask = askBox(rd, picks, r, di);
  const dayHtml = `<section class="band day"><div class="card">${Art.card(CARDS[k[0].id], k[0].rev)}</div><div class="txt"><p class="pos">${d.y} 年 ${d.m} 月 ${d.d} 日，星期${d.w}　农历${di.lunar}${di.jieqi ? '　' + di.jieqi : ''}</p><h2>${mood}</h2>
<p class="lead">${cname(k[0])}：${f0.day}</p>
<div class="bars">${bar('整体', sc.all)}${bar('工作', sc.career)}${bar('感情', sc.love)}${bar('财运', sc.money)}${bar('精力', sc.energy)}</div>
${wrap('八字', notes.join('') + T.act[ge][0])}${wrap('星象', `${astro}月亮走到${E.SIGNS[di.moon.sign]}座。`)}
<p class="facts"><span><b>宜</b>${di.yi.join('、')}</span><span><b>忌</b>${di.ji.join('、')}</span></p></div></section>
<section class="band" id="parts"><h2>明天各方面怎么过</h2><div class="pair">${parts.map(x => `<div class="sub"><h3>${x[0]}　${x[1].toFixed(1)}</h3><p>${x[2]}</p></div>`).join('')}</div></section>`;
  const wearHtml = `<section class="band" id="wear-band" style="background:${main[1]};color:${ink}"><div class="lucky"><div class="txt"><h2>明天的幸运色<span>${main[0]}</span></h2><p>你的喜用五行是${el(bz.good)}，明天以${E.EL[L.el]}最能帮上忙。少用${E.EL[L.avoid]}系的${avoid}。</p><p class="facts"><span><b>幸运数字</b>${L.nums.join('、')}</span><span><b>方位</b>${L.dir}</span><span><b>时段</b>${L.hours.map(h => h.t).join('、')}</span></p>${wxHtml}</div>
${o ? `<div class="outfit">${o.svg}</div>` : ''}</div>${o ? `<dl class="wearlist">${o.list.map(x => `<div><i style="background:${x[2][1]}"></i><span><dt>${x[0]}，${x[2][0]}</dt><dd>${x[1]}</dd></span></div>`).join('')}</dl><div class="sub">${o.tips.map(t => `<p>${t}</p>`).join('')}</div>` : ''}</section>`;
  const chartHtml = `<section class="band paper"><h2>你的八字与星盘</h2><div class="chart"><div class="txt"><div class="pillars ${bz.pillars.length === 3 ? 'p3' : ''}">${bz.pillars.map((x, i) => `<div class="${i === 2 ? 'me' : ''}">${'年月日时'[i]}柱<b>${x[0]}<br>${x[1]}</b>${bz.gods[i]}</div>`).join('')}</div>
${r.b.timeKnown ? `<p>按出生地钟表时间 ${pad(r.b.h)}:${pad(r.b.mi)} 排盘，公历 ${r.b.y} 年 ${r.b.m} 月 ${r.b.d} 日，农历${lunarText(p.date)}${r.b.dst ? `，当时是夏令时，已扣掉 ${r.b.dst} 分钟` : ''}。</p>` : ''}${fixForm(p)}<p>日主${bz.day}${E.EL[bz.me]}，${T.day[bz.day]}</p><div class="bars">${bz.pct.map((v, i) => bar(E.EL[i], v, Math.max(...bz.pct), Math.round(v) + '%', EC[i])).join('')}</div>
<p>身${bz.strong ? '强' : '弱'}，喜用${el(bz.good)}。${bz.luck ? `目前大运${bz.luck.gz}（${bz.luck.from}–${bz.luck.to} 年），主题是${bz.luck.god}。` : p.gender ? '' : '选择性别后可以推算大运。'}</p><p class="note">喜用以五行强弱的扶抑法简化推算${r.b.dst ? '；出生时正值夏令时间，已换回标准时间' : ''}。</p></div>
<ul class="planets">${signs.map(x => `<li><b>${x[0]}</b><span>${x[1]}</span><span>${x[2]}</span></li>`).join('')}</ul></div></section>`;
  const domHtml = ({ dom, a, b, ta, tb }) => { const hi = best(dom), lo = worst(dom); return `<section class="band dom"><h2>${DOMN[dom]}：${hi.m} 月最旺，${lo.m} 月保守</h2><div class="months" role="img" aria-label="${DOMN[dom]}十二个月运势，${r.months.map(m => m.m + '月' + m.score[dom]).join('，')}">${r.months.map(m => `<div class="${m === hi ? 'hi' : m === lo ? 'lo' : ''}">${m.score[dom].toFixed(1)}<i style="--v:${m.score[dom]}"></i><span>${m.m}<em>月</em></span></div>`).join('')}</div><div class="pair">${part('半年内', a, ta)}${part('一年内', b, tb)}</div></section>`; };
  const yearHtml = `<section class="band paper txt"><h2>一年里要留意的日子</h2>${wrap('水星逆行', r.retro.map(x => `${ymd(x[0])} 至 ${md(x[1])}`).join('；') + '。签约、购买电子产品和重要消息多确认一次。')}${E.DOM.map(x => wrap(DOMN[x] + '把握', `${best(x).y} 年 ${best(x).m} 月，${T.god[best(x).god][E.DOM.indexOf(x)]}`)).join('')}</section>`;
  const first = info && doms.find(x => x.dom === info.dom), rest = doms.filter(x => x !== first).map(domHtml).join('');
  // 问了问题：先回答，再放相关主题，明天的运势往后排
  $('result').innerHTML = info
    ? `<section class="band">${ask.html}</section>${aiBox()}${info.frame === 'day' ? dayHtml + wearHtml + domHtml(first) : domHtml(first) + dayHtml + wearHtml}${rest}${chartHtml}${yearHtml}${ending}`
    : dayHtml + aiBox() + wearHtml + chartHtml + rest + yearHtml + ending;
  plain = [...ask.text, `明日塔罗 ${ymd(rd.tomorrow)}`, mood, `${cname(k[0])}：${f0.day}`, `整体 ${sc.all}／工作 ${sc.career}／感情 ${sc.love}／财运 ${sc.money}／精力 ${sc.energy}`, ...parts.map(x => `${x[0]}：${x[2]}`), `幸运色 ${main[0]}，数字 ${L.nums.join('、')}，方位 ${L.dir}`, ...(o ? ['', '穿搭', ...o.list.map(x => `${x[0]}（${x[2][0]}）：${x[1]}`)] : []), ...doms.flatMap(x => ['', `${DOMN[x.dom]} 半年`, ...x.ta.map(t => t.join('：')), `${DOMN[x.dom]} 一年`, ...x.tb.map(t => t.join('：'))])].join('\n');
  bindAI(rd, {
    type: 'full', question: rd.q, 占卜日期: isoOf(rd.id), 明日日期: rd.tomorrow, cards: k.map((c, i) => fcard(c, SPREADS.full.pos[i][0])),
    明日: { 日柱: di.gz, 农历: di.lunar, 十神: di.god, 与日支相冲: di.chongDay, 与日支相合: di.heDay, 冲生肖: di.chongYear, 宜: di.yi, 忌: di.ji, 评分满分5: sc, 行运: astro, 月亮星座: E.SIGNS[di.moon.sign] },
    幸运: { 颜色: main[0], 避开: avoid, 数字: L.nums, 方位: L.dir, 时段: L.hours.map(h => h.t) },
    天气: w ? { 天况: w.manual ? '用户输入' : sky(w.code), 最低: w.min, 最高: w.max, 体感最低: w.fmin, 体感最高: w.fmax, 降雨概率: w.rain, 风速: w.wind, 紫外线: w.uv } : null,
    穿搭: o ? o.list.map(x => `${x[0]}（${x[2][0]}）${x[1]}`) : null,
    八字: { 四柱: bz.pillars, 十神: bz.gods, 五行百分比: Object.fromEntries(bz.pct.map((v, i) => [E.EL[i], Math.round(v)])), 强弱: bz.strong ? '身强' : '身弱', 喜用: el(bz.good), 大运: bz.luck && { 干支: bz.luck.gz, 十神: bz.luck.god }, 流年: r.year },
    星盘: signs.map(x => `${x[0]}${x[1]}`), 逐月评分: r.months.map(m => ({ 月: `${m.y}-${pad(m.m)}`, 流月: m.gz, 十神: m.god, 事业: m.score.career, 感情: m.score.love, 发展: m.score.growth })),
    重要行运: r.transits.map(t => `${t.date} ${E.PLANETS[t.planet]}与本命${{ career: '太阳', love: '金星', growth: '水星' }[t.domain]}${t.name}（${DOMN[t.domain]}）`), 水星逆行: r.retro
  });
  const redo = nw => { rd.wx = nw; if (nw.date) rd.tomorrow = nw.date; const h = store.get('history', []); store.set('history', h.map(x => x.id === rd.id ? rd : x)); renderFull(rd); $('wear-band').scrollIntoView(); };
  $('fix').addEventListener('submit', e => {
    e.preventDefault(); const iso = readFix(); if (!iso) { $('fix-err').textContent = '没有这一天，请检查年月日，或是不是闰月。'; return; }
    rd.profile = { ...p, date: iso, time: $('ft').value }; delete rd.profile.trueSolar; if (rd.ai) rd.aiv = 0;
    store.set('history', store.get('history', []).map(x => x.id === rd.id ? rd : x));
    $('date').value = iso; $('time').value = rd.profile.time; $('notime').checked = !rd.profile.time; fillLunar(); dateNote(); syncForm(); saveForm();
    renderFull(rd); document.querySelector('.chart').scrollIntoView({ block: 'start' });
  });
  $('mform')?.addEventListener('submit', e => { e.preventDefault(); const a = parseFloat($('mmin').value), b = parseFloat($('mmax').value); if (Number.isNaN(a + b)) return; const lo = Math.min(a, b), hi = Math.max(a, b), rn = $('mrain').checked; redo({ manual: true, code: rn ? 61 : 1, min: lo, max: hi, fmin: lo, fmax: hi, rain: rn ? 80 : 0, wind: 10, uv: 3 }); });
  $('result').querySelector('[data-a=retry]')?.addEventListener('click', async e => { e.target.textContent = '查询中'; try { redo(await getWeather(p.now)); } catch { e.target.textContent = '还是连不上，再试一次'; } });
}
function renderCards(rd) {
  const pos = SPREADS[rd.key].pos, k = rd.cards, tone = k.reduce((s, c) => s + face(c).tone, 0) / k.length, cs = k.map(c => CARDS[c.id]), maj = cs.filter(c => c.major).length, rv = k.filter(c => c.rev).length;
  const cnt = {}; cs.forEach(c => { if (c.suit) cnt[c.suit] = (cnt[c.suit] || 0) + 1; }); const top = Object.entries(cnt).sort((a, b) => b[1] - a[1])[0];
  const head = tone >= .8 ? '牌面明亮，可以放心往前' : tone >= 0 ? '大致顺利，留意细节' : tone >= -.8 ? '有阻力，但还有调整空间' : '先停下来整理，再决定下一步';
  const sum = [];
  if (k.length > 1) {
    if (maj * 2 >= k.length) sum.push('大阿尔克那占了多数，这是影响较长远的课题，不只是眼前的小事。');
    if (top && top[1] >= 2) sum.push({ wand: '权杖最多：关键在行动与热情。', cup: '圣杯最多：关键在感受与关系。', sword: '宝剑最多：关键在想法与沟通。', pent: '钱币最多：关键在现实条件与资源。' }[top[0]]);
    if (rv * 2 > k.length) sum.push('逆位偏多，力量多半卡在内在，先调整自己的步调。');
    const last = k[k.length - 1]; sum.push(`走向落在${cname(last)}：${face(last).day}`);
  }
  const at = i => ({ pos: pos[i][0], name: cname(k[i]), face: face(k[i]) }), info = Answer.parse(rd.q);
  const ask = askBox(rd, !info ? [] : rd.key === 'one' ? [at(0)] : rd.key === 'three' ? [at(1), at(2)] : [at(0), at(1), at(5), at(9)], null, null);
  const doms = info ? (info.topic ? [[DOMN[info.dom], info.dom]] : []) : [['事业', 'career'], ['感情', 'love'], ['成长', 'growth']];
  $('result').innerHTML = `${info ? `<section class="band">${ask.html}</section>${aiBox()}` : ''}<section class="band"><div class="txt"><h2>${info ? '每张牌怎么说' : head}</h2>${sum.map(s => `<p>${s}</p>`).join('')}</div><div class="cards">${k.map((c, i) => { const f = face(c); return `<div class="part"><div>${Art.card(CARDS[c.id], c.rev)}</div><div class="sub"><p class="pos">${pos[i][0]}，${pos[i][1]}</p><h3>${cname(c)}</h3><p><b>${f.kw}</b></p><p>${f.day}${k.length <= 3 ? (f.tone >= 1 ? T.tone.good : f.tone >= 0 ? T.tone.mid : T.tone.low) + (c.rev ? T.rev : '') : ''}</p>${k.length <= 3 || info ? doms.map(x => wrap(x[0], f[x[1]])).join('') : ''}</div></div>`; }).join('')}</div></section>${info ? '' : aiBox()}${ending}`;
  bindAI(rd, { type: SPREADS[rd.key].n, question: rd.q, 占卜日期: isoOf(rd.id), cards: k.map((c, i) => fcard(c, `${pos[i][0]}：${pos[i][1]}`)) });
  plain = [...ask.text, `明日塔罗，${SPREADS[rd.key].n}`, !info && head, ...sum, ...k.map((c, i) => `${pos[i][0]}：${cname(c)}，${face(c).kw}。${face(c).day}`)].filter(Boolean).join('\n');
}
$('result').addEventListener('click', async e => {
  const a = e.target.dataset?.a;
  if (a === 'print') print();
  if (a === 'again') view('home');
  if (a === 'copy') { try { await navigator.clipboard.writeText(plain); e.target.textContent = '已复制'; } catch { e.target.textContent = '无法复制'; } setTimeout(() => { e.target.textContent = '复制文字'; }, 1800); }
});
function drawHistory() {
  const h = store.get('history', []); $('history').hidden = !h.length || $('home').hidden;
  $('hist').innerHTML = h.map((r, i) => { const d = new Date(r.id); return `<button type="button" data-i="${i}"><b>${SPREADS[r.key].n}，${d.getMonth() + 1}/${d.getDate()} ${pad(d.getHours())}:${pad(d.getMinutes())}</b>${esc(r.q) || cname(r.cards[0])}</button>`; }).join('');
}
$('hist').onclick = e => { const b = e.target.closest('button'); if (b) showReading(store.get('history', [])[+b.dataset.i]); };
loadForm(); drawHistory();
}
