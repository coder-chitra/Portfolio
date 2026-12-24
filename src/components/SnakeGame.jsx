import React, { useEffect, useRef, useState } from "react";
import { FaArrowUp, FaArrowDown, FaArrowLeft, FaArrowRight } from "react-icons/fa";
import "./SnakeGame.css";

const SIZE = 17;
const DIRS = { up: [0, -1], down: [0, 1], left: [-1, 0], right: [1, 0] };
const KEYS = {
  ArrowUp: "up", ArrowDown: "down", ArrowLeft: "left", ArrowRight: "right",
  w: "up", s: "down", a: "left", d: "right",
};
const ARROWS = { up: <FaArrowUp />, left: <FaArrowLeft />, down: <FaArrowDown />, right: <FaArrowRight /> };
const BEST_KEY = "commit-snake-best";

const same = (a, b) => a[0] === b[0] && a[1] === b[1];

const randomFood = (snake) => {
  const free = [];
  for (let y = 0; y < SIZE; y++)
    for (let x = 0; x < SIZE; x++)
      if (!snake.some((p) => same(p, [x, y]))) free.push([x, y]);
  return free[Math.floor(Math.random() * free.length)];
};

const newGame = (status = "idle") => ({
  snake: [[5, 8], [4, 8], [3, 8]],
  food: [11, 8],
  dir: "right",
  queue: [], // turns waiting for the next ticks
  status,
});

const step = (game) => {
  if (game.status !== "playing") return game;
  const [dir = game.dir, ...queue] = game.queue;
  const [x, y] = game.snake[0];
  const head = [x + DIRS[dir][0], y + DIRS[dir][1]];
  const eating = same(head, game.food);
  // the tail moves away this tick unless the snake is eating
  const body = eating ? game.snake : game.snake.slice(0, -1);
  const hitWall = head.some((v) => v < 0 || v >= SIZE);
  if (hitWall || body.some((p) => same(p, head))) return { ...game, status: "over" };
  const snake = [head, ...body];
  if (!eating) return { ...game, snake, dir, queue };
  const food = randomFood(snake);
  return { ...game, snake, dir, queue, food: food ?? [-1, -1], status: food ? "playing" : "won" };
};

const turn = (game, next) => {
  if (game.status !== "playing" || game.queue.length >= 2) return game;
  const last = game.queue.at(-1) ?? game.dir;
  const reverse = DIRS[last][0] + DIRS[next][0] === 0 && DIRS[last][1] + DIRS[next][1] === 0;
  return next === last || reverse ? game : { ...game, queue: [...game.queue, next] };
};

const readBest = () => {
  try {
    return Number(localStorage.getItem(BEST_KEY)) || 0;
  } catch {
    return 0;
  }
};

const SnakeGame = () => {
  const [game, setGame] = useState(newGame);
  const [savedBest] = useState(readBest);
  const [sessionBest, setSessionBest] = useState(0);
  const boardRef = useRef(null);
  const touch = useRef(null);

  const score = game.snake.length - 3;
  if (score > sessionBest) setSessionBest(score);
  const best = Math.max(savedBest, sessionBest, score);
  const playing = game.status === "playing";

  useEffect(() => {
    try {
      localStorage.setItem(BEST_KEY, String(best));
    } catch {
      // storage can be blocked; the game still works
    }
  }, [best]);

  useEffect(() => {
    if (!playing) return;
    const id = setInterval(() => setGame(step), Math.max(80, 160 - score * 4));
    return () => clearInterval(id);
  }, [playing, score]);

  // pause when the visitor scrolls away or switches tab
  useEffect(() => {
    const pause = () => setGame((g) => (g.status === "playing" ? { ...g, status: "paused" } : g));
    const observer = new IntersectionObserver(([entry]) => entry.intersectionRatio < 0.5 && pause(), {
      threshold: 0.5,
    });
    observer.observe(boardRef.current);
    document.addEventListener("visibilitychange", pause);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", pause);
    };
  }, []);

  const start = () => {
    setGame((g) => (g.status === "paused" ? { ...g, status: "playing" } : newGame("playing")));
    boardRef.current.focus({ preventScroll: true });
  };

  const steer = (dir) => setGame((g) => turn(g, dir));

  // keys only work while the board is focused, so the page still scrolls normally
  const onKeyDown = (e) => {
    const dir = KEYS[e.key.length === 1 ? e.key.toLowerCase() : e.key];
    if (dir) {
      e.preventDefault();
      steer(dir);
    } else if ((e.key === " " || e.key === "Enter") && e.target === boardRef.current) {
      e.preventDefault();
      if (playing) setGame((g) => ({ ...g, status: "paused" }));
      else start();
    }
  };

  const onPointerMove = (e) => {
    if (!touch.current) return;
    const dx = e.clientX - touch.current.x;
    const dy = e.clientY - touch.current.y;
    if (Math.max(Math.abs(dx), Math.abs(dy)) < 24) return;
    steer(Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? "right" : "left") : dy > 0 ? "down" : "up");
    touch.current = { x: e.clientX, y: e.clientY };
  };

  const cells = Array.from({ length: SIZE * SIZE }, () => "");
  game.snake.forEach(([x, y], i) => {
    cells[y * SIZE + x] = i === 0 ? "head" : i % 2 ? "body" : "body alt";
  });
  if (game.food[0] >= 0) cells[game.food[1] * SIZE + game.food[0]] = "food";

  const message = {
    idle: "Eat the green squares to grow your streak",
    paused: "Paused",
    over: `Merge conflict! You made ${score} commit${score === 1 ? "" : "s"}.`,
    won: "You filled the whole graph!",
  }[game.status];
  const label = { idle: "Start", paused: "Resume", over: "Play again", won: "Play again" }[game.status];

  return (
    <div className="snake-card" onKeyDown={onKeyDown}>
      <div className="snake-header">
        <h3>🐍 Commit Snake</h3>
        <span>
          commits: <b>{score}</b> · best: <b>{best}</b>
        </span>
      </div>

      <div
        ref={boardRef}
        className={`snake-board ${playing ? "is-playing" : ""}`}
        tabIndex={0}
        role="application"
        aria-label="Commit Snake game. Use arrow keys or WASD, space to pause."
        onPointerDown={(e) => (touch.current = { x: e.clientX, y: e.clientY })}
        onPointerMove={onPointerMove}
        onPointerUp={() => (touch.current = null)}
        onPointerCancel={() => (touch.current = null)}
      >
        {cells.map((type, i) => (
          <span key={i} className={`cell ${type}`} />
        ))}
        {!playing && (
          <div className="snake-overlay">
            <p>{message}</p>
            <button type="button" onClick={start}>{label}</button>
          </div>
        )}
      </div>

      <p className="snake-hint">Arrow keys / WASD to move, space to pause. On phones, swipe or tap the arrows.</p>

      <div className="snake-pad">
        {Object.entries(ARROWS).map(([dir, icon]) => (
          <button key={dir} type="button" className={dir} aria-label={dir} onClick={() => steer(dir)}>
            {icon}
          </button>
        ))}
      </div>
    </div>
  );
};

export default SnakeGame;
