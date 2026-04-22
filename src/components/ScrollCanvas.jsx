import React, { useEffect, useRef, useState } from 'react';
import { useMotionValueEvent } from 'framer-motion';

const ScrollCanvas = ({ scrollProgress, frameCount }) => {
  const canvasRef = useRef(null);
  const [images, setImages] = useState([]);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadingProgress, setLoadingProgress] = useState(0);

  // Preloading images
  useEffect(() => {
    let isCancelled = false;
    
    const loadImages = async () => {
      const loadedImages = new Array(frameCount);
      let loadedCount = 0;
      
      const promises = [];
      for (let i = 1; i <= frameCount; i++) {
        const img = new Image();
        img.src = `/frames/frame_${i}.webp`;
        
        const promise = new Promise((resolve, reject) => {
          img.onload = () => {
            loadedImages[i - 1] = img;
            loadedCount++;
            if (!isCancelled) {
              setLoadingProgress(Math.floor((loadedCount / frameCount) * 100));
            }
            resolve(img);
          };
          img.onerror = reject;
        });
        promises.push(promise);
      }
      
      try {
        await Promise.all(promises);
        if (!isCancelled) {
          setImages(loadedImages);
          // Small delay for the loader CSS transition to kick in nicely
          setTimeout(() => setIsLoaded(true), 500); 
        }
      } catch (err) {
        console.error("Failed to load frames.");
        if (!isCancelled) setIsLoaded(true); // fall back
      }
    };
    
    loadImages();
    return () => { isCancelled = true; };
  }, [frameCount]);

  // Drawing the canvas helper
  const drawImageFn = useRef(null);

  useEffect(() => {
    if (!isLoaded || images.length === 0) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d', { alpha: false }); // Optimize performance

    const renderFrame = (progress) => {
      let frameIndex = Math.floor(progress * (frameCount - 1));
      if (frameIndex < 0) frameIndex = 0;
      if (frameIndex >= frameCount) frameIndex = frameCount - 1;
      
      const currentImage = images[frameIndex];
      if (!currentImage) return;

      const imgRatio = currentImage.width / currentImage.height;
      const canvasRatio = canvas.width / canvas.height;
      let drawWidth, drawHeight, offsetX, offsetY;

      if (canvasRatio > imgRatio) {
        drawWidth = canvas.width;
        drawHeight = canvas.width / imgRatio;
        offsetX = 0;
        offsetY = (canvas.height - drawHeight) / 2;
      } else {
        drawWidth = canvas.height * imgRatio;
        drawHeight = canvas.height;
        offsetX = (canvas.width - drawWidth) / 2;
        offsetY = 0;
      }
      
      ctx.drawImage(currentImage, offsetX, offsetY, drawWidth, drawHeight);
    };

    // Keep reference to the drawing function for the motion event
    drawImageFn.current = renderFrame;

    // Handle Resize perfectly (with High-DPI Retina support)
    const handleResize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      renderFrame(scrollProgress.get()); // Re-render current frame immediately
    };
    
    window.addEventListener('resize', handleResize);
    handleResize(); // Initial setup

    return () => {
      window.removeEventListener('resize', handleResize);
    };
  }, [isLoaded, images, frameCount, scrollProgress]);

  // Tie Framer motion progress to the drawing function natively! (Super Performant)
  useMotionValueEvent(scrollProgress, "change", (latest) => {
    if (drawImageFn.current) {
      drawImageFn.current(latest);
    }
  });

  return (
    <>
      {!isLoaded && (
        <div className="fixed inset-0 z-[100] flex flex-col items-center justify-center bg-black transition-opacity duration-1000">
          <div className="text-xl tracking-[0.6em] font-extralight uppercase text-gold mb-12 animate-pulse">Aether</div>
          <div className="w-64 h-px bg-white/10 overflow-hidden relative">
             <div 
               className="absolute top-0 left-0 h-full bg-gold transition-all duration-300"
               style={{ width: `${loadingProgress}%` }}
             />
          </div>
          <div className="text-[10px] tracking-[0.5em] text-white/50 uppercase mt-4">
            Синхронизация {loadingProgress}%
          </div>
        </div>
      )}
      <canvas 
        ref={canvasRef} 
        className="fixed top-0 left-0 w-full h-full -z-10 object-cover" 
      />
    </>
  );
};

export default ScrollCanvas;
