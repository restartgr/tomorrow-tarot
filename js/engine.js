// 計算層：時區、星盤、八字、每日與每月運勢。純函式，不碰畫面。
(function (root) {
  const node = typeof module !== 'undefined' && module.exports;
  const L = node ? require('../vendor/lunar.js') : root;
  const A = node ? require('../vendor/astronomy.browser.min.js') : root.Astronomy;

  /* ---------- 時區 ---------- */
  function offsetMin(utcMs, tz) {
    const p = {};
    new Intl.DateTimeFormat('en-US', { timeZone: tz, hourCycle: 'h23', year: 'numeric', month: 'numeric', day: 'numeric', hour: 'numeric', minute: 'numeric', second: 'numeric' })
      .formatToParts(new Date(utcMs)).forEach(x => { p[x.type] = +x.value; });
    return Math.round((Date.UTC(p.year, p.month - 1, p.day, p.hour, p.minute, p.second) - Math.floor(utcMs / 1000) * 1000) / 60000);
  }
  function localToUtc(y, m, d, h, mi, tz) {
    const wall = Date.UTC(y, m - 1, d, h, mi);
    let t = wall;
    for (let i = 0; i < 3; i++) t = wall - offsetMin(t, tz) * 60000;
    return t;
  }
  // 出生當下是否為夏令時：與當年一月、七月的較小時差相比
  function dstMin(utcMs, y, tz) {
    const std = Math.min(offsetMin(Date.UTC(y, 0, 5), tz), offsetMin(Date.UTC(y, 6, 5), tz));
    return Math.max(0, offsetMin(utcMs, tz) - std);
  }
  const addDays = (iso, n) => { const [y, m, d] = iso.split('-').map(Number); return new Date(Date.UTC(y, m - 1, d + n)).toISOString().slice(0, 10); };
  function addMonths(iso, n) {
    const [y, m, d] = iso.split('-').map(Number), last = new Date(Date.UTC(y, m + n, 0)).getUTCDate();
    return new Date(Date.UTC(y, m - 1 + n, Math.min(d, last))).toISOString().slice(0, 10);
  }
  const noon = iso => Date.parse(iso + 'T04:00:00Z'); // 東亞中午，日級精度足夠

  /* ---------- 星盤 ---------- */
  const SIGNS = ['牡羊', '金牛', '雙子', '巨蟹', '獅子', '處女', '天秤', '天蠍', '射手', '摩羯', '水瓶', '雙魚'];
  const PLANETS = { Sun: '太陽', Moon: '月亮', Mercury: '水星', Venus: '金星', Mars: '火星', Jupiter: '木星', Saturn: '土星' };
  const norm = x => ((x % 360) + 360) % 360;
  function lon(body, ms) {
    const t = new Date(ms);
    if (body === 'Sun') return A.SunPosition(t).elon;
    if (body === 'Moon') return norm(A.EclipticGeoMoon(t).lon);
    return A.Ecliptic(A.GeoVector(body, t, true)).elon;
  }
  function ascendant(ms, lat, lng) {
    const r = Math.PI / 180, e = 23.4393 * r, th = norm(A.SiderealTime(new Date(ms)) * 15 + lng) * r;
    return norm(Math.atan2(Math.cos(th), -(Math.sin(th) * Math.cos(e) + Math.tan(lat * r) * Math.sin(e))) / r);
  }
  const place = x => ({ lon: x, sign: Math.floor(x / 30), deg: Math.floor(x % 30) });
  function natal(b) {
    const ms = b.utc, out = {};
    for (const k in PLANETS) out[k] = place(lon(k, ms));
    if (b.timeKnown && Math.abs(b.lat) < 66) out.Asc = place(ascendant(ms, b.lat, b.lon));
    // 不知道時間時，月亮當天可能換座
    if (!b.timeKnown) out.Moon.unsure = Math.floor(lon('Moon', ms - 432e5) / 30) !== Math.floor(lon('Moon', ms + 432e5) / 30);
    return out;
  }
  const ASPECTS = [[0, '合相', 'conj'], [60, '六分相', 'soft'], [90, '四分相', 'hard'], [120, '三分相', 'soft'], [180, '對分相', 'hard']];
  const sep = (a, b) => { const d = norm(a - b); return d > 180 ? 360 - d : d; };
  function aspect(a, b, orb) {
    for (const [deg, name, kind] of ASPECTS) { const o = Math.abs(sep(a, b) - deg); if (o <= orb) return { name, kind, orb: o }; }
    return null;
  }
  const TARGET = { career: 'Sun', love: 'Venus', growth: 'Mercury' };
  function transits(nat, start) {
    // 往後一年逐日掃描木星、土星與本命點的相位，取每段最準的一天
    const days = 366, res = [], sky = { Jupiter: [], Saturn: [], Mercury: [] };
    for (let i = 0; i < days; i++) for (const p in sky) sky[p].push(lon(p, noon(addDays(start, i))));
    for (const p of ['Jupiter', 'Saturn']) for (const dom in TARGET) for (const [deg, name, kind] of ASPECTS) {
      const o = sky[p].map(x => Math.abs(sep(x, nat[TARGET[dom]].lon) - deg));
      for (let i = 0; i < days; i++) if (o[i] < 1 && (i === 0 || o[i] <= o[i - 1]) && (i === days - 1 || o[i] < o[i + 1]))
        res.push({ planet: p, domain: dom, name, kind, day: i, date: addDays(start, i) });
    }
    const retro = []; let s = null;
    for (let i = 1; i < days; i++) {
      let d = sky.Mercury[i] - sky.Mercury[i - 1]; if (d > 180) d -= 360; if (d < -180) d += 360;
      if (d < 0 && s === null) s = i - 1;
      if ((d >= 0 || i === days - 1) && s !== null) { retro.push([addDays(start, s), addDays(start, i - 1)]); s = null; }
    }
    return { list: res.sort((a, b) => a.day - b.day), retro, sky };
  }

  /* ---------- 八字 ---------- */
  const GAN = '甲乙丙丁戊己庚辛壬癸', ZHI = '子丑寅卯辰巳午未申酉戌亥', EL = '木火土金水';
  const ANIMAL = '鼠牛虎兔龍蛇馬羊猴雞狗豬';
  const ganEl = g => GAN.indexOf(g) >> 1;
  const zhiEl = z => [4, 2, 0, 0, 2, 1, 1, 2, 3, 3, 2, 4][ZHI.indexOf(z)];
  const HIDE = { 子: '癸', 丑: '己癸辛', 寅: '甲丙戊', 卯: '乙', 辰: '戊乙癸', 巳: '丙庚戊', 午: '丁己', 未: '己丁乙', 申: '庚壬戊', 酉: '辛', 戌: '戊辛丁', 亥: '壬甲' };
  const W = [[1], [.7, .3], [.6, .25, .15]];
  function tenGod(day, g) {
    const rel = (ganEl(g) - ganEl(day) + 5) % 5, same = (GAN.indexOf(g) - GAN.indexOf(day)) % 2 === 0;
    return [['比肩', '劫財'], ['食神', '傷官'], ['偏財', '正財'], ['七殺', '正官'], ['偏印', '正印']][rel][same ? 0 : 1];
  }
  const solarAt = ms => { const d = new Date(ms); return L.Solar.fromYmdHms(d.getUTCFullYear(), d.getUTCMonth() + 1, d.getUTCDate(), d.getUTCHours(), d.getUTCMinutes(), d.getUTCSeconds()); };
  function bazi(b) {
    // 年柱、月柱看節氣（曆法庫以東八區為準）；日柱、時柱看出生地時間
    const ym = solarAt(b.utc + 288e5).getLunar().getEightChar();
    let local = Date.UTC(b.y, b.m - 1, b.d, b.h, b.mi) - b.dst * 60000;
    if (b.trueSolar && b.timeKnown) {
      const t = new Date(b.utc), eq = A.Equator('Sun', t, new A.Observer(0, 0, 0), true, true).ra;
      const gmst = A.SiderealTime(t), ut = (b.utc % 864e5) / 36e5;
      const sun = ((gmst + b.lon / 15 - eq + 12) % 24 + 24) % 24;      // 視太陽時（小時）
      const mean = ((ut + b.lon / 15) % 24 + 24) % 24;
      let eot = sun - mean; if (eot > 12) eot -= 24; if (eot < -12) eot += 24;
      local = b.utc + b.lon * 240000 + eot * 36e5;
    }
    const dh = solarAt(local).getLunar().getEightChar();
    const pillars = [ym.getYear(), ym.getMonth(), dh.getDay()];
    if (b.timeKnown) pillars.push(dh.getTime());
    const day = pillars[2][0], s = [0, 0, 0, 0, 0];
    pillars.forEach((p, i) => {
      s[ganEl(p[0])] += 1;
      const hs = [...HIDE[p[1]]]; hs.forEach((g, j) => { s[ganEl(g)] += W[hs.length - 1][j] * (i === 1 ? 2.2 : 1.1); });
    });
    const total = s.reduce((a, c) => a + c), pct = s.map(x => x / total * 100), me = ganEl(day);
    const support = pct[me] + pct[(me + 4) % 5], strong = support >= 48;
    const good = strong ? [(me + 1) % 5, (me + 2) % 5, (me + 3) % 5] : [(me + 4) % 5, me];
    good.sort((x, y) => pct[x] - pct[y]);
    const bad = [0, 1, 2, 3, 4].filter(x => !good.includes(x)).sort((x, y) => pct[y] - pct[x]);
    let luck = null;
    if (b.gender) {
      const now = new Date().getUTCFullYear();
      const d = ym.getYun(b.gender === 'm' ? 1 : 0).getDaYun().find(x => x.getGanZhi() && now >= x.getStartYear() && now <= x.getEndYear());
      if (d) luck = { gz: d.getGanZhi(), from: d.getStartYear(), to: d.getEndYear(), god: tenGod(day, d.getGanZhi()[0]) };
    }
    return { pillars, day, me, pct, support, strong, good, bad, luck, animal: ANIMAL[ZHI.indexOf(pillars[0][1])], localMs: local,
      gods: pillars.map((p, i) => i === 2 ? '日主' : tenGod(day, p[0])) };
  }
  const CHONG = (a, b) => Math.abs(ZHI.indexOf(a) - ZHI.indexOf(b)) === 6;
  const HE = (a, b) => (ZHI.indexOf(a) + ZHI.indexOf(b)) % 12 === 1;

  const TRAD = {};
  '进進|动動|门門|仓倉|补補|开開|种種|马馬|灶竈|扫掃|桥橋|订訂|盟盟|纳納|采采|车車|会會|亲親|机機|盖蓋|丧喪|坟墳|竖豎|殓殮|启啟|财財|鱼魚|渔漁|饰飾|坏壞|诸諸|宜宜|养養|厕廁|庙廟|产產|针針|绘繪|谢謝|货貨|词詞|讼訟|猎獵|斋齋|学學|帐帳|问問|挂掛|匾匾|结結|网網|经經|络絡|笄笄|医醫|寿壽|筑築|柱柱|习習|艺藝|归歸|宁寧|岫岫|断斷|蚁蟻|雇僱|佣傭|无無|馀餘|涂塗|册冊|礼禮|择擇|腊臘|闰閏|龙龍|鸡雞|猪豬|伤傷|杀殺|体體|头頭|书書|发髮|裁裁|伐伐|设設|垣垣|碓碓|割割|船船|出出|畲畲'.split('|').forEach(x => { TRAD[x[0]] = x[1]; });
  const trad = s => [...s].map(c => TRAD[c] || c).join('');

  function dayInfo(iso, bz) {
    const [y, m, d] = iso.split('-').map(Number), lu = L.Solar.fromYmdHms(y, m, d, 12, 0, 0).getLunar(), gz = lu.getDayInGanZhi();
    const common = ['嫁娶', '開市', '出行', '祭祀', '祈福', '入宅', '移徙', '交易', '立券', '納財', '會親友', '理髮', '裁衣', '沐浴', '掃舍', '入學', '求醫', '習藝', '安床', '訂盟', '求嗣', '修造', '動土', '栽種', '解除'];
    const pick = a => { const t = a.map(trad), c = t.filter(x => common.includes(x)); return (c.length ? c : t).slice(0, 5); };
    const out = { iso, gz, lunar: trad(lu.getMonthInChinese() + '月' + lu.getDayInChinese()), yi: pick(lu.getDayYi()), ji: pick(lu.getDayJi()), jieqi: trad(lu.getJieQi() || '') };
    if (bz) {
      out.god = tenGod(bz.day, gz[0]);
      out.chongDay = CHONG(gz[1], bz.pillars[2][1]); out.heDay = HE(gz[1], bz.pillars[2][1]);
      out.chongYear = CHONG(gz[1], bz.pillars[0][1]);
    }
    return out;
  }

  /* ---------- 評分 ---------- */
  const GOD_W = {
    比肩: [0, -.3, .5], 劫財: [-.5, -.7, .3], 食神: [.3, .7, .8], 傷官: [-.2, -.2, 1], 偏財: [.7, .5, 0], 正財: [.8, .6, -.1],
    七殺: [.3, -.2, .3], 正官: [1, .3, 0], 偏印: [0, -.4, .9], 正印: [.5, .2, 1]
  };
  const DOM = ['career', 'love', 'growth'];
  const clamp = (x, a, b) => Math.min(b, Math.max(a, x));
  function godScore(god, i, gender) {
    let v = GOD_W[god][i];
    if (i === 1 && gender === 'm' && /財$/.test(god) && god !== '劫財') v += .3;
    if (i === 1 && gender === 'f' && (god === '正官' || god === '七殺')) v += .4;
    return v;
  }
  function months(b, bz, nat, tr, start) {
    return Array.from({ length: 12 }, (_, k) => {
      const iso = addMonths(start, k), [y, m, d] = iso.split('-').map(Number);
      const gz = L.Solar.fromYmdHms(y, m, d, 12, 0, 0).getLunar().getMonthInGanZhiExact(), god = tenGod(bz.day, gz[0]), main = tenGod(bz.day, HIDE[gz[1]][0]);
      const day = Math.min(365, Math.round((noon(iso) - noon(start)) / 864e5)), score = {};
      DOM.forEach((dom, i) => {
        let v = 3 + godScore(god, i, b.gender) * .9 + godScore(main, i, b.gender) * .5;
        v += (bz.good.includes(ganEl(gz[0])) ? .35 : -.35) + (bz.good.includes(zhiEl(gz[1])) ? .35 : -.35);
        if (CHONG(gz[1], bz.pillars[2][1])) v -= i === 1 ? .7 : .35;
        for (const p of ['Jupiter', 'Saturn']) {
          const a = aspect(tr.sky[p][day], nat[TARGET[dom]].lon, 5);
          if (a) v += (p === 'Jupiter' ? (a.kind === 'hard' ? .2 : .9) : (a.kind === 'soft' ? .4 : -.6)) * (1 - a.orb / 7);
        }
        score[dom] = Math.round(clamp(v, 1, 5) * 10) / 10;
      });
      return { iso, y, m, gz, god, score };
    });
  }
  function tomorrow(b, bz, nat, iso, tone) {
    const di = dayInfo(iso, bz), fav = [ganEl(di.gz[0]), zhiEl(di.gz[1])].reduce((a, e) => a + (bz.good.includes(e) ? .3 : -.3), 0);
    const hits = [];
    [['Moon', 4], ['Sun', 2], ['Mercury', 2], ['Venus', 2], ['Mars', 2]].forEach(([p, orb]) => {
      const x = lon(p, noon(iso));
      ['Sun', 'Moon', 'Mercury', 'Venus', 'Mars'].forEach(n => {
        if (n === 'Moon' && !b.timeKnown) return;
        const a = aspect(x, nat[n].lon, orb); if (a) hits.push({ t: p, n, ...a });
      });
    });
    hits.sort((a, c) => a.orb - c.orb);
    const asp = names => clamp(hits.filter(h => names.includes(h.n)).reduce((s, h) => s + (h.kind === 'hard' ? -.35 : h.kind === 'soft' ? .4 : .2), 0), -.8, .8);
    const clash = (di.chongDay ? -.5 : 0) + (di.chongYear ? -.25 : 0) + (di.heDay ? .4 : 0), base = 3.1 + tone * .4 + fav * .5 + clash, g = di.god;
    const r = v => Math.round(clamp(v, 1, 5) * 2) / 2;
    const s = {
      career: r(base + godScore(g, 0) * .7 + asp(['Sun', 'Mercury'])), love: r(base + godScore(g, 1, b.gender) * .7 + asp(['Venus', 'Moon'])),
      money: r(base + ({ 正財: .8, 偏財: .9, 食神: .4, 劫財: -.9, 比肩: -.3 }[g] || 0)), energy: r(base + ({ 正印: .6, 比肩: .4, 七殺: -.6, 傷官: -.2 }[g] || 0) + asp(['Mars', 'Sun']))
    };
    s.all = r((s.career + s.love + s.money + s.energy) / 4);
    return { ...di, hits: hits.slice(0, 3), score: s, moon: place(lon('Moon', noon(iso))) };
  }
  const hash = s => { let h = 2166136261; for (const c of s) h = Math.imul(h ^ c.codePointAt(0), 16777619); return h >>> 0; };
  function lucky(bz, di, cardName) {
    // 喜用五行中，與明日干支相合者優先
    const today = [ganEl(di.gz[0]), zhiEl(di.gz[1])];
    const rank = bz.good.map((e, i) => [e, 2 - i * .5 + (today.includes(e) ? .8 : 0) + (today.includes((e + 4) % 5) ? .4 : 0)]).sort((a, b) => b[1] - a[1]);
    const el = rank[0][0], second = rank[1][0], avoid = bz.bad[0], h = hash(di.iso + di.gz + cardName);
    const he = ZHI[(13 - ZHI.indexOf(bz.pillars[2][1])) % 12], own = [[2, 3], [5, 6], [1, 4], [8, 9], [11, 0]][el].map(i => ZHI[i]);
    const dayHours = z => { const i = ZHI.indexOf(z), a = (i * 2 + 23) % 24; return { z, a, t: String(a).padStart(2, '0') + ':00–' + String((a + 2) % 24).padStart(2, '0') + ':00' }; };
    const hrs = [...new Set([he, ...own, ZHI[7], ZHI[4]])].map(dayHours).filter(x => x.a >= 7 && x.a <= 21).slice(0, 2);
    return { el, second, avoid, seed: h, nums: [[3, 8], [2, 7], [5, 10], [4, 9], [1, 6]][el], dir: ['東方', '南方', '中央與東北', '西方', '北方'][el], hours: hrs };
  }

  function birth(f) {
    const [y, m, d] = f.date.split('-').map(Number), timeKnown = !!f.time, [h, mi] = (f.time || '12:00').split(':').map(Number);
    const tz = f.city.tz, utc = localToUtc(y, m, d, h, mi, tz);
    return { y, m, d, h, mi, timeKnown, tz, utc, dst: dstMin(utc, y, tz), lat: f.city.lat, lon: f.city.lon, gender: f.gender, trueSolar: f.trueSolar };
  }
  function compute(f, tomorrowIso, tone, cardName) {
    const b = birth(f), nat = natal(b), bz = bazi(b), tr = transits(nat, tomorrowIso), di = tomorrow(b, bz, nat, tomorrowIso, tone);
    const yearIso = addMonths(tomorrowIso, 6), [yy, mm, dd] = yearIso.split('-').map(Number);
    const yg = L.Solar.fromYmdHms(yy, mm, dd, 12, 0, 0).getLunar().getYearInGanZhiExact();
    return { b, nat, bz, di, lucky: lucky(bz, di, cardName), months: months(b, bz, nat, tr, tomorrowIso), transits: tr.list, retro: tr.retro, year: { gz: yg, god: tenGod(bz.day, yg[0]), animal: ANIMAL[ZHI.indexOf(yg[1])] } };
  }
  const E = { compute, birth, natal, bazi, dayInfo, lon, tenGod, addDays, addMonths, offsetMin, hash, ganEl, zhiEl, SIGNS, PLANETS, EL, DOM, trad };
  if (node) module.exports = E; else root.Engine = E;
})(typeof window !== 'undefined' ? window : globalThis);
