# 共享與上線方式

這個專案是純前端靜態網站，朋友不需要安裝任何東西。只要部署到免費靜態網站服務，他們點網址就能玩。

## 最推薦：Vercel

適合想要最像正式產品的分享網址。

1. 前往 https://vercel.com
2. 登入後選擇 `Add New Project`
3. 匯入這個專案的 GitHub repo，或使用 Vercel CLI 部署
4. Framework 選 `Other`
5. Build Command 留空
6. Output Directory 留空或使用根目錄
7. 部署完成後，複製 Vercel 給你的網址分享

如果使用 CLI：

```powershell
npx vercel
```

正式公開版：

```powershell
npx vercel --prod
```

## 最低操作門檻：Netlify Drop

適合完全不想碰命令列。

1. 前往 https://app.netlify.com/drop
2. 把整個專案資料夾拖進頁面
3. 等待上傳完成
4. Netlify 會立刻給一個公開網址

## GitHub Pages

適合之後要持續更新。

1. 把這些檔案推到 GitHub repo
2. 到 repo 的 `Settings`
3. 找到 `Pages`
4. Source 選 `Deploy from a branch`
5. Branch 選 `main`，資料夾選 `/root`
6. 儲存後等待 GitHub 產生網址

## 要分享給朋友時

推薦訊息：

```text
我做了一個線上編曲介面，可以直接打開玩：
<你的公開網址>

不用安裝，手機和電腦瀏覽器都可以試。
```
