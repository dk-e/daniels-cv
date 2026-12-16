"use client";

import { useState } from "react";
import { checkLink, type Finding } from "@/lib/check-link";

const EXAMPLES = [
  { label: "Fake bank", link: "http://yourbank.com.account-check.xyz/verify" },
  { label: "Decoy name", link: "https://yourbank.com@192.0.2.44/login" },
  { label: "Normal link", link: "https://www.mmu.ac.uk/study" },
];

function verdict(score: number) {
  if (score >= 80) return "Nothing stands out";
  if (score >= 50) return "Be careful";
  return "Don’t click it";
}

/** Splits the link wherever the set of findings covering it changes. */
function segments(link: string, findings: Finding[]) {
  const edges = new Set([0, link.length]);
  for (const { ranges } of findings)
    for (const range of ranges) for (const edge of range) edges.add(edge);
  const sorted = [...edges].sort((a, b) => a - b);
  return sorted.slice(0, -1).map((start, i) => ({
    start,
    text: link.slice(start, sorted[i + 1]),
    findings: findings.filter(({ ranges }) =>
      ranges.some(([from, to]) => from <= start && start < to),
    ),
  }));
}

export function LinkChecker() {
  const [link, setLink] = useState(EXAMPLES[0].link);
  const [active, setActive] = useState<string | null>(null);
  const result = checkLink(link);
  const findings = result?.findings ?? [];

  return (
    <div className="exhibit checker no-print">
      <div className="checker-field">
        <p className="checker-link" aria-hidden="true">
          {segments(link, findings).map((segment) => (
            <span
              key={segment.start}
              data-flag={
                segment.findings.length
                  ? segment.findings.some(({ severe }) => severe)
                    ? "severe"
                    : "minor"
                  : undefined
              }
              data-active={
                segment.findings.some(({ id }) => id === active) || undefined
              }
            >
              {segment.text}
            </span>
          ))}
          {"​"}
        </p>
        <textarea
          aria-label="Link to check"
          value={link}
          rows={1}
          maxLength={400}
          spellCheck={false}
          autoCapitalize="none"
          autoCorrect="off"
          autoComplete="off"
          inputMode="url"
          placeholder="Paste a link"
          onFocus={(event) => event.target.select()}
          onKeyDown={(event) => {
            if (event.key === "Enter") event.preventDefault();
          }}
          onChange={(event) => {
            setLink(event.target.value.replace(/\s/g, ""));
            setActive(null);
          }}
        />
      </div>

      <div className="checker-result">
        <p className="checker-verdict" role="status">
          {result ? (
            <>
              <strong>{verdict(result.score)}.</strong>
              <span>
                {" "}
                Goes to {result.destination}. Scores {result.score} out of 100.
              </span>
            </>
          ) : (
            <span>
              {link
                ? "That isn’t a full web address yet."
                : "Paste any link above."}
            </span>
          )}
        </p>
        <ul>
          {findings.map((finding) => (
            <li
              key={finding.id}
              onPointerEnter={() => setActive(finding.id)}
              onPointerLeave={() => setActive(null)}
            >
              <code>
                {finding.ranges.length
                  ? [
                      ...new Set(
                        finding.ranges.map((range) => link.slice(...range)),
                      ),
                    ].join(" ")
                  : `${link.length} characters`}
              </code>
              <span>{finding.text}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="checker-examples">
        <span>Try</span>
        {EXAMPLES.map((example) => (
          <button
            key={example.label}
            type="button"
            aria-pressed={link === example.link}
            onClick={() => {
              setLink(example.link);
              setActive(null);
            }}
          >
            {example.label}
          </button>
        ))}
      </div>
    </div>
  );
}
