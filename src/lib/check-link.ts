/** A small version of LinkLens: https://linklens-one.vercel.app/ */

type Range = readonly [start: number, end: number];

export type Finding = {
  id: string;
  text: string;
  severe: boolean;
  ranges: Range[];
};

export type LinkCheck = {
  destination: string;
  score: number;
  findings: Finding[];
};

const RISKY_SUFFIXES =
  /\.(ru|zip|cc|tv|xxx|xyz|cn|tk|top|gq|work|review|ml|cf|ga|pp\.ua)$/i;
const COUNTRY_SUFFIX =
  /\.(ac|co|com|edu|gov|ltd|net|nhs|org|plc|pp|sch)\.[a-z]{2}$/i;
const PUSHY_WORDS = /login|verify|update|secure|account|free/gi;
const IP_ADDRESS = /^((\d{1,3}\.){3}\d{1,3}|\[[0-9a-f:.]+\])$/i;

export function checkLink(link: string): LinkCheck | null {
  const parts = link.match(
    /^(https?:\/\/)?([^/?#]*@)?(\[[^\]]*\]|[^/?#:]+)(:\d+)?([/?#].*)?$/i,
  );
  if (!parts) return null;
  const [, scheme = "", userinfo = "", host = "", , rest = ""] = parts;
  try {
    new URL(scheme ? link : `https://${link}`);
  } catch {
    return null;
  }
  const isIp = IP_ADDRESS.test(host);
  if (!isIp && !/[^.]\.[^.]/.test(host)) return null;

  const findings: Finding[] = [];
  let score = 100;
  const flag = (
    id: string,
    cost: number,
    severe: boolean,
    text: string,
    ...ranges: Range[]
  ) => {
    score -= cost;
    findings.push({ id, text, severe, ranges });
  };

  const userStart = scheme.length;
  const hostStart = userStart + userinfo.length;
  const hostEnd = hostStart + host.length;

  const labels = host.split(".");
  const siteLabels = COUNTRY_SUFFIX.test(host) ? 3 : 2;
  const site = isIp ? host : labels.slice(-siteLabels).join(".");
  const siteStart = hostEnd - site.length;

  if (/^http:/i.test(scheme))
    flag(
      "http",
      15,
      false,
      "Not encrypted. Anyone on the same network could read it or change it.",
      [0, scheme.length],
    );

  if (userinfo)
    flag(
      "userinfo",
      25,
      true,
      "A decoy. Browsers don’t treat anything before the @ as the address.",
      [userStart, hostStart],
    );

  if (isIp) {
    flag(
      "ip",
      25,
      true,
      "A bare IP address. A company would normally send you to its name.",
      [hostStart, hostEnd],
    );
  } else {
    const subdomain = host.slice(0, -site.length);
    if (subdomain && !/^www\.$/i.test(subdomain))
      flag(
        "subdomain",
        8,
        false,
        `Just a subdomain. Whoever owns ${site} can write anything here.`,
        [hostStart, siteStart],
      );

    const suffix = host.match(RISKY_SUFFIXES)?.[0];
    if (suffix)
      flag(
        "suffix",
        30,
        true,
        /zip/i.test(suffix)
          ? "Looks like a file, but it’s a real web address ending."
          : "An ending that turns up often in phishing and spam.",
        [hostEnd - suffix.length, hostEnd],
      );

    if (/[^\x00-\x7f]|(^|\.)xn--/i.test(host))
      flag(
        "lookalike",
        30,
        true,
        "Contains characters that can pass for ordinary letters.",
        [hostStart, hostEnd],
      );

    if (/(^|\.)duckdns\.org$/i.test(host))
      flag(
        "duckdns",
        40,
        true,
        "Free dynamic DNS, so anyone could be behind it.",
        [siteStart, hostEnd],
      );

    const hyphens = [...host.matchAll(/(?<!xn-?)-/gi)];
    if (hyphens.length)
      flag(
        "hyphens",
        hyphens.length === 1 ? 5 : Math.min(20, hyphens.length * 3),
        false,
        "Hyphens are a cheap way to imitate a name that’s already taken.",
        ...hyphens.map(({ index }): Range => [
          hostStart + index,
          hostStart + index + 1,
        ]),
      );
  }

  const restStart = link.length - rest.length;
  const words = [...rest.matchAll(PUSHY_WORDS)];
  if (words.length)
    flag(
      "wording",
      10,
      false,
      "Wording that phishing pages like to use.",
      ...words.map(({ index, 0: word }): Range => [
        restStart + index,
        restStart + index + word.length,
      ]),
    );

  if (link.length > 150)
    flag(
      "long",
      5,
      false,
      "Very long, which makes the real address easy to miss.",
    );

  return {
    destination: site.toLowerCase(),
    score: Math.max(0, score),
    findings,
  };
}
