
"use client";
import { useEffect, useRef } from "react";

function NetworkBackground() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false }); // Performance boost: disable alpha on canvas context if background is solid
    if (!ctx) return;

    let animationFrameId: number;
    let textNodes: FloatingText[] = [];
    let resizeTimeout: NodeJS.Timeout;

    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight; // Keep it viewport-bound
    };

    const handleResize = () => {
      clearTimeout(resizeTimeout);
      resizeTimeout = setTimeout(resizeCanvas, 150); // Throttle resize events
    };

    const techPhrases = [
      "Math.", "const", "function", "Interface", "Complexity", 
      "O[nlogn]", "Queue", "Stack", "Graph", "Hash", 
      "Promise", "Async", "Await", "Fetch", "API"
    ];

    class FloatingText {
      x: number;
      y: number;
      vx: number;
      vy: number;
      text: string;
      width: number;
      height: number;

      constructor(text: string) {
        this.text = text;
        this.width = text.length * 7 + 20;
        this.height = 24;
        this.x = Math.random() * (window.innerWidth - this.width - 40) + 20;
        this.y = Math.random() * (window.innerHeight - this.height - 40) + 20;
        this.vx = (Math.random() - 0.5) * 0.35;
        this.vy = (Math.random() - 0.5) * 0.35;
      }

      update() {
        this.x += this.vx;
        this.y += this.vy;

        if (this.x < 10 || this.x > canvas!.width - this.width - 10) this.vx *= -1;
        if (this.y < 10 || this.y > canvas!.height - this.height - 10) this.vy *= -1;
      }

      getCenter() {
        return {
          x: this.x + this.width / 2,
          y: this.y + this.height / 2
        };
      }

      draw() {
        if (!ctx) return;
        
        const cx = this.x + this.width / 2;
        const cy = this.y + this.height / 2;

        // Simplified rendering (removed rotation state-save/restore cycles for performance)
        ctx.fillStyle = "#06132b";
        ctx.fillRect(this.x, this.y, this.width, this.height);

        ctx.strokeStyle = "rgba(34, 211, 238, 0.2)";
        ctx.lineWidth = 1;
        ctx.strokeRect(this.x, this.y, this.width, this.height);

        ctx.fillStyle = "rgba(34, 211, 238, 0.7)";
        ctx.font = "11px monospace";
        ctx.fillText(this.text, cx, cy + 1);
      }
    }

    const drawGrid = () => {
      ctx.strokeStyle = "rgba(34, 211, 238, 0.03)";
      ctx.lineWidth = 1;
      const gridSize = 80; // Larger grid = fewer lines drawn

      ctx.beginPath();
      for (let x = 0; x < canvas.width; x += gridSize) {
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
      }
      for (let y = 0; y < canvas.height; y += gridSize) {
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
      }
      ctx.stroke();
    };

    const drawIntersections = () => {
      const maxDistance = 180;
      ctx.lineWidth = 0.75;

      ctx.beginPath(); // Batch line strokes into a single draw path
      for (let i = 0; i < textNodes.length; i++) {
        for (let j = i + 1; j < textNodes.length; j++) {
          const p1 = textNodes[i].getCenter();
          const p2 = textNodes[j].getCenter();

          const dx = p1.x - p2.x;
          const dy = p1.y - p2.y;
          const distance = dx * dx + dy * dy; // Avoid Math.sqrt inside the loop

          if (distance < maxDistance * maxDistance) {
            ctx.moveTo(p1.x, p1.y);
            ctx.lineTo(p2.x, p2.y);
          }
        }
      }
      ctx.strokeStyle = "rgba(34, 211, 238, 0.08)"; // Static low opacity is much cheaper than variable alpha
      ctx.stroke();
    };

    const init = () => {
      resizeCanvas();
      textNodes = techPhrases.map((phrase) => new FloatingText(phrase));
      
      ctx.textAlign = "center";
      ctx.textBaseline = "middle";
    };

    const animate = () => {
      ctx.fillStyle = "#06132b";
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      drawGrid();
      drawIntersections();

      textNodes.forEach((node) => {
        node.update();
        node.draw();
      });

      animationFrameId = requestAnimationFrame(animate);
    };

    window.addEventListener("resize", handleResize);
    init();
    animate();

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener("resize", handleResize);
      clearTimeout(resizeTimeout);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 w-screen h-screen pointer-events-none z-0"
    />
  );
}

export default NetworkBackground;