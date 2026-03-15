"use client";

import { useEffect, useRef, useState } from "react";
import { useScroll, useTransform, useMotionValueEvent } from "framer-motion";

const FRAME_COUNT = 75;

export default function ScrollyCanvas() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [images, setImages] = useState<HTMLImageElement[]>([]);
  
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"]
  });

  // Map scroll 0 -> 1 to frame index 0 -> 74
  const frameIndex = useTransform(scrollYProgress, [0, 1], [0, FRAME_COUNT - 1]);

  useEffect(() => {
    // Preload all sequence images
    const loadedImages: HTMLImageElement[] = [];
    let loadedCount = 0;

    for (let i = 0; i < FRAME_COUNT; i++) {
      const img = new Image();
      const indexStr = i.toString().padStart(2, "0");
      img.src = `/sequence/frame_${indexStr}_delay-0.067s.png`;
      img.onload = () => {
        loadedCount++;
        // If all images loaded, store them and draw the first frame
        if (loadedCount === FRAME_COUNT) {
          setImages(loadedImages);
          // Only draw once state is settling, or call draw directly here
        }
      };
      loadedImages.push(img);
    }
  }, []);

  // Effect to draw first frame initially when loaded
  useEffect(() => {
    if (images.length === FRAME_COUNT) {
      drawFrame(0, images);
    }
  }, [images]);

  const drawFrame = (index: number, imgRef = images) => {
    if (!canvasRef.current || !imgRef[index] || imgRef.length !== FRAME_COUNT) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const img = imgRef[index];

    // Ensure canvas internal resolution matches display
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    // Object-fit: cover math
    const scale = Math.max(canvas.width / img.width, canvas.height / img.height);
    const drawWidth = img.width * scale;
    const drawHeight = img.height * scale;
    const x = (canvas.width - drawWidth) / 2;
    const y = (canvas.height - drawHeight) / 2;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, x, y, drawWidth, drawHeight);
  };

  useMotionValueEvent(frameIndex, "change", (latest) => {
    if (images.length === FRAME_COUNT) {
      requestAnimationFrame(() => {
        drawFrame(Math.round(latest));
      });
    }
  });

  useEffect(() => {
    const handleResize = () => {
      if (images.length === FRAME_COUNT) {
        requestAnimationFrame(() => {
          drawFrame(Math.round(frameIndex.get()));
        });
      }
    };
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [images, frameIndex]);

  return (
    <div ref={containerRef} className="relative h-[500vh] w-full bg-[#121212]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <canvas
          ref={canvasRef}
          className="absolute inset-0 h-full w-full"
        />
      </div>
    </div>
  );
}
