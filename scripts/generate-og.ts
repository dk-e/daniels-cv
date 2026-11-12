import sharp from "sharp";
import { cv } from "../src/content/cv.ts";

const escape = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#f1f2f0"/>
<rect x="120" y="55" width="960" height="650" rx="2" fill="white" stroke="#dfe2dd"/>
<path d="M190 55h46" stroke="#365b7f" stroke-width="4"/>
<text x="190" y="174" font-family="Arial,sans-serif" font-size="51" font-weight="700" letter-spacing="-2" fill="#262b2f">${escape(cv.name)}</text>
<text x="190" y="217" font-family="Arial,sans-serif" font-size="21" fill="#4c5760">${escape(cv.email)}  |  ${escape(cv.phone)}</text>
<text x="190" y="252" font-family="Arial,sans-serif" font-size="21" fill="#4c5760">${escape(cv.domain)}  |  Curriculum vitae</text>
<text x="190" y="333" font-family="Arial,sans-serif" font-size="17" font-weight="700" letter-spacing="2" fill="#365b7f">PROFILE</text><path d="M300 327h710" stroke="#e3e7eb"/>
<text x="190" y="378" font-family="Arial,sans-serif" font-size="24" fill="#262b2f">${escape(cv.role)}</text>
<text x="190" y="420" font-family="Arial,sans-serif" font-size="23" fill="#4c5760">Manchester Metropolitan University</text>
<text x="190" y="496" font-family="Arial,sans-serif" font-size="17" font-weight="700" letter-spacing="2" fill="#365b7f">EDUCATION</text><path d="M330 490h680" stroke="#e3e7eb"/>
<text x="190" y="541" font-family="Arial,sans-serif" font-size="23" fill="#262b2f">${escape(cv.education[0].institution)}</text>
<text x="190" y="581" font-family="Arial,sans-serif" font-size="21" fill="#4c5760">BSc (Hons) Cyber Security</text>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("Generated public/og-image.png from src/content/cv.ts");
