# Zeeshan Haider Jaffri - Website

## 1. GitHub par live karna
1. github.com par account banayein, phir **New repository** (Public).
2. **Add file > Upload files** se is folder ke andar ki tamam cheezein upload karein.
3. **Settings > Pages > Deploy from a branch > main / (root) > Save**.
4. Kuch minute mein site `https://USERNAME.github.io/REPO/` par hogi.

`.github` folder chhupa hua hota hai. Agar upload na ho to **Add file > Create new file** mein
naam `.github/workflows/sync.yml` likh kar us file ka code paste karein.

## 2. YouTube ki tamam videos lana
1. console.cloud.google.com par project banayein, **YouTube Data API v3** enable karein, **API key** banayein.
2. Repo mein **Settings > Secrets and variables > Actions > New repository secret**: naam `YT_API_KEY`.
3. **Actions > YouTube sync > Run workflow**. Is ke baad yeh rozana khud chalega.
4. Channel ID pehle se lagi hui hai. Agar videos ghalat hon ya "Channel nahi mila" aaye to
   usi page ke **Variables** tab mein `YT_CHANNEL` banayein aur sahi channel ID ya @handle likhein.

API key kabhi code mein na likhein.

## 3. Purani site se aaya hua data
- `data/audio.js`: 19 albums ke 157 nohay (MP3 links purani site ke Dropbox se).
- `data/library.js`: 25 kalam PDF aur 14 kitabon ke PDF (purani site par hain).
- Agar purani site ya Dropbox band hui to links chalna band ho jayenge. Behtar hai ke files apne GitHub Release mein rakh kar links badal dein.
- Album 16 ke tracks purani site par nahi mile, is liye woh khali hai.
- Dropbox ke free links par traffic limit lag sakti hai.

## 4. Kalam likhna
`data/content.js` kholein aur example ki tarah har video ID ke neeche kalam paste karein.

## 5. MP3 aur Video download
1. Repo mein **Releases > Create a new release** (tag `audio` ya `video`).
2. Artist ki apni original files attach karein (har file 2 GB se kam).
3. File ka link copy kar ke `data/content.js` mein `mp3` / `mp4` par lagayein.

Download button sirf un videos par nazar aata hai jin ka link diya gaya ho.
Sirf woh files upload karein jin ki artist ne ijazat di ho.
