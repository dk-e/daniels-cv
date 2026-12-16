"use client";

import { useEffect, useRef, useState } from "react";
import { isFestive } from "./festive";
import { startSky } from "./renderer";
import { dateAtHour, FAIR_WEATHER, formatHour, localHour, swatch } from "./sky";

function dayGradient() {
  const now = new Date();
  const stops = Array.from({ length: 49 }, (_, i) =>
    swatch(dateAtHour(Math.min(i / 2, 23.99), now)),
  );
  return `linear-gradient(to right, ${stops.join(", ")})`;
}

/** The Manchester skyline from dann.my, with a slider for the time of day. */
export function Skyline() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const skyRef = useRef<ReturnType<typeof startSky>>(null);
  const chosenHour = useRef<number | null>(null);
  const [hour, setHour] = useState<number | null>(null);
  const [liveHour, setLiveHour] = useState<number | null>(null);
  const [track, setTrack] = useState<string>();

  useEffect(() => {
    const tick = () => setLiveHour(localHour());
    tick();
    setTrack(dayGradient());
    const clock = setInterval(tick, 15_000);
    const sky = startSky(
      canvasRef.current!,
      {
        date: () =>
          chosenHour.current === null
            ? new Date()
            : dateAtHour(chosenHour.current),
        weather: () => FAIR_WEATHER,
        festive: () => isFestive(),
      },
      () => {},
    );
    skyRef.current = sky;
    return () => {
      clearInterval(clock);
      sky?.stop();
    };
  }, []);

  const choose = (next: number | null) => {
    chosenHour.current = next;
    setHour(next);
    skyRef.current?.refresh();
  };

  const shown = hour ?? liveHour ?? 12;
  return (
    <div className="exhibit skyline no-print">
      <canvas ref={canvasRef} aria-hidden="true" />
      <div className="skyline-controls">
        <input
          type="range"
          min={0}
          max={23.75}
          step={0.25}
          value={shown}
          aria-label="Time of day in Manchester"
          aria-valuetext={formatHour(shown)}
          style={{ backgroundImage: track }}
          onChange={(event) => choose(Number(event.target.value))}
        />
        <p>
          {liveHour !== null && <span>{formatHour(shown)}</span>}
          {hour === null ? (
            " now"
          ) : (
            <button type="button" onClick={() => choose(null)}>
              Back to now
            </button>
          )}
        </p>
      </div>
    </div>
  );
}
