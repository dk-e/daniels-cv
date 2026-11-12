import sharp from "sharp";
import { cv } from "../src/content/cv.ts";

const escape = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#f2f3f5"/>
<defs><linearGradient id="header" x1="0" x2="1"><stop stop-color="#fcfcff"/><stop offset="1" stop-color="#f0f3fc"/></linearGradient></defs>
<rect x="120" y="55" width="960" height="650" rx="9" fill="white" stroke="#dfe2dd"/>
<path d="M129 55h942a9 9 0 0 1 9 9v226H120V64a9 9 0 0 1 9-9Z" fill="url(#header)"/>
<path d="M190 55h46" stroke="#3556b0" stroke-width="4"/>
<text x="190" y="174" font-family="Arial,sans-serif" font-size="51" font-weight="700" letter-spacing="-2" fill="#262b2f">${escape(cv.name)}<tspan fill="#3556b0">.</tspan></text>
<text x="190" y="217" font-family="Arial,sans-serif" font-size="21" fill="#4c5760">${escape(cv.email)}  |  ${escape(cv.phone)}</text>
<text x="190" y="252" font-family="Arial,sans-serif" font-size="21" fill="#4c5760">${escape(cv.domain)}  |  Curriculum vitae</text>
<g transform="translate(960 152)"><circle r="45" fill="none" stroke="#d4def1"/><rect x="-26" y="-26" width="52" height="52" rx="14" fill="white" stroke="#e4e9f5" transform="rotate(-6)"/><path d="M0-14 12-9v11c0 8-12 15-12 15S-12 10-12 2V-9Z M-6-1l4 4 8-8" fill="none" stroke="#3556b0" stroke-width="1.7" stroke-linejoin="round"/><circle cx="34" cy="31" r="3" fill="#6d86d0"/></g>
<text x="190" y="333" font-family="Arial,sans-serif" font-size="17" font-weight="700" letter-spacing="2" fill="#3556b0">PROFILE</text><path d="M300 327h710" stroke="#e3e7eb"/>
<text x="190" y="378" font-family="Arial,sans-serif" font-size="24" fill="#262b2f">${escape(cv.role)}</text>
<text x="190" y="420" font-family="Arial,sans-serif" font-size="23" fill="#4c5760">Manchester Metropolitan University</text>
<text x="190" y="496" font-family="Arial,sans-serif" font-size="17" font-weight="700" letter-spacing="2" fill="#3556b0">EDUCATION</text><path d="M330 490h680" stroke="#e3e7eb"/>
<text x="190" y="541" font-family="Arial,sans-serif" font-size="23" fill="#262b2f">${escape(cv.education[0].institution)}</text>
<text x="190" y="581" font-family="Arial,sans-serif" font-size="21" fill="#4c5760">BSc (Hons) Cyber Security</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("Generated public/og-image.png from src/content/cv.ts");
