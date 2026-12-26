// 先看懂问题：主题、时间、问法，再挑对应的牌和月份来回答
(function (root) {
const TOPIC = {
  love: /感情|恋爱|恋|爱|喜欢|对象|男友|女友|男朋友|女朋友|老公|老婆|丈夫|妻子|结婚|离婚|婚|复合|分手|桃花|脱单|单身|相亲|暧昧|前任|伴侣|约会|表白|出轨|正缘/g,
  career: /工作|事业|上班|职|跳槽|offer|面试|老板|领导|同事|升迁|加薪|创业|开店|公司|项目|业务|生意|客户|裁员|被裁|失业|转行|外派|合伙/gi,
  money: /钱|财|投资|股票|股市|基金|收入|买房|卖房|贷款|欠|债|彩票|理财|币/g,
  health: /健康|生病|病|身体|怀孕|手术|失眠|减肥|体检/g,
  growth: /学习|学业|考试|考研|考公|考|留学|证书|读书|论文|毕业|申请|搬家|移民|签证|出国|定居|旅行|旅游|成长|技能|方向|迷茫/g
};
const LABEL = { love: '感情', career: '事业', money: '财运', health: '身心状态', growth: '个人发展' };
const DOM = { love: 'love', career: 'career', money: 'career', health: 'growth', growth: 'growth' };
const CN = { 一: 1, 二: 2, 三: 3, 四: 4, 五: 5, 六: 6, 七: 7, 八: 8, 九: 9, 十: 10, 十一: 11, 十二: 12 };
// 用繁体打的问题也要看得懂
const TS = {}; '脫脱戀恋愛爱歡欢對对結结離离複复復复單单親亲曖暧約约軌轨緣缘業业職职試试闆板領领導导遷迁創创開开項项務务戶户員员轉转夥伙錢钱財财資资買买賣卖貸贷債债幣币體体懷怀術术減减檢检學学習习書书論论證证畢毕業业請请遊游長长個个這这周周週周後后將将來来麼么時时幾几還还選选該该應应當当適适嗎吗會会為为現现見见換换棄弃虧亏輸输變变敗败閉闭辭辞國国簽签'.match(/../gu).forEach(x => { TS[x[0]] = x[1]; });
function parse(q) {
  q = [...String(q || '').trim()].map(c => TS[c] || c).join(''); if (!q) return null;
  const n = Object.entries(TOPIC).map(([k, re]) => [k, (q.match(re) || []).length]).sort((a, b) => b[1] - a[1])[0], topic = n[1] ? n[0] : null;
  const mm = q.match(/(1[0-2]|[1-9]|十[一二]?|[一二三四五六七八九])月(?!亮)/), month = mm && !/个$/.test(q.slice(0, mm.index)) ? +mm[1] || CN[mm[1]] : null;
  const frame = month ? 'month' : /明天|明日|明早|明晚|今天|今晚|今日/.test(q) ? 'day' : /明年|一年|后年|长期|以后|未来|将来/.test(q) ? 'year' : /这周|本周|下周|最近|近期|目前|现在|这个月|本月|下个月|个月|半年|今年|年底|年前/.test(q) ? 'half' : 'all';
  const kind = /什么时候|啥时候|何时|几月|哪个月|多久|哪天|几时/.test(q) ? 'when'
    : /分手|离婚/.test(q) ? 'split'
    : /裁员|被裁|失败|出轨|倒闭|失业|被辞|被开除|亏|输|变心|背叛|挂科/.test(q) ? 'worry'
    : /还是(?!要|想|会|不|能|很|有|没)|哪个好|哪一个|选哪|二选一/.test(q) ? 'choice'
    : /辞职|离职|跳槽|换工作|转行|搬家|放弃/.test(q) && /吗|要不要|该不该|能不能|可以|适合|好不好|应该/.test(q) ? 'move'
    : /吗|吧[？?]?$|要不要|该不该|能不能|可不可以|会不会|是不是|适不适合|合不合适|值不值得|值得|有没有|好不好|行不行|可以|能否|是否|应不应该/.test(q) ? 'yesno' : 'open';
  return { q, topic, label: LABEL[topic] || '个人发展', dom: DOM[topic] || 'growth', month, frame, kind };
}
const SAY = {
  yesno: ['牌面偏向肯定', '偏向肯定，但有条件', '还不明朗，偏向再等等', '目前偏向否定'],
  move: ['可以动，先把下一步安排好', '可以开始准备，别急着动', '现在动有点勉强，先准备', '先留在原地，把条件攒够'],
  split: ['关系还有谈的空间，先别急着决定', '先谈一次，再做决定', '问题已经摆上台面，需要认真谈', '这段关系很耗你，先把自己照顾好'],
  worry: ['牌势偏稳，你担心的事不太容易发生', '有些变数，但还在你能处理的范围', '压力是真的，要提前准备', '阻力明显，先把退路想好'],
  open: ['局面对你有利，关键在主动', '方向可行，先把细节处理好', '有阻力，先调整做法', '先停下来整理，再决定下一步']
};
const level = v => v >= .8 ? 0 : v >= 0 ? 1 : v >= -.8 ? 2 : 3;
const line = (say, kind, v) => (say[kind] || say.open)[level(v)];
const avg = a => a.reduce((s, x) => s + x, 0) / a.length;
// cards: [{ pos, name, face }]，最后一张最重要；r 只有完整运势才有
function answer(info, cards, r, day, T) {
  const { dom, kind, frame, label, topic, month } = info, i = ['career', 'love', 'growth'].indexOf(dom), out = [], mn = m => `${m.y} 年 ${m.m} 月`;
  let v = avg(cards.map(c => c.face.tone)), title, god;
  const all = r ? r.months : [], span = frame === 'half' ? all.slice(0, 6) : all, by = (a, s) => a.reduce((x, y) => (y.score[dom] - x.score[dom]) * s > 0 ? y : x);
  const at = r && month ? all.find(m => m.m === month) : null, hi = r && by(span, 1), lo = r && by(span, -1);
  if (r) { const s = frame === 'day' ? day.score[{ money: 'money', health: 'energy' }[topic] || (dom === 'growth' ? 'all' : dom)] : at ? at.score[dom] : avg(span.map(m => m.score[dom])); v += (s - 3.2) * .8; }
  title = line(SAY, kind, v);
  if (kind === 'when') title = r ? (frame === 'day' ? line(SAY, 'open', v) : `比较有利的时间是 ${mn(hi)}`) : '这副牌看得出走向，看不出月份';
  if (kind === 'choice') title = '两个选项怎么选，先看这一点';
  out.push(['怎么看', topic ? `你问的是${label}${frame === 'day' ? '，时间是眼前这一两天' : at ? `，时间落在 ${mn(at)}` : frame === 'half' ? '，看的是接下来半年' : frame === 'year' ? '，看的是接下来一年' : ''}，下面只挑和它有关的来回答。` : '这个问题没有明显落在事业或感情，下面用个人发展和整体牌势来回答。']);
  cards.forEach(c => out.push([c.pos, `${c.name}，${c.face.kw}。${topic ? c.face[dom] : c.face.day}`]));
  if (kind === 'choice') out.push(['取舍', v >= 0 ? '牌势偏顺，选那个需要你主动一点、但做成了会让你更有空间的选项。如果两边差不多，就选你愿意为它承担代价的那个。' : '牌势偏紧，选退路比较多、随时能调整的那个。需要一次押上全部的选项，先往后放。']);
  if (r && frame === 'day') { god = day.god; out.push(['时间', `当天对你是${god}：${T.god[god][i]}`]); }
  else if (at) { god = at.god; out.push(['时间', `${mn(at)}走${god}，${label}相关的评分是 ${at.score[dom].toFixed(1)}（满分 5）。${T.god[god][i]}` + (hi !== at ? `如果能自己挑时间，${mn(hi)}更顺，评分 ${hi.score[dom].toFixed(1)}。` : '这也是一年里最顺的一个月。')]); }
  else if (r) { god = hi.god; out.push(['时间', `${mn(hi)}最顺，走${god}：${T.god[god][i]}${mn(lo)}最弱，重大决定尽量避开。${level(v) > 1 && kind !== 'when' ? '牌面虽然偏紧，如果还是想推动这件事，放在最顺的那个月前后，阻力会小一些。' : ''}`]); }
  else if (kind === 'when') out.push(['时间', '想知道具体月份，请改用“完整运势”，它会用你的八字和星盘算出十二个月的高低。']);
  if (god) out.push(['做法', T.act[god][i]]);
  if (topic === 'money') out.push(['提醒', '牌只能看出你做决定时的状态和节奏，不能判断价格涨跌。买卖和借贷请看实际数字。']);
  if (topic === 'health') out.push(['提醒', '牌不能判断病情。身体不舒服请直接去看医生。']);
  return { title, lines: out };
}
root.Answer = { parse, answer };
if (typeof module !== 'undefined') module.exports = root.Answer;
})(typeof window !== 'undefined' ? window : globalThis);
