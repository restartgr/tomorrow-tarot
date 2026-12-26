// 牌面與穿搭插圖，全部以程式繪製的原創 SVG
(function (root) {
  const I = '#3a0d18', P = '#f8e1d6', R = '#e4472b', B = '#8cc3d6', Y = '#f3bf4f', K = '#f0a6a0', W = '#fff8f1', D = '#7a1d30', N = '#24465c', G = '#6f9a6a';
  const c = (x, y, r, f, e = '') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${f}" ${e}/>`;
  const r = (x, y, w, h, f, e = '') => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${f}" ${e}/>`;
  const p = (d, f, e = '') => `<path d="${d}" fill="${f}" ${e}/>`;
  const l = (d, s = I, w = 3) => `<path d="${d}" fill="none" stroke="${s}" stroke-width="${w}" stroke-linecap="round"/>`;
  const at = (x, y, s, inner, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot}) scale(${s})">${inner}</g>`;
  const star = (x, y, R1, n, f, k = .42) => p('M' + Array.from({ length: n * 2 }, (_, i) => { const a = Math.PI * i / n - Math.PI / 2, q = i % 2 ? R1 * k : R1; return (x + q * Math.cos(a)).toFixed(1) + ' ' + (y + q * Math.sin(a)).toFixed(1); }).join('L') + 'Z', f);
  const rays = (x, y, a, b, n, s = Y, w = 3) => l(Array.from({ length: n }, (_, i) => { const t = 2 * Math.PI * i / n; return `M${(x + a * Math.cos(t)).toFixed(1)} ${(y + a * Math.sin(t)).toFixed(1)}L${(x + b * Math.cos(t)).toFixed(1)} ${(y + b * Math.sin(t)).toFixed(1)}`; }).join(''), s, w);
  const bg = f => r(12, 12, 176, 316, f, 'stroke="none"');
  const hill = (y, f, b = 30) => p(`M12 ${y}Q60 ${y - b} 104 ${y}T188 ${y - 6}V328H12Z`, f);
  const mount = (x, y, w, h, f) => p(`M${x} ${y}L${x + w * .45} ${y - h}L${x + w} ${y}Z`, f) + p(`M${x + w * .45} ${y - h}L${x + w} ${y}H${x + w * .55}Z`, I, 'opacity=".16" stroke="none"');
  const cloud = (x, y, s, f = W) => at(x, y, s, p('M-34 10Q-44 -6 -26 -10Q-20 -26 -2 -18Q14 -30 24 -12Q42 -10 34 10Z', f));
  const crown = (f = Y) => p('M-13 2L-16 -14L-7 -6L0 -18L7 -6L16 -14L13 2Z', f);
  const hats = {
    crown: crown(), page: p('M-15 0Q-14 -14 4 -14Q18 -12 15 0Z', B) + l('M10 -12Q22 -24 26 -14', R), helm: p('M-13 6V-6Q0 -20 13 -6V6L6 2H-6Z', B) + l('M0 -14Q14 -28 20 -10', R, 5),
    tiara: p('M-12 0Q0 -20 12 0Z', Y) + p('M-8 -8Q0 -28 8 -8Z', Y) + p('M-4 -18Q0 -34 4 -18Z', Y), wreath: p('M-14 2Q0 -12 14 2Q0 -4 -14 2Z', G), hood: p('M-19 22Q-20 -16 0 -18Q20 -16 19 22Q12 0 0 -1Q-12 0 -19 22Z', D), none: ''
  };
  // 人物：原點在頭頂中央
  function fig(x, y, s, robe, o = {}) {
    const skin = o.skin || '#fbd3bd';
    return at(x, y, s, (o.hair ? p('M-15 6Q-18 -6 0 -6Q18 -6 15 6L18 40Q0 50 -18 40Z', o.hair) : '') +
      p('M-34 128Q-32 48 -20 36Q0 24 20 36Q32 48 34 128Z', robe) + p('M6 30Q24 32 22 44Q32 60 34 128H14Q18 70 6 30Z', I, 'opacity=".16" stroke="none"') +
      r(-5, 20, 10, 12, skin) + c(0, 10, 13, skin) + `<path d="M-5 9h.1M5 9h.1" stroke="${I}" stroke-width="3" stroke-linecap="round"/>` + l('M-3 16Q0 18 3 16', I, 1.6) + (hats[o.hat || 'none']) +
      (o.sash ? p('M-20 36L20 92L24 82L-10 32Z', o.sash) : '') + (o.arms ? l(o.arms, robe, 11) : ''), o.rot || 0);
  }
  const SUIT = {
    cup: p('M-16 -20H16Q17 4 0 7Q-17 4 -16 -20Z', R) + p('M4 -20H16Q17 4 0 7Q8 -2 4 -20Z', I, 'opacity=".18" stroke="none"') + p('M-3 6H3V16H11V21H-11V16H-3Z', Y) + r(-16, -22, 32, 5, Y),
    wand: p('M-4 -28L4 -30L5 28L-5 28Z', '#a8602f') + p('M4 -14Q18 -24 18 -10Q10 -6 4 -10Z', G) + p('M-4 2Q-18 -8 -18 6Q-10 10 -4 6Z', G) + p('M-4 -30Q-6 -40 2 -40Q6 -36 4 -30Z', R),
    sword: p('M-4 12L-4 -26L0 -34L4 -26L4 12Z', W) + p('M0 12V-34L4 -26V12Z', B) + r(-14, 10, 28, 5, Y) + r(-3, 15, 6, 12, D) + c(0, 29, 4, Y),
    pent: c(0, 0, 20, Y) + c(0, 0, 15.5, W, 'stroke-width="1.5"') + star(0, 0, 14, 5, R)
  };
  const GROUND = { cup: '#a9d3e0', wand: '#f7cd74', sword: '#d9d3dc', pent: '#f2aea2' };
  const PIP = { 2: [[100, 105], [100, 230]], 3: [[100, 95], [62, 215], [138, 215]], 4: [[62, 105], [138, 105], [62, 230], [138, 230]], 5: [[58, 95], [142, 95], [100, 168], [58, 240], [142, 240]], 6: [[62, 85], [138, 85], [62, 168], [138, 168], [62, 250], [138, 250]], 7: [[60, 80], [140, 80], [100, 124], [60, 168], [140, 168], [60, 252], [140, 252]], 8: [[62, 74], [138, 74], [62, 136], [138, 136], [62, 198], [138, 198], [62, 260], [138, 260]], 9: [[50, 90], [100, 90], [150, 90], [50, 170], [100, 170], [150, 170], [50, 250], [100, 250], [150, 250]], 10: [[60, 70], [140, 70], [100, 102], [60, 136], [140, 136], [60, 202], [140, 202], [100, 236], [60, 268], [140, 268]] };
  function minor(k) {
    const g = GROUND[k.suit], s = SUIT[k.suit], n = k.rank;
    if (n === 1) return bg(g) + hill(262, W, 24) + hill(292, D, 14) + rays(100, 150, 68, 92, 20, W, 5) + c(100, 150, 60, P) + at(100, 152, 2.1, s);
    if (n <= 10) {
      const z = n <= 3 ? 1.55 : n <= 6 ? 1.2 : n === 9 ? .98 : n === 10 ? .86 : .95;
      return bg(g) + p('M12 12H188V60Q100 30 12 60Z', W, 'opacity=".45" stroke="none"') + p('M12 328H188V286Q100 312 12 286Z', D) + PIP[n].map(q => at(q[0], q[1], z, s)).join('');
    }
    const robe = { cup: N, wand: R, sword: D, pent: '#4d6b4a' }[k.suit];
    if (n === 11) return bg(g) + hill(250, W) + hill(282, D, 14) + fig(88, 96, 1.42, robe, { hat: 'page', hair: '#6b3a22', sash: Y }) + at(148, 128, 1.15, s);
    if (n === 12) return bg(g) + mount(110, 236, 90, 80, W) + hill(262, D, 16) +
      p('M34 304L46 214Q50 176 92 180L128 168Q138 130 160 126L156 138L182 160L176 174L156 168Q150 200 146 214L152 304H138L126 236H74L50 304Z', W) + p('M160 126Q138 130 128 168L118 172Q120 128 160 126Z', I) + fig(88, 74, 1.02, robe, { hat: 'helm' }) + at(46, 110, 1, s);
    const q = n === 13;
    return bg(g) + p('M44 304V110Q100 52 156 110V304Z', q ? P : D) + p('M56 304V120Q100 74 144 120V304Z', q ? K : Y) + r(12, 300, 176, 28, D) + fig(100, 106, 1.45, robe, { hat: 'crown', hair: q ? '#6b3a22' : null, sash: q ? W : R }) + (q ? '' : at(100, 106, 1.45, p('M-12 14Q0 38 12 14Q0 22 -12 14Z', '#6b3a22'))) + at(q ? 48 : 152, 166, 1.1, s);
  }
  const wheelMarks = Array.from({ length: 8 }, (_, i) => { const a = i * Math.PI / 4; return `M100 164L${(100 + 58 * Math.cos(a)).toFixed(1)} ${(164 + 58 * Math.sin(a)).toFixed(1)}`; }).join('');
  const lion = at(0, 0, 1, rays(0, 0, 20, 34, 16, '#b7521f', 9) + c(0, 0, 25, '#e98a35') + `<path d="M-8 -4h.1M8 -4h.1" stroke="${I}" stroke-width="4" stroke-linecap="round"/>` + p('M-5 5H5L0 11Z', I) + l('M0 11Q-6 18 -10 13M0 11Q6 18 10 13', I, 2));
  const pillar = (x, f) => r(x, 84, 24, 220, f) + r(x - 5, 76, 34, 12, f) + r(x - 5, 292, 34, 14, f);
  const MAJ = [
    () => bg(Y) + c(150, 62, 24, W) + mount(90, 250, 110, 90, B) + p('M12 328V236L112 228L124 262L108 328Z', D) + fig(74, 112, 1, R, { hat: 'page', hair: '#6b3a22', arms: 'M18 46L40 26' }) + l('M96 156L128 96', '#a8602f', 5) + p('M118 78Q140 70 142 92Q134 108 118 100Z', K) + at(38, 232, .8, p('M-14 0L-18 -20L-10 -14L0 -18L2 -6L22 -4V16H16V4H-4V16H-10Z', W)),
    () => bg(R) + p('M12 12H188V60Q100 96 12 60Z', Y) + fig(100, 94, 1.3, W, { hair: I, sash: R, arms: 'M22 46L46 0M-22 46L-44 78' }) + l('M100 64Q82 50 82 64T100 64Q118 50 118 64T100 64', I, 4) + r(24, 238, 152, 12, P) + r(34, 250, 14, 60, P) + r(152, 250, 14, 60, P) + at(48, 216, .85, SUIT.cup) + at(82, 220, .7, SUIT.pent) + at(120, 212, .8, SUIT.sword) + at(154, 210, .8, SUIT.wand),
    () => bg(N) + c(100, 100, 52, W) + pillar(26, I) + pillar(150, P) + fig(100, 98, 1.42, B, { hair: I, sash: W }) + p('M72 88Q100 60 128 88Q100 78 72 88Z', W) + c(100, 74, 9, W) + r(78, 194, 44, 24, P) + p('M48 304Q100 256 152 304Z', Y),
    () => bg(K) + c(100, 100, 70, Y) + hill(256, G, 40) + fig(100, 98, 1.5, W, { hat: 'crown', hair: '#a8602f' }) + [70, 96, 124, 84, 112].map((x, i) => at(x, 200 + i % 2 * 26, .55, c(0, 0, 9, R) + p('M0 9Q8 14 4 22Q-4 14 0 9Z', G))).join('') + [30, 48, 154, 172].map(x => l(`M${x} 310V258`, Y, 4) + p(`M${x - 8} 268Q${x} 224 ${x + 8} 268Z`, Y)).join(''),
    () => bg(R) + mount(10, 220, 90, 110, '#c2351d') + mount(100, 220, 100, 130, '#c2351d') + p('M42 304V96H158V304Z', '#cfc6c2') + c(42, 96, 13, P) + c(158, 96, 13, P) + fig(100, 100, 1.5, D, { hat: 'crown', sash: Y }) + at(100, 100, 1.5, p('M-13 12Q0 56 13 12Q0 24 -13 12Z', W)) + l('M150 250V164', Y, 6) + c(150, 156, 10, Y),
    () => bg('#cfc6c2') + pillar(24, P) + pillar(152, P) + fig(100, 100, 1.4, R, { hat: 'tiara', sash: W }) + l('M146 270V130M134 146H158M130 162H162', Y, 5) + fig(62, 250, .6, B, {}) + fig(138, 250, .6, Y, {}),
    () => bg(B) + c(100, 58, 34, Y) + rays(100, 58, 40, 56, 20, Y, 4) + p('M56 108Q20 80 16 122Q46 142 84 124ZM144 108Q180 80 184 122Q154 142 116 124Z', W) + fig(100, 78, .72, K, { hair: R }) + hill(286, G, 22) + fig(58, 186, 1.02, R, { hair: I, arms: 'M20 46L40 56' }) + fig(142, 186, 1.02, W, { hair: '#a8602f', arms: 'M-20 46L-40 56' }) + p('M100 254Q84 236 92 230Q100 228 100 236Q100 228 108 230Q116 236 100 254Z', R),
    () => bg(Y) + p('M30 70Q100 20 170 70V96Q100 60 30 96Z', N) + star(60, 66, 7, 5, W) + star(100, 54, 7, 5, W) + star(140, 66, 7, 5, W) + l('M34 84V200M166 84V200', I, 5) + fig(100, 92, 1.1, B, { hat: 'crown', sash: W }) + r(40, 188, 120, 66, D) + star(100, 222, 22, 8, Y) + c(38, 262, 24, P) + c(162, 262, 24, P) + c(38, 262, 6, R) + c(162, 262, 6, R) + at(76, 290, 1, p('M-20 20V-4Q0 -28 20 -4V20Z', I) + c(0, -8, 9, '#fbd3bd')) + at(124, 290, 1, p('M-20 20V-4Q0 -28 20 -4V20Z', W) + c(0, -8, 9, '#fbd3bd')),
    () => bg(K) + mount(60, 220, 130, 120, B) + hill(254, G, 28) + fig(80, 98, 1.4, W, { hair: '#a8602f', hat: 'wreath' }) + l('M80 78Q62 64 62 78T80 78Q98 64 98 78T80 78', I, 3.5) + p('M116 304Q110 236 150 232Q184 240 178 304Z', '#e98a35') + at(130, 222, 1.25, lion) + l('M104 150Q130 170 124 194', W, 13),
    () => bg(N) + [[40, 60], [66, 100], [30, 140], [160, 54]].map(q => star(q[0], q[1], 7, 4, W, .3)).join('') + mount(-10, 304, 140, 60, B) + mount(70, 304, 150, 40, W) + fig(92, 90, 1.5, '#8b8791', { hat: 'hood' }) + at(92, 90, 1.5, p('M-11 14Q0 56 11 14Q0 24 -11 14Z', W)) + l('M52 292V112', '#a8602f', 6) + c(150, 160, 34, Y, 'opacity=".5" stroke="none"') + p('M136 146H164V178H136Z', Y) + l('M140 146Q150 128 160 146', I, 3) + star(150, 162, 11, 6, W, .5) + l('M124 160H138', '#8b8791', 10),
    () => bg(B) + cloud(46, 60, 1) + cloud(154, 60, 1) + cloud(46, 284, 1) + cloud(154, 284, 1) + c(100, 164, 72, Y) + c(100, 164, 58, R) + l(wheelMarks, W, 4) + c(100, 164, 26, Y) + star(100, 164, 18, 8, W, .5) + at(100, 78, .8, p('M-24 20V4Q-20 -14 0 -12Q20 -14 24 4V20Z', D) + c(0, -12, 13, '#fbd3bd') + p('M-14 -6Q-14 -28 0 -28Q14 -28 14 -6L8 -14H-8Z', Y)) + l('M34 130Q18 170 38 214Q46 226 40 236', G, 8),
    () => bg(D) + pillar(22, '#cfc6c2') + pillar(154, '#cfc6c2') + r(46, 84, 108, 220, K) + fig(100, 104, 1.4, R, { hat: 'crown', hair: I, sash: Y, arms: 'M22 46L40 24M-22 46L-38 40' }) + at(156, 132, 1.6, SUIT.sword) + l('M30 164H70M50 144V164M30 164L22 194M30 164L38 194M70 164L62 194M70 164L78 194', I, 3) + p('M18 194H42Q30 210 18 194ZM58 194H82Q70 210 58 194Z', Y),
    () => bg(B) + r(30, 48, 140, 16, '#a8602f') + r(92, 24, 16, 60, '#a8602f') + p('M44 48Q36 30 54 32ZM150 48Q164 28 168 46ZM60 64Q58 82 74 74Z', G) + c(100, 254, 38, Y) + rays(100, 254, 44, 56, 18, Y, 4) + p('M90 70H104L108 156H88Z', R) + p('M104 104L134 134L100 148L98 134L114 130L98 116Z', R) + p('M78 154Q100 144 122 154L116 226H84Z', N) + l('M84 170L66 200L88 214M116 170L134 200L112 214', N, 11) + c(100, 246, 16, '#fbd3bd') + p('M84 248Q84 268 100 270Q116 268 116 248Q100 260 84 248Z', '#6b3a22'),
    () => bg('#cfc6c2') + c(154, 214, 30, Y) + rays(154, 214, 34, 46, 18, Y, 4) + r(118, 232, 10, 40, P) + r(174, 232, 10, 40, P) + hill(270, D, 10) + p('M30 304L42 214Q48 180 92 184L128 172Q138 134 160 130L156 142L182 164L176 178L156 172Q150 204 146 218L152 304H138L126 240H74L50 304Z', W) + p('M58 196V120Q82 90 106 120V196Z', I) + c(82, 98, 19, W) + `<path d="M75 96h.1M89 96h.1" stroke="${I}" stroke-width="8" stroke-linecap="round"/>` + l('M76 109H88', I, 2.5) + l('M40 200V48', I, 5) + p('M42 50Q70 36 100 54V96Q70 80 42 94Z', I) + star(71, 70, 15, 5, W),
    () => bg(K) + c(158, 56, 22, Y) + rays(158, 56, 26, 36, 16, Y, 3) + mount(100, 220, 90, 70, B) + p('M12 328V276Q80 256 188 284V328Z', B) + p('M66 120Q20 60 18 130Q26 180 70 176ZM134 120Q180 60 182 130Q174 180 130 176Z', R) + fig(100, 92, 1.45, W, { hair: Y }) + p('M100 150L114 174H86Z', Y) + at(62, 216, .9, SUIT.cup, 20) + at(138, 176, .9, SUIT.cup, 20) + l('M76 208Q100 206 124 172', B, 6),
    () => bg(I) + p('M58 120Q10 80 20 170L40 154L50 180L70 160ZM142 120Q190 80 180 170L160 154L150 180L130 160Z', D) + fig(100, 84, 1.35, '#8f2b1d', { skin: '#e98a35' }) + p('M84 84Q66 76 68 54Q80 62 92 74ZM116 84Q134 76 132 54Q120 62 108 74Z', P) + star(100, 60, 9, 5, Y) + r(56, 232, 88, 72, '#cfc6c2') + c(100, 254, 9, Y) + l('M94 258Q66 268 54 240M106 258Q134 268 146 240', Y, 4) + fig(46, 200, .82, K, { hair: '#a8602f' }) + fig(154, 200, .82, B, {}),
    () => bg(I) + cloud(40, 70, .9, '#8b8791') + cloud(164, 110, .8, '#8b8791') + p('M66 304L74 110H130L138 304Z', '#cfc6c2') + p('M104 304V110H130L138 304Z', I, 'opacity=".2" stroke="none"') + p('M62 112H142V96H132V104H120V96H108V104H96V96H84V104H72V96H62Z', P) + at(120, 66, 1.4, crown(), 24) + p('M182 20L132 70L150 74L108 124L168 78L148 72Z', Y) + r(90, 146, 20, 28, Y) + r(92, 206, 20, 28, Y) + p('M74 108Q60 84 74 66Q78 82 86 80Q84 60 98 50Q96 74 106 86L100 108Z', R) + at(40, 196, .62, fig(0, 0, 1, R, {}), 150) + at(166, 236, .62, fig(0, 0, 1, B, {}), 205) + p('M12 328V300Q100 276 188 300V328Z', D),
    () => bg(N) + star(100, 78, 42, 8, Y) + [[40, 52], [160, 52], [32, 110], [168, 110], [52, 156], [150, 160], [100, 28]].map(q => star(q[0], q[1], 10, 8, W)).join('') + hill(250, G, 24) + p('M12 328V292Q90 262 188 300V328Z', B) + fig(100, 150, 1.05, K, { hair: Y, arms: 'M-20 50L-42 78M20 50L42 78' }) + at(52, 236, .8, SUIT.cup, 120) + at(148, 236, .8, SUIT.cup, -120) + l('M42 250Q34 270 40 292M158 250Q166 270 160 292', B, 5),
    () => bg(N) + rays(100, 84, 50, 66, 24, Y, 4) + c(100, 84, 44, Y) + p('M108 42A44 44 0 0 1 108 126A56 56 0 0 0 108 42Z', W) + l('M92 78h6M96 92l-6 4M94 104q6 3 10 0', I, 3) + r(18, 170, 32, 74, '#8b8791') + r(150, 170, 32, 74, '#8b8791') + r(14, 162, 40, 12, P) + r(146, 162, 40, 12, P) + hill(246, G, 12) + p('M86 328Q112 290 96 262Q90 244 104 232L112 234Q102 250 110 264Q128 292 116 328Z', Y) + at(56, 256, 1, p('M-14 22V0L-18 -22L-8 -14L8 -24L6 -4L14 22Z', '#a8602f')) + at(146, 256, 1, p('M14 22V0L18 -22L8 -14L-8 -24L-6 -4L-14 22Z', P)) + at(100, 312, 1, p('M-12 4Q0 -14 12 4Q0 14 -12 4Z', R) + l('M-10 -2L-20 -12M10 -2L20 -12', R, 4)),
    () => bg(B) + rays(100, 104, 58, 88, 24, Y, 8) + c(100, 104, 54, Y) + `<path d="M82 98h.1M118 98h.1" stroke="${I}" stroke-width="8" stroke-linecap="round"/>` + l('M82 118Q100 134 118 118', I, 4) + c(76, 112, 6, K, 'stroke="none"') + c(124, 112, 6, K, 'stroke="none"') + r(12, 224, 176, 40, '#cfc6c2') + [32, 72, 128, 168].map(x => c(x, 214, 15, '#e98a35') + c(x, 214, 6, D)).join('') + p('M12 328V264H188V328Z', G) + fig(100, 204, .9, W, { hat: 'wreath', hair: Y, arms: 'M20 44L42 22M-20 44L-42 22' }),
    () => bg(B) + cloud(60, 90, 1.3) + cloud(146, 90, 1.2) + p('M52 100Q10 60 18 130Q40 150 82 130ZM148 100Q190 60 182 130Q160 150 118 130Z', R) + fig(100, 48, .95, W, { hair: Y }) + p('M94 128L132 186L144 176L104 122Z', Y) + p('M124 190Q146 196 154 168L146 172L132 184Z', Y) + p('M12 328V262Q100 240 188 262V328Z', N) + [48, 100, 152].map((x, i) => fig(x, 214, .68, [K, P, K][i], { arms: 'M-18 46L-30 8M18 46L30 8' }) + r(x - 26, 282, 52, 26, '#8b8791')).join(''),
    () => bg(N) + `<ellipse cx="100" cy="168" rx="66" ry="104" fill="none" stroke="${G}" stroke-width="17"/>` + [0, 1, 2, 3, 4, 5].map(i => { const a = i * Math.PI / 3; return star(100 + 66 * Math.cos(a), 168 + 104 * Math.sin(a), 8, 5, Y); }).join('') + fig(100, 94, 1.25, K, { hair: '#a8602f', hat: 'wreath', sash: D, arms: 'M20 48L42 66M-20 48L-42 66' }) + cloud(36, 40, .6) + cloud(164, 40, .6) + star(36, 302, 14, 8, W) + star(164, 302, 14, 8, W)
  ];
  const ROM = '0,I,II,III,IV,V,VI,VII,VIII,IX,X,XI,XII,XIII,XIV,XV,XVI,XVII,XVIII,XIX,XX,XXI'.split(',');
  function card(k, rev) {
    const art = `<g clip-path="inset(0)" stroke="${I}" stroke-width="2" stroke-linejoin="round">${k.major ? MAJ[k.id]() : minor(k)}</g>`;
    const top = k.major ? ROM[k.id] : k.rank === 1 ? 'A' : k.rank <= 10 ? k.rank : { 11: 'P', 12: 'Kn', 13: 'Q', 14: 'K' }[k.rank];
    return `<svg viewBox="0 0 200 366" role="img" aria-label="${k.name}${rev ? '逆位' : '正位'}"><rect width="200" height="366" rx="12" fill="${P}"/><g ${rev ? 'transform="rotate(180 100 183)"' : ''}><svg x="12" y="12" width="176" height="316" viewBox="12 12 176 316">${art}</svg><rect x="12" y="12" width="176" height="316" fill="none" stroke="${I}" stroke-width="2.5"/><circle cx="100" cy="15" r="13" fill="${P}" stroke="${I}" stroke-width="2"/><text x="100" y="20" text-anchor="middle" font-size="${String(top).length > 3 ? 10 : 13}" font-weight="700" fill="${I}" font-family="Georgia,serif">${top}</text><text x="100" y="354" text-anchor="middle" font-size="21" font-weight="900" fill="${I}" font-family="'Noto Serif TC',serif">${k.name}</text></g></svg>`;
  }
  const back = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 200 366"><rect width="200" height="366" rx="12" fill="${P}"/><rect x="10" y="10" width="180" height="346" rx="6" fill="${R}"/><rect x="18" y="18" width="164" height="330" rx="3" fill="none" stroke="${P}" stroke-width="2.5"/><g transform="translate(0 13)">${rays(100, 170, 52, 74, 24, P, 4)}<circle cx="100" cy="170" r="44" fill="${P}"/><path d="M106 134A36 36 0 1 0 106 206A44 44 0 0 1 106 134Z" fill="${I}"/>${star(116, 170, 13, 8, R)}${[[40, 44], [160, 44], [40, 296], [160, 296]].map(q => star(q[0], q[1], 13, 8, P)).join('')}${l('M60 60Q100 96 140 60M60 280Q100 244 140 280', P, 3)}</g></svg>`;

  /* ---------- 穿搭圖 ---------- */
  function outfit(o) {
    const s = 'stroke="#2b1118" stroke-width="2.5" stroke-linejoin="round"', sh = 'fill="#000" opacity=".13"';
    let g = '';
    const t = (x, y, a) => `<text x="${x}" y="${y}" text-anchor="middle" font-size="21" font-weight="700" fill="${o.ink}">${a}</text>`;
    const top = f => o.warm >= 5
      ? `<path d="M-34 -58Q0 -44 34 -58L62 -44L78 2L54 12L46 -8V66H-46V-8L-54 12L-78 2L-62 -44Z" fill="${f}" ${s}/><path d="M-18 -56Q0 -36 18 -56" fill="none" ${s}/>`
      : `<path d="M-32 -58Q0 -46 32 -58L60 -46L88 62L64 68L46 4V66H-46V4L-64 68L-88 62L-60 -46Z" fill="${f}" ${s}/><path d="${o.warm <= 1 ? 'M-20 -54V-74H20V-54Q0 -46 -20 -54Z' : 'M-18 -56Q0 -38 18 -56'}" fill="${f}" ${s}/><path d="M-46 56H46" ${s}/>`;
    const coat = o.outer && (() => { const L = o.warm <= 2 ? 118 : 60; return `<path d="M-38 -66L-68 -50L-96 74L-70 80L-52 14V${L}H52V14L70 80L96 74L68 -50L38 -66L0 -8Z" fill="${o.cOuter}" ${s}/><path d="M0 -8V${L}M-38 -66L-22 -4L0 -8L22 -4L38 -66" fill="none" ${s}/><path d="M8 ${L}V0L52 14V${L}Z" ${sh}/><circle cx="-9" cy="26" r="4" fill="#2b1118"/><circle cx="-9" cy="54" r="4" fill="#2b1118"/>`; })();
    const bottom = o.bottomKind === 'skirt' ? `<path d="M-32 -60H32L66 ${o.warm >= 5 ? 26 : 62}Q0 ${o.warm >= 5 ? 42 : 80} -66 ${o.warm >= 5 ? 26 : 62}Z" fill="${o.cBottom}" ${s}/><path d="M-32 -48H32M-12 -48L-22 ${o.warm >= 5 ? 32 : 70}M12 -48L22 ${o.warm >= 5 ? 32 : 70}" fill="none" ${s}/>`
      : o.bottomKind === 'shorts' ? `<path d="M-36 -60H36L48 14H6L0 -20L-6 14H-48Z" fill="${o.cBottom}" ${s}/><path d="M-37 -48H37" ${s}/>`
        : `<path d="M-34 -72H34L46 84H12L0 -24L-12 84H-46Z" fill="${o.cBottom}" ${s}/><path d="M-35 -58H35M0 -58V-24" fill="none" ${s}/><path d="M22 -56L30 84H46L34 -72Z" ${sh}/>`;
    const shoe = o.shoe === 'boot' ? 'M-20 -40H10V4Q36 6 38 24H-20Z' : o.shoe === 'sandal' ? 'M-30 14Q0 4 36 14V22H-30ZM-16 12Q-6 -14 14 10Z' : 'M-28 -10Q-16 -4 -4 -16Q10 4 34 8Q40 12 38 22H-28Z';
    const items = [];
    if (coat) items.push([coat, 110, 104, '外層', 236]); items.push([top(o.cTop), 0, 104, '上身', 236]); items.push([bottom, 0, 104, '下身', 236]);
    const w = items.length * 210; items.forEach((it, i) => { g += `<g transform="translate(${105 + i * 210} 104)">${it[0]}</g>` + t(105 + i * 210, 246, it[3]); });
    const small = [[`<path d="${shoe}" fill="${o.cShoe}" ${s} transform="translate(-26 0) scale(1.05)"/><path d="${shoe}" fill="${o.cShoe}" ${s} transform="translate(30 10) scale(1.05)"/>`, '鞋']];
    if (o.scarf) small.push([`<path d="M-34 -34Q0 -10 34 -34L40 -18Q20 2 14 2L18 40H-4L-8 4Q-30 0 -40 -18Z" fill="${o.cAcc}" ${s}/><path d="M-2 30H17" ${s}/>`, '圍巾']);
    else small.push([`<path d="M-30 -10H30L36 36H-36Z" fill="${o.cAcc}" ${s}/><path d="M-16 -10Q-14 -40 0 -40Q14 -40 16 -10" fill="none" ${s}/>`, '包包']);
    if (o.rain) small.push([`<path d="M-44 2Q-36 -40 0 -42Q36 -40 44 2Q30 -8 22 2Q10 -8 0 2Q-10 -8 -22 2Q-30 -8 -44 2Z" fill="${o.cUmb}" ${s}/><path d="M0 2V34Q2 44 12 38" fill="none" ${s}/>`, '雨傘']);
    else if (o.sun) small.push([`<path d="M-42 12Q0 26 42 12Q30 2 24 2Q22 -28 0 -28Q-22 -28 -24 2Q-30 2 -42 12Z" fill="${o.cUmb}" ${s}/><path d="M-24 0Q0 10 24 0" fill="none" ${s}/>`, '帽子']);
    small.forEach((it, i) => { const x = w * (i + .5) / small.length; g += `<g transform="translate(${x} 306)">${it[0]}</g>` + t(x, 376, it[1]); });
    return `<svg viewBox="0 0 ${w} 390" role="img" aria-label="明日穿搭示意圖">${g}</svg>`;
  }
  root.Art = { card, back, outfit, star };
})(window);
