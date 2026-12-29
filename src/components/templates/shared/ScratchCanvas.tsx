"use client";

import React, { useEffect, useRef, useState } from "react";

interface ScratchCanvasProps {
  width: number;
  height: number;
  brushRadius?: number;
  threshold?: number;
  label?: string;
  className?: string;
  onFirstScratch?: () => void;
  onReveal?: () => void;
}

export function ScratchCanvas({
  width,
  height,
  brushRadius = 26,
  threshold = 0.22,
  label,
  className,
  onFirstScratch,
  onReveal,
}: ScratchCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const drawingRef = useRef(false);
  const scratchedOnceRef = useRef(false);
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const grad = ctx.createLinearGradient(0, 0, width, height);
    grad.addColorStop(0, "#c9972f");
    grad.addColorStop(0.28, "#f6e2a0");
    grad.addColorStop(0.5, "#d9ab3c");
    grad.addColorStop(0.75, "#f9edc0");
    grad.addColorStop(1, "#b9862a");

    ctx.globalCompositeOperation = "source-over";
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, width, height);

    for (let i = 0; i < 85; i++) {
      const x = Math.random() * width;
      const y = Math.random() * height;
      const r = Math.random() * 1.6 + 0.5;
      ctx.fillStyle = i % 3 === 0 ? "rgba(255,255,255,0.45)" : "rgba(140,100,20,0.22)";
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();
    }

    if (label) {
      ctx.font = "600 15px 'Playfair Display', Georgia, serif";
      ctx.fillStyle = "rgba(90, 60, 10, 0.78)";
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
      ctx.fillText(label, width / 2, height / 2);
    }
  }, [width, height, label]);

  const checkProgress = () => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const pixels = ctx.getImageData(0, 0, width, height).data;
    let cleared = 0;
    const step = 16;
    let total = 0;
    for (let i = 3; i < pixels.length; i += 4 * step) {
      total++;
      if (pixels[i] === 0) cleared++;
    }
    if (total > 0 && cleared / total > threshold) {
      setRevealed(true);
      onReveal?.();
    }
  };

  const scratchAt = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas || revealed) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    const rect = canvas.getBoundingClientRect();
    const x = ((clientX - rect.left) / rect.width) * width;
    const y = ((clientY - rect.top) / rect.height) * height;

    if (!scratchedOnceRef.current) {
      scratchedOnceRef.current = true;
      onFirstScratch?.();
    }

    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, brushRadius, 0, Math.PI * 2);
    ctx.fill();
  };

  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className={className}
      style={{
        opacity: revealed ? 0 : 1,
        pointerEvents: revealed ? "none" : "auto",
        transition: "opacity 0.6s ease",
        touchAction: "none",
      }}
      onPointerDown={(e) => {
        drawingRef.current = true;
        (e.currentTarget as HTMLCanvasElement).setPointerCapture(e.pointerId);
        scratchAt(e.clientX, e.clientY);
      }}
      onPointerMove={(e) => {
        if (!drawingRef.current) return;
        scratchAt(e.clientX, e.clientY);
      }}
      onPointerUp={() => {
        drawingRef.current = false;
        checkProgress();
      }}
      onPointerCancel={() => {
        drawingRef.current = false;
      }}
    />
  );
}
