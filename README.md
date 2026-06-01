# Universal Arranger Studio

高度設計感的線上編曲介面原型。介面採用深色錄音室風格，包含樂種模板、段落能量、16-step 編曲器、和弦 Pads、即時 Web Audio 播放，以及作品連結分享。

## 目前功能

- 樂種模板：Pop、EDM / House、Hip-Hop / Trap、Rock、Latin / Reggaeton、Jazz / R&B
- 16-step 編曲器：Kick、Snare / Clap、Hi-hat、Bass、Chords / Pad、Lead / Hook
- 全域控制：BPM、調性、段落、Swing
- 風格化時間軸：Intro、Verse、Chorus、Bridge、Drop
- 即時播放與節奏變奏
- 作品連結：把當下編曲狀態存進網址 hash，手機或朋友打開同一個公開網址即可載入

## 開啟方式

直接開啟本地檔案：

```powershell
start C:\Users\lex.liu\Documents\Codex\2026-06-01\new-chat-2\index.html
```

或用靜態伺服器：

```powershell
cd C:\Users\lex.liu\Documents\Codex\2026-06-01\new-chat-2
python -m http.server 5173
```

然後打開：

```text
http://localhost:5173
```

## 分享作品連結

在公開部署後，例如 Vercel、Netlify 或 GitHub Pages：

1. 完成你的編曲
2. 按「複製作品連結」
3. 用手機或傳給朋友打開該網址
4. 對方會載入同一份節奏、BPM、調性與樂種狀態

注意：如果網址是 `localhost` 或本機檔案，手機無法直接開。要讓手機用 4G/5G 聽，需要先部署到公開網址。

詳細部署步驟見 [DEPLOY.md](C:/Users/lex.liu/Documents/Codex/2026-06-01/new-chat-2/DEPLOY.md)。

## 下一階段建議

- Piano roll 編輯器
- MIDI 匯入 / 匯出
- WAV / MP3 匯出
- 更多樂種與子風格模板
- 音色庫、取樣器、混音器
- AI 產生和弦、Bassline、鼓組與旋律
- 專案儲存與多人協作
