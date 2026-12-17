Instagram 自動更新設定（GitHub Pages）
====================================

網站首頁已準備好：它會讀取 _data/instagram.yml，最多顯示最新 8 則貼文；桌面版版面為每行 4 則、共 2 行。更新程式會在網站建置時向 Instagram 讀取最新貼文，將縮圖存到網站資源，再由 Jekyll 顯示。憑證不會寫進 index.html。

上傳網站到 GitHub 後，請設定一次：

1. 打開 GitHub 上的網站 repository。
2. 進入 Settings → Secrets and variables → Actions。
3. 點 New repository secret。
4. Name 填：INSTAGRAM_ACCESS_TOKEN
5. Secret 填入你在 Meta 儲存的 Instagram 存取憑證，然後儲存。
   請勿把憑證貼進 index.html、instagram.yml 或公開訊息。
6. 進入 Actions，啟用工作流程；選擇「Build and publish Jekyll site」並按 Run workflow 作首次更新。

成功後，網站建置時會更新首頁資料。之後 GitHub Actions 每天會自動執行一次（香港時間約晚上 6:17），更新最新貼文並重新發布網站。排程是每天檢查一次，所以新貼文不會即時出現。

## Instagram 出錯時

網站會照常發佈，首頁的貼文區改為顯示「暫時未能載入最新貼文」和 Instagram 連結。Actions 該次執行仍是綠色，但會附上一個「Instagram 沒有更新」的警告。

## 憑證自動續期

Meta 的憑證每次有效 60 天。工作流程「Refresh Instagram token」每週一（香港時間 11:23）續期一次，再把新憑證存回 INSTAGRAM_ACCESS_TOKEN。程式是 scripts/refresh_instagram_token.py。

首次設定（只需一次）：

1. GitHub 右上角頭像 → Settings → Developer settings → Personal access tokens → Fine-grained tokens → Generate new token。
2. Expiration 選 No expiration，或最長一年。選一年的話，到期前要再做一次。
3. Repository access 選 Only select repositories，只選 jungian16types。
4. Repository permissions 只加 Secrets，設為 Read and write。
5. 產生後複製，到網站 repository 的 Settings → Secrets and variables → Actions → New repository secret，Name 填 SECRETS_UPDATE_TOKEN，Secret 貼上權杖。
6. Instagram 憑證產生滿 24 小時後，到 Actions → Refresh Instagram token → Run workflow 試一次。

兩個憑證都不要寫進任何檔案或公開訊息。

## 續期失敗時

工作流程會顯示紅色，錯誤訊息會寫明原因。網站發佈不受影響。

- SECRETS_UPDATE_TOKEN 無效或已過期：重做上面第 1 至 5 步。
- Instagram 憑證已過期或取消授權：過期後不能續期。到 Meta 應用程式的「含有 Instagram 登入的 API 設定」按「產生憑證」，再更新 INSTAGRAM_ACCESS_TOKEN。
- 公開的 repository 連續 60 天沒有任何活動時，GitHub 會停用排程。到 Actions 重新啟用即可。
