# 明日塔罗

抽塔罗牌，结合明天的天气、星盘与八字，看明日运势、幸运色、穿搭，以及半年与一年的事业、感情、个人发展。

纯静态网站，没有后端。生日等资料只存在浏览器的 localStorage；只有城市名称与座标会传给 Open-Meteo 查询天气。

本机执行：`python -m http.server`，再打开 http://localhost:8000

- `js/engine.js`：时区、星盘、八字、每日与每月评分
- `js/cards.js`：78 张牌的正逆位解读
- `js/art.js`：牌面与穿搭插图（原创 SVG）
- `js/text.js`：十神、相位、星座、穿搭文字
- `js/long.js`：长版解读的情境与做法
- `js/app.js`：界面

- `server/`：选用的大模型后端。密钥只放在服务器的 `.env`，网页网址设在 `js/config.js`

使用 [lunar-javascript](https://github.com/6tail/lunar-javascript)（MIT）、[Astronomy Engine](https://github.com/cosinekitty/astronomy)（MIT）与 [Open-Meteo](https://open-meteo.com/)（CC BY 4.0）。内容仅供娱乐。
