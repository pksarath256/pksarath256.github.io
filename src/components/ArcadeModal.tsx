"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Volume2, VolumeX, X } from "lucide-react";

type GameId = "snake" | "breakout" | "dodger";

interface ArcadeModalProps {
  initialGame: GameId;
  onClose: () => void;
}

export function ArcadeModal({ initialGame, onClose }: ArcadeModalProps) {
  const [game, setGame] = useState<GameId>(initialGame);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [muted, setMuted] = useState(false);
  const [runKey, setRunKey] = useState(0);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  const playBeep = (freq: number, duration = 0.06) => {
    if (muted) return;
    try {
      const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
      const ctx = new AudioCtx();
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.value = 0.05;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      osc.stop(ctx.currentTime + duration);
    } catch {
      // AudioContext may be blocked before interaction
    }
  };

  useEffect(() => {
    setScore(0);
    setGameOver(false);
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 420;
    const H = 300;
    let rafId = 0;
    let stopped = false;

    const keys: Record<string, boolean> = {};
    const onKeyDown = (e: KeyboardEvent) => {
      if (["ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight", " "].includes(e.key)) {
        e.preventDefault();
      }
      keys[e.key] = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keys[e.key] = false;
    };
    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);

    if (game === "snake") {
      const grid = 20;
      const cols = W / grid;
      const rows = H / grid;
      let snake = [
        { x: 10, y: 7 },
        { x: 9, y: 7 },
        { x: 8, y: 7 },
      ];
      let dir = { x: 1, y: 0 };
      let nextDir = { x: 1, y: 0 };
      let food = { x: 15, y: 7 };
      let lastTick = 0;

      const handleSnakeKey = (e: KeyboardEvent) => {
        if (e.key === "ArrowUp" && dir.y === 0) nextDir = { x: 0, y: -1 };
        if (e.key === "ArrowDown" && dir.y === 0) nextDir = { x: 0, y: 1 };
        if (e.key === "ArrowLeft" && dir.x === 0) nextDir = { x: -1, y: 0 };
        if (e.key === "ArrowRight" && dir.x === 0) nextDir = { x: 1, y: 0 };
      };
      window.addEventListener("keydown", handleSnakeKey);

      const loop = (ts: number) => {
        if (stopped) return;
        if (ts - lastTick > 110) {
          lastTick = ts;
          dir = nextDir;
          const head = { x: snake[0].x + dir.x, y: snake[0].y + dir.y };

          if (
            head.x < 0 ||
            head.x >= cols ||
            head.y < 0 ||
            head.y >= rows ||
            snake.some((s) => s.x === head.x && s.y === head.y)
          ) {
            playBeep(160, 0.2);
            setGameOver(true);
            return;
          }

          snake = [head, ...snake];
          if (head.x === food.x && head.y === food.y) {
            playBeep(520, 0.06);
            setScore((s) => s + 10);
            food = {
              x: Math.floor(Math.random() * cols),
              y: Math.floor(Math.random() * rows),
            };
          } else {
            snake.pop();
          }

          ctx.fillStyle = "#18181B";
          ctx.fillRect(0, 0, W, H);
          ctx.fillStyle = "#DC6C43";
          ctx.beginPath();
          ctx.arc(food.x * grid + grid / 2, food.y * grid + grid / 2, 7, 0, Math.PI * 2);
          ctx.fill();

          snake.forEach((seg, i) => {
            ctx.fillStyle = i === 0 ? "#FAF7F2" : "#B8C7B2";
            ctx.fillRect(seg.x * grid + 2, seg.y * grid + 2, grid - 4, grid - 4);
          });
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);

      return () => {
        stopped = true;
        cancelAnimationFrame(rafId);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
        window.removeEventListener("keydown", handleSnakeKey);
      };
    }

    if (game === "breakout") {
      let paddleX = W / 2 - 42;
      const paddleW = 84;
      let ball = { x: W / 2, y: H - 45, vx: 3.2, vy: -3.2 };
      const bricks: { x: number; y: number; w: number; h: number; alive: boolean }[] = [];
      for (let r = 0; r < 4; r++) {
        for (let c = 0; c < 7; c++) {
          bricks.push({ x: 16 + c * 56, y: 24 + r * 22, w: 48, h: 14, alive: true });
        }
      }

      const loop = () => {
        if (stopped) return;
        if (keys["ArrowLeft"]) paddleX = Math.max(0, paddleX - 5.5);
        if (keys["ArrowRight"]) paddleX = Math.min(W - paddleW, paddleX + 5.5);

        ball.x += ball.vx;
        ball.y += ball.vy;

        if (ball.x < 7 || ball.x > W - 7) {
          ball.vx *= -1;
          playBeep(360, 0.04);
        }
        if (ball.y < 7) {
          ball.vy *= -1;
          playBeep(360, 0.04);
        }
        if (
          ball.y > H - 26 &&
          ball.y < H - 14 &&
          ball.x > paddleX &&
          ball.x < paddleX + paddleW &&
          ball.vy > 0
        ) {
          ball.vy *= -1;
          playBeep(440, 0.05);
        }
        if (ball.y > H + 10) {
          playBeep(150, 0.2);
          setGameOver(true);
          return;
        }

        bricks.forEach((b) => {
          if (
            b.alive &&
            ball.x > b.x &&
            ball.x < b.x + b.w &&
            ball.y > b.y &&
            ball.y < b.y + b.h
          ) {
            b.alive = false;
            ball.vy *= -1;
            playBeep(620, 0.06);
            setScore((s) => s + 15);
          }
        });

        ctx.fillStyle = "#18181B";
        ctx.fillRect(0, 0, W, H);
        bricks.forEach((b, idx) => {
          if (!b.alive) return;
          ctx.fillStyle = idx % 2 === 0 ? "#DC6C43" : "#B8C7B2";
          ctx.fillRect(b.x, b.y, b.w, b.h);
        });
        ctx.fillStyle = "#FAF7F2";
        ctx.fillRect(paddleX, H - 20, paddleW, 10);
        ctx.beginPath();
        ctx.arc(ball.x, ball.y, 6, 0, Math.PI * 2);
        ctx.fillStyle = "#F9E7DF";
        ctx.fill();

        if (bricks.every((b) => !b.alive)) {
          setGameOver(true);
          return;
        }
        rafId = requestAnimationFrame(loop);
      };
      rafId = requestAnimationFrame(loop);

      return () => {
        stopped = true;
        cancelAnimationFrame(rafId);
        window.removeEventListener("keydown", onKeyDown);
        window.removeEventListener("keyup", onKeyUp);
      };
    }

    // Astro Dodger
    let shipX = W / 2;
    let tick = 0;
    const obstacles: { x: number; y: number; r: number; speed: number }[] = [];

    const loop = () => {
      if (stopped) return;
      tick++;
      if (keys["ArrowLeft"]) shipX = Math.max(18, shipX - 5);
      if (keys["ArrowRight"]) shipX = Math.min(W - 18, shipX + 5);

      if (tick % 20 === 0) {
        obstacles.push({
          x: 16 + Math.random() * (W - 32),
          y: -14,
          r: 10 + Math.random() * 10,
          speed: 2.5 + Math.min(3.5, tick / 350),
        });
      }

      if (tick % 30 === 0) setScore((s) => s + 5);

      ctx.fillStyle = "#18181B";
      ctx.fillRect(0, 0, W, H);

      for (const o of obstacles) {
        o.y += o.speed;
        ctx.beginPath();
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2);
        ctx.fillStyle = "#DC6C43";
        ctx.fill();

        const dx = o.x - shipX;
        const dy = o.y - (H - 28);
        if (Math.hypot(dx, dy) < o.r + 11) {
          playBeep(150, 0.2);
          setGameOver(true);
          return;
        }
      }

      // Draw Ship
      ctx.beginPath();
      ctx.moveTo(shipX, H - 42);
      ctx.lineTo(shipX - 12, H - 18);
      ctx.lineTo(shipX + 12, H - 18);
      ctx.closePath();
      ctx.fillStyle = "#FAF7F2";
      ctx.fill();

      rafId = requestAnimationFrame(loop);
    };
    rafId = requestAnimationFrame(loop);

    return () => {
      stopped = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
    };
  }, [game, runKey, muted]);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-charcoal-900/60 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="w-full max-w-lg rounded-3xl border border-parchment-300 bg-parchment-50 p-5 shadow-2xl sm:p-6"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b border-parchment-200 pb-3">
          <div>
            <div className="font-mono text-[10px] font-semibold uppercase tracking-wider text-terracotta-600">
              HTML5 CANVAS ARCADE LAB
            </div>
            <h3 className="text-lg font-bold text-charcoal-900">Mini-Games</h3>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setMuted((m) => !m)}
              className="rounded-xl border border-parchment-300 bg-parchment-100 p-2 text-charcoal-700 hover:text-charcoal-900"
              aria-label="Toggle sound"
            >
              {muted ? <VolumeX className="h-4 w-4" /> : <Volume2 className="h-4 w-4" />}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="rounded-xl border border-parchment-300 bg-parchment-100 p-2 text-charcoal-700 hover:text-charcoal-900"
              aria-label="Close arcade"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Game Switcher */}
        <div className="mt-4 flex flex-wrap items-center justify-between gap-2">
          <div className="flex gap-1.5">
            {(
              [
                { id: "snake", label: "🐍 Snake" },
                { id: "breakout", label: "🧱 Breakout" },
                { id: "dodger", label: "🚀 Dodger" },
              ] as const
            ).map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => setGame(item.id)}
                className={`rounded-xl px-3 py-1.5 text-xs font-semibold transition ${
                  game === item.id
                    ? "bg-charcoal-900 text-parchment-100"
                    : "border border-parchment-300 bg-parchment-100 text-charcoal-700"
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="flex items-center gap-2">
            <span className="rounded-lg bg-parchment-200 px-2.5 py-1 font-mono text-xs font-bold text-charcoal-900">
              SCORE: {score}
            </span>
            <button
              type="button"
              onClick={() => setRunKey((k) => k + 1)}
              className="inline-flex items-center gap-1 rounded-lg border border-parchment-300 bg-parchment-100 px-2.5 py-1 text-xs font-semibold text-charcoal-800 hover:border-charcoal-900"
            >
              <RotateCcw className="h-3 w-3" />
              Restart
            </button>
          </div>
        </div>

        {/* Canvas */}
        <div className="relative mt-4 overflow-hidden rounded-2xl border border-charcoal-800 bg-charcoal-900">
          <canvas ref={canvasRef} width={420} height={300} className="block w-full" />
          {gameOver && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-charcoal-900/80 text-parchment-100">
              <div className="font-mono text-xs uppercase tracking-widest text-terracotta-500">
                Run Complete
              </div>
              <div className="mt-1 text-2xl font-extrabold">Final Score: {score}</div>
              <button
                type="button"
                onClick={() => setRunKey((k) => k + 1)}
                className="mt-4 rounded-xl bg-terracotta-600 px-4 py-2 text-xs font-semibold text-parchment-50 hover:bg-terracotta-500"
              >
                Play Again
              </button>
            </div>
          )}
        </div>

        <p className="mt-3 text-center font-mono text-[11px] text-charcoal-500">
          Use Arrow Keys (← ↑ ↓ →) to play
        </p>
      </div>
    </div>
  );
}
