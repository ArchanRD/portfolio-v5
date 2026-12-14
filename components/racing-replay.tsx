"use client";

import { useEffect, useRef, useState } from "react";
import laps from "@/content/monza-replay.json";

const [early, late] = laps;
const playbackRate = 8;
const width = 900;
const height = 530;
const points = laps.flatMap((lap) => lap.points);
const xs = points.map(([x]) => x);
const ys = points.map(([, y]) => y);
const left = Math.min(...xs);
const top = Math.min(...ys);
const trackWidth = Math.max(...xs) - left;
const trackHeight = Math.max(...ys) - top;
const scale = Math.min((width - 64) / trackWidth, (height - 64) / trackHeight);

function project(x: number, y: number) {
  return [
    (x - left) * scale + (width - trackWidth * scale) / 2,
    (y - top) * scale + (height - trackHeight * scale) / 2,
  ];
}

function draw(ctx: CanvasRenderingContext2D, elapsed: number) {
  ctx.clearRect(0, 0, width, height);
  ctx.lineJoin = "round";
  ctx.lineCap = "round";
  ctx.beginPath();
  late.points.forEach(([x, y], index) => {
    const [px, py] = project(x, y);
    if (index === 0) ctx.moveTo(px, py);
    else ctx.lineTo(px, py);
  });
  ctx.strokeStyle = "#d0d0d0";
  ctx.lineWidth = 14;
  ctx.stroke();
  ctx.strokeStyle = "#f9f9f9";
  ctx.lineWidth = 2;
  ctx.stroke();

  laps.forEach((lap, index) => {
    const frame = Math.min(elapsed, lap.seconds) / lap.interval;
    const start = Math.floor(frame);
    const [x, y] = lap.points[start];
    const [nextX, nextY] = lap.points[start + 1] ?? lap.points[start];
    const t = frame - start;
    const [px, py] = project(x + (nextX - x) * t, y + (nextY - y) * t);
    ctx.beginPath();
    ctx.arc(px, py, index === 0 ? 10 : 6, 0, Math.PI * 2);
    ctx.fillStyle = index === 0 ? "#fafafa" : "#202020";
    ctx.fill();
    ctx.lineWidth = 3;
    ctx.strokeStyle = "#202020";
    ctx.stroke();
  });
}

function RacingReplay() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  const [status, setStatus] = useState<"ready" | "playing" | "paused" | "finished">("ready");

  useEffect(() => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    draw(ctx, elapsed.current);
    if (status !== "playing") return;

    const offset = elapsed.current;
    const start = performance.now();
    let frameId: number;

    function tick(now: number) {
      if (!ctx) return;
      const playedSeconds = Math.max(0, now - start) * playbackRate / 1000;
      elapsed.current = Math.min(early.seconds, offset + playedSeconds);
      draw(ctx, elapsed.current);
      if (elapsed.current >= early.seconds) {
        setStatus("finished");
      } else {
        frameId = requestAnimationFrame(tick);
      }
    }

    frameId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frameId);
  }, [status]);

  function togglePlayback() {
    if (status === "playing") {
      setStatus("paused");
    } else {
      if (status === "finished") elapsed.current = 0;
      setStatus("playing");
    }
  }

  return (
    <figure className="racing-replay" aria-labelledby="replay-title">
      <figcaption>
        <h4 id="replay-title">Monza lap comparison</h4>
        <p>Two recorded first laps from the same training run, played at 8× speed.</p>
      </figcaption>
      <canvas ref={canvasRef} width={width} height={height} aria-hidden="true" />
      <div className="replay-controls">
        <button type="button" onClick={togglePlayback}>
          {status === "playing" ? "Pause" : status === "paused" ? "Resume" : status === "finished" ? "Replay" : "Play replay"}
        </button>
        <ul className="replay-laps mono">
          {laps.map((lap, index) => (
            <li key={lap.iteration}>
              <span className={index === 0 ? "lap-marker" : "lap-marker lap-marker-filled"} aria-hidden="true" />
              Iteration {lap.iteration} · {lap.seconds.toFixed(2)} s
            </li>
          ))}
        </ul>
      </div>
    </figure>
  );
}

export function RacingReplayDisclosure() {
  const [open, setOpen] = useState(false);

  return (
    <details className="replay-disclosure" onToggle={(event) => setOpen(event.currentTarget.open)}>
      <summary>Monza lap replay</summary>
      {open && <RacingReplay />}
    </details>
  );
}
