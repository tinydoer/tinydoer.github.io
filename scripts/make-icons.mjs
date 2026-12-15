// 從 static/img/app-icon.svg（與 tinydoer-mobile/assets/brand 同一份）產生網站圖示：
//   static/favicon.ico             48×48（一張 PNG 包在 ICO 裡），Google 搜尋要求 ≥ 48×48
//   static/img/favicon.svg         圓角版 SVG，給支援 SVG favicon 的瀏覽器
//   static/img/apple-touch-icon.png 180×180（iOS 自己裁圓角）
//   static/img/social-card.png     1200×630 分享預覽圖
// 用法：npm run icons
import { readFile, writeFile } from "node:fs/promises";
import sharp from "sharp";

const root = new URL("../", import.meta.url);
const path = (p) => new URL(p, root);

const iconSvg = await readFile(path("static/img/app-icon.svg"), "utf8");
const markSvg = await readFile(path("static/img/logo.svg"), "utf8");

/** 一張 PNG 包成 ICO（PNG 壓縮的 ICO 從 Windows Vista 起都支援）。 */
function pngToIco(png, size) {
  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0); // reserved
  header.writeUInt16LE(1, 2); // type: icon
  header.writeUInt16LE(1, 4); // image count
  const entry = Buffer.alloc(16);
  entry.writeUInt8(size >= 256 ? 0 : size, 0); // width
  entry.writeUInt8(size >= 256 ? 0 : size, 1); // height
  entry.writeUInt8(0, 2); // palette
  entry.writeUInt8(0, 3); // reserved
  entry.writeUInt16LE(1, 4); // color planes
  entry.writeUInt16LE(32, 6); // bits per pixel
  entry.writeUInt32LE(png.length, 8); // image size
  entry.writeUInt32LE(6 + 16, 12); // offset
  return Buffer.concat([header, entry, png]);
}

// 圓角版：瀏覽器分頁上直角方塊太硬，加 22% 圓角（和 iOS 圖示接近）。
const roundedSvg = iconSvg.replace(
  /<rect width="100" height="100"/,
  '<rect width="100" height="100" rx="22"',
);

const favicon48 = await sharp(Buffer.from(roundedSvg), { density: 384 })
  .resize(48, 48)
  .png()
  .toBuffer();
await writeFile(path("static/favicon.ico"), pngToIco(favicon48, 48));
await writeFile(path("static/img/favicon.svg"), roundedSvg);

await sharp(Buffer.from(iconSvg), { density: 384 })
  .resize(180, 180)
  .flatten({ background: "#2E9D8F" })
  .png()
  .toFile(path("static/img/apple-touch-icon.png").pathname);

// 分享預覽圖：淡綠底、左邊標誌、右邊名稱與標語。
const markInner = markSvg
  .replace(/^[\s\S]*?<svg[^>]*>/, "")
  .replace(/<\/svg>\s*$/, "")
  .replace(/<!--[\s\S]*?-->/g, "");
const card = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#E3F4F1"/>
  <rect x="80" y="155" width="320" height="320" rx="72" fill="#2E9D8F"/>
  <g transform="translate(140 215) scale(2)">${markInner
    .replace(/stroke="#2E9D8F"/g, 'stroke="#FFFFFF"')}</g>
  <text x="460" y="300" font-family="Helvetica Neue, Arial, sans-serif" font-weight="800" font-size="104" fill="#14302C" letter-spacing="-2">TinyDoer</text>
  <text x="464" y="385" font-family="PingFang TC, Heiti TC, sans-serif" font-weight="600" font-size="56" fill="#5C6F6B">日日微動</text>
  <text x="464" y="465" font-family="PingFang TC, Heiti TC, sans-serif" font-weight="600" font-size="38" fill="#0F5E55">每天 5 分鐘的居家和辦公室微運動</text>
</svg>`;
await sharp(Buffer.from(card))
  .flatten({ background: "#E3F4F1" })
  .png()
  .toFile(path("static/img/social-card.png").pathname);

console.log("icons written");
