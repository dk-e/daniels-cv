import sharp from "sharp";
import { cv } from "../src/content/cv.ts";

const escape = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#fbfaf8"/>
<circle cx="1080" cy="300" r="270" fill="#f0f3fa"/><circle cx="1080" cy="300" r="200" fill="none" stroke="#d8dfee"/><circle cx="1080" cy="300" r="130" fill="none" stroke="#d8dfee"/>
<rect x="74" y="64" width="48" height="48" rx="12" fill="#222725"/><text x="84" y="96" font-family="Arial,sans-serif" font-weight="700" font-size="24" fill="white">${escape(cv.initials)}</text><text x="140" y="96" font-family="Arial,sans-serif" font-size="23" font-weight="600" fill="#222725">${escape(cv.domain)}</text>
<text x="74" y="260" font-family="Arial,sans-serif" font-size="88" letter-spacing="-5" fill="#222725">${escape(cv.firstName)}</text><text x="74" y="355" font-family="Arial,sans-serif" font-size="88" letter-spacing="-5" fill="#222725">${escape(cv.lastName)}<tspan fill="#294bd6">.</tspan></text>
<text x="78" y="420" font-family="Arial,sans-serif" font-size="26" fill="#666c68">${escape(cv.role)}</text>
<line x1="78" x2="1122" y1="510" y2="510" stroke="#e4e5df"/><circle cx="86" cy="557" r="6" fill="#4f8c69"/><text x="108" y="564" font-family="Arial,sans-serif" font-size="20" fill="#222725">${escape(cv.availability)}</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("Generated public/og-image.png from src/content/cv.ts");
