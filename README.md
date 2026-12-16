# SrtShift

Offline SRT subtitle timing adjustment and validation in a browser. No installation, server or external dependencies.

用瀏覽器批次校正整份 SRT 字幕的時間。支援多行雙語字幕，所有檔案都在本機處理。

## 快速試用

1. 下載並解壓縮專案，保留檔案在同一個資料夾，雙擊 index.html。
2. 選取 example.srt，按「延後 0.5 秒」。第一段開始時間會從 1.200 秒變成 1.700 秒。
3. 檢查預覽，再按下載。輸出檔名會加上 .shifted.srt。

## 格式與限制

使用 UTF-8 SRT，每段以空白行分隔。支援逗號或小數點分隔毫秒。輸出會重新編號並統一為逗號和 CRLF 換行。時間重疊或順序異常會提示，仍可下載。若任一段提前至負時間，請縮小提前量。每次最多平移 24 小時。僅支援固定偏移，不處理逐漸累積的影音誤差、時間軸附加定位資訊或含箭頭符號 --> 的字幕文字。

## Development

Run `node test.js` with Node.js 18+ to check the parser and timing logic. To report a bug, include your browser version, a minimal fictional subtitle sample, offset and expected timestamps. Please omit private recordings and transcripts.

MIT License
