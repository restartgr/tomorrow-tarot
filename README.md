# 明日塔羅

抽塔羅牌，結合明天的天氣、星盤與八字，看明日運勢、幸運色、穿搭，以及半年與一年的事業、感情、個人發展。

純靜態網站，沒有後端。生日等資料只存在瀏覽器的 localStorage；只有城市名稱與座標會傳給 Open-Meteo 查詢天氣。

本機執行：`python -m http.server`，再打開 http://localhost:8000

- `js/engine.js`：時區、星盤、八字、每日與每月評分
- `js/cards.js`：78 張牌的正逆位解讀
- `js/art.js`：牌面與穿搭插圖（原創 SVG）
- `js/text.js`：十神、相位、星座、穿搭文字
- `js/long.js`：長版解讀的情境與做法
- `js/app.js`：介面

- `server/`：選用的大模型後端。金鑰只放在伺服器的 `.env`，網頁網址設在 `js/config.js`

使用 [lunar-javascript](https://github.com/6tail/lunar-javascript)（MIT）、[Astronomy Engine](https://github.com/cosinekitty/astronomy)（MIT）與 [Open-Meteo](https://open-meteo.com/)（CC BY 4.0）。內容僅供娛樂。
