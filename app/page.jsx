"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import "./globals.css";

const DURATION_MS = 30_000; // 30 seconds

export default function Page() {
  const fullText = useMemo(
    () =>
      [
        "On a bright morning, Spider-Man swung into the park with a cheerful whoosh!",
        "There, Pikachu zipped by with tiny sparks and the happiest little " +
          "\"Pika!\"",
        "A gust of wind tumbled a red kite into a tall tree.",
        "Spider-Man shot a gentle web to steady the kite, while Pikachu gave a warm, crackly pep spark?just enough courage, not a shock!",
        "Together they counted: one swing, two swings... and the kite floated free.",
        "The kids cheered, and Spider-Man bowed with a grin.",
        "Pikachu did a twirly victory hop and nuzzled a shy toddler?s hand.",
        "As the sun glowed like a gold badge in the sky, the park felt braver and kinder.",
        "Spider-Man waved, Pikachu squeaked, and both promised: if you ever need a friend, we?ll be there in a flash!",
      ].join(" \n\n"),
    []
  );

  const totalChars = fullText.length;
  const [isRunning, setIsRunning] = useState(false);
  const [progress, setProgress] = useState(0);
  const [visibleChars, setVisibleChars] = useState(0);
  const rafRef = useRef(null);
  const startRef = useRef(0);

  const start = () => {
    setIsRunning(true);
    setProgress(0);
    setVisibleChars(0);
    startRef.current = performance.now();
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    rafRef.current = requestAnimationFrame(tick);
  };

  const pause = () => {
    setIsRunning(false);
  };

  const reset = () => {
    setIsRunning(false);
    setProgress(0);
    setVisibleChars(0);
    startRef.current = 0;
  };

  const tick = (now) => {
    if (!isRunning) return;
    const elapsed = now - startRef.current;
    const clamped = Math.min(1, elapsed / DURATION_MS);
    setProgress(clamped);
    setVisibleChars(Math.floor(totalChars * clamped));
    if (clamped < 1) {
      rafRef.current = requestAnimationFrame(tick);
    } else {
      setIsRunning(false);
    }
  };

  useEffect(() => {
    if (!isRunning) return;
    rafRef.current = requestAnimationFrame(tick);
    return () => {
      if (rafRef.current) cancelAnimationFrame(rafRef.current);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isRunning]);

  const secondsLeft = Math.max(0, Math.ceil((1 - progress) * 30));
  const shown = fullText.slice(0, visibleChars);

  return (
    <div className="container">
      <header className="header">
        <h1 className="title">Spider-Man & Pikachu: A 30?Second Story</h1>
        <p className="subtitle">Hit start and watch the story unfold in 30 seconds.</p>
        <div className="icon-row" aria-hidden>
          <span className="icon">???</span>
          <span className="icon">?</span>
          <span className="icon">??</span>
        </div>
      </header>

      <section className="timer" role="status" aria-live="polite">
        <span className="badge">Time Left: {secondsLeft}s</span>
        <div className="progress" style={{ flex: 1 }}>
          <div className="progress-bar" style={{ width: `${Math.floor(progress * 100)}%` }} />
        </div>
      </section>

      <div className="controls">
        <button className="button" onClick={start} disabled={isRunning}>
          {isRunning ? "Running?" : "Start 30s Story"}
        </button>
        <button className="button secondary" onClick={pause} disabled={!isRunning}>
          Pause
        </button>
        <button className="button secondary" onClick={reset} disabled={isRunning && progress < 1}>
          Reset
        </button>
      </div>

      <article className="story-box" aria-label="Story text">
        <div className="story-text">{shown}</div>
      </article>

      <p className="footer">Kind, brave, and bright?just like you. ??</p>
    </div>
  );
}
