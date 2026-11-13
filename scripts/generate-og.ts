import sharp from "sharp";
import { cv } from "../src/content/cv.ts";

const escape = (text: string) =>
  text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
function wrap(text: string, length: number) {
  const lines: string[] = [];
  for (const word of text.split(" ")) {
    if (!lines.length || lines.at(-1)!.length + word.length + 1 > length)
      lines.push(word);
    else lines[lines.length - 1] += ` ${word}`;
  }
  return lines;
}
const textLines = (
  text: string,
  length: number,
  x: number,
  y: number,
  lineHeight: number,
) =>
  wrap(text, length)
    .map(
      (line, i) =>
        `<tspan x="${x}" y="${y + i * lineHeight}">${escape(line)}</tspan>`,
    )
    .join("");
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="#fffefa"/>
<text x="60" y="52" font-family="Arial,sans-serif" font-size="17" fill="#2b2a27"><tspan font-weight="700">${escape(cv.firstName.toUpperCase())}</tspan> ${escape(cv.lastName)} ©</text>
<text x="1040" y="52" font-family="Arial,sans-serif" font-size="16" fill="#66645b">${escape(cv.domain)}</text>
<text x="60" y="142" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2b2a27">${escape(cv.name)}</text>
<text font-family="Arial,sans-serif" font-size="17" fill="#66645b">${textLines(cv.role, 23, 60, 176, 25)}${textLines(cv.education[0].institution, 23, 60, 248, 25)}</text>
<text x="60" y="356" font-family="Arial,sans-serif" font-size="14" fill="#66645b">${escape(cv.email)}</text>
<text x="60" y="385" font-family="Arial,sans-serif" font-size="14" fill="#66645b">${escape(cv.links.personal.label)}</text>
<text x="340" y="178" font-family="Georgia,Times New Roman,serif" font-size="80" letter-spacing="-4" fill="#2b2a27">${escape(cv.name)}</text>
<text x="340" y="253" font-family="Arial,sans-serif" font-size="15" fill="#66645b">Profile</text><path d="M340 264h800" stroke="#393831"/>
<text font-family="Arial,sans-serif" font-size="18" fill="#2b2a27">${textLines(cv.profile, 83, 340, 296, 28)}</text>
<text x="340" y="495" font-family="Arial,sans-serif" font-size="15" fill="#66645b">Education</text><path d="M340 506h800" stroke="#393831"/>
<text x="340" y="542" font-family="Arial,sans-serif" font-size="19" font-weight="700" fill="#2b2a27">${escape(cv.education[0].institution)}</text>
<text x="340" y="574" font-family="Arial,sans-serif" font-size="17" fill="#66645b">${escape(cv.education[0].description.split(" | ")[0])}</text><path d="M340 599h800" stroke="#e4e1d7"/>
</svg>`;
await sharp(Buffer.from(svg)).png().toFile("public/og-image.png");
console.log("Generated public/og-image.png from src/content/cv.ts");
