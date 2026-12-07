# HakkaCommute｜都會客語通

為都會上班族打造的行動優先客語微學習平台。使用 Next.js App Router、TypeScript、Tailwind CSS 與 Lucide；PWA 可安裝介面，Next.js Route Handler 提供 AI 教練 API。

## 功能

- 每日迷因打卡、連續天數與每週開口目標儀表板。
- 三組現代情境課程，支援客語漢字、四縣腔拼音、華語字幕切換、瀏覽器語音播放與收藏互動。
- AI 口說教練支援角色選擇、瀏覽器錄音、文字備援；後端使用 Whisper `whisper-1` 轉錄音訊，再由 `gpt-4o` 產生客語、拼音、華語與鼓勵回饋。沒有 API 金鑰時使用 Mock 回應。
- 認親動態牆提供標籤篩選、發文及按讚。
- 初版資料存在前端記憶體狀態，重整後會重置；`DATABASE_URL` 已預留作為未來接資料庫設定。

## 本機啟動

需求：Node.js 20 或更新版本、npm。

```bash
npm install
Copy-Item .env.example .env.local
npm run dev
```

開啟 <http://localhost:3000>。要啟用真實 AI，將 `OPENAI_API_KEY` 填入 `.env.local`；留空會使用示範教練資料。麥克風錄音需在 localhost 或 HTTPS 網址使用並允許瀏覽器麥克風權限。

## GitHub 推送

在 GitHub 建立空白 repository，接著於專案目錄執行：

```bash
git init
git add .
git commit -m "Build HakkaCommute learning app"
git branch -M main
git remote add origin https://github.com/your-name/your-repository.git
git push -u origin main
```

## 部署到 Render

1. 將專案推到 GitHub。
2. 登入 Render，選 **New → Blueprint**，連結 GitHub 帳號並選擇此 repository。
3. Render 會讀取 `render.yaml`，建立 Node Web Service，使用 `npm install && npm run build` 建置並以 `npm start` 啟動。
4. 部署完成後可在服務的 Environment 設定 `OPENAI_API_KEY`。不設定仍可用 Mock 教練展示 UI。

Render Blueprint 已宣告 `NEXT_PUBLIC_APP_NAME`、`OPENAI_API_KEY` 與 `DATABASE_URL`。未來可加上 Render PostgreSQL，並將資料存取改接 `DATABASE_URL`。

## API

`POST /api/chat-coach` 接收 `multipart/form-data` 欄位：`role`，以及 `text` 或音訊檔案 `audio`。成功回傳 `ai_reply_hakka`、`ai_reply_pinyin`、`ai_reply_mandarin`、`coach_feedback`、`transcript` 和 `mode`。API Key 僅在伺服器讀取，不會送到瀏覽器。

## 目前資料與語音說明

此初始版本的每日統計、社群貼文與收藏僅存在前端 state，適合展示與流程驗證；正式多使用者版本需加入資料庫與登入機制。課程音訊目前使用瀏覽器內建 Speech Synthesis 作為免素材播放方式，聲音與四縣腔準確度依瀏覽器語音引擎而異。
