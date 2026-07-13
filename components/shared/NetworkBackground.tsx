"use client";
import { useEffect, useRef } from "react";

function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId: number;
    let textNodes: FloatingText[] = [];

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = Math.max(
        document.body.scrollHeight,
        document.documentElement.scrollHeight
      );
    };

    // Expanded word list for high density network mapping
    const techPhrases = [
      "Math.", "const", "function", "Interface", "bugs",
      "hunt", "Complexity", "O[nlogn]", "Computer", "Queue",
      "Stack", "Graph", "Hash", "Array", "Binary", "Tree",
      "String", "Object", "Boolean", "Null", "Promise",
      "Async", "Await", "Return", "Export", "Import",
      "Map", "Set", "Fetch", "API", "State", "Effect",
      "Props", "Hook", "Node", "Express", "Mongo", "Grid"
    ];

    class FloatingText {
      x: number;
      y: number;
      vx: number;
      vy: number;
      text: string;
      width: number;
      height: number;
      angle: number;

      constructor(text: string) {
        this.text = text;
        this.x = Math.random() * (canvas!.width - 180) + 40;
        this.y = Math.random() * (canvas!.height - 120) + 40;
        this.vx = (Math.random() - 0.5) * 0.45;
        this.vy = (Math.random() - 0.5) * 0.45;
        this.width = text.length * 7 + 20;
        this.height = 24;
        this.angle = -0.04 + Math.random() * 0.08;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 15 || this.x > canvas!.width - this.width - 15) this.vx *= -1;
        if (this.y < 15 || this.y > canvas!.height - this.height - 15) this.vy *= -1;
      }

      // Helper to grab the center pixel point for line connections
      getCenter() {
        return {
          x: this.x + this.width / 2,
          y: this.y + this.height / 2
        };
      }

      draw() {
        if (!ctx) return;
        ctx.save();

        ctx.translate(this.x + this.width / 2, this.y + this.height / 2);
        ctx.rotate(this.angle);

        const w = this.width;
        const h = this.height;
        const r = 4;

        ctx.beginPath();
        ctx.moveTo(-w / 2 + r, -h / 2);
        ctx.lineTo(w / 2 - r, -h / 2);
        ctx.lineTo(w / 2, -h / 2 + r);
        ctx.lineTo(w / 2, h / 2 - r);
        ctx.lineTo(w / 2 - r, h / 2);
        ctx.lineTo(-w / 2 + r, h / 2);
        ctx.lineTo(-w / 2, h / 2 - r);
        ctx.lineTo(-w / 2, -h / 2 + r);
        ctx.closePath();

        // Slight backing color fill to prevent line paths crossing directly underneath letters
        ctx.fillStyle = "#06132b";
        ctx.fill();

        ctx.strokeStyle = "rgba(34, 211, 238, 0.25)";
        ctx.lineWidth = 1;
        ctx.stroke();

        ctx.fillStyle = "rgba(34, 211, 238, 0.4)";
        ctx.fillRect(-w / 2, -h / 2, 3, 1);
        ctx.fillRect(-w / 2, -h / 2, 1, 3);
        ctx.fillRect(w / 2 - 3, -h / 2, 3, 1);
        ctx.fillRect(w / 2, -h / 2, 1, 3);
        ctx.fillRect(-w / 2, h / 2, 3, 1);
        ctx.fillRect(-w / 2, h / 2 - 3, 1, 3);
        ctx.fillRect(w / 2 - 3, h / 2, 3, 1);
        ctx.fillRect(w / 2, h / 2 - 3, 1, 3);

        ctx.fillStyle = "rgba(34, 211, 238, 0.65)";
        ctx.font = "11px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(this.text, 0, 1);

        ctx.restore();
      }
    }

    const drawGrid = () => {
      ctx.strokeStyle = "rgba(34, 211, 238, 0.04)";
      ctx.lineWidth = 1;
      const gridSize = 60;

      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
      }
    };

    // New logic checking proximity coordinates to render line links dynamically
    const drawIntersections = () => {
      const maxDistance = 200; // Radius scope where vector lines activate

      for (let i = 0; i < textNodes.length; i++) {
        for (let j = i + 1; j < textNodes.length; j++) {
          const p1 = textNodes[i].getCenter();
          const p2 = textNodes[j].getCenter();

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = Math.sqrt(dx * dx + dy * dy);

          if (distance < maxDistance) {
            ctx.beginPath();
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);

            // Fades lines smoothly in/out based on distance
            const alpha = (1 - distance / maxDistance) * 0.22;
            ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
            ctx.lineWidth = 0.85;
            ctx.stroke();
          }
        }
      }
    };

    const init = () => {
      resizeCanvas();
      const limitedPhrases = techPhrases.slice(0, 15);

      textNodes = limitedPhrases.map((phrase) => new FloatingText(phrase));
    };

    const animate = () => {
      ctx.fillStyle = "#06132b";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawGrid();

      // Lines render behind containers so text layout always reads clearly
      drawIntersections();

      textNodes.forEach((node) => {
        node.update();
        node.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", resizeCanvas);
    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

export default NetworkBackground;