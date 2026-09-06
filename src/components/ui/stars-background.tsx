import { cn } from "../../lib/utils";
import React, {
  useState,
  useEffect,
  useRef,
  RefObject,
  useCallback,
} from "react";
import { useTheme } from "../../theme/ThemeProvider";
import { getCssColor } from "../../theme/colors";

interface StarProps {
  x: number;
  y: number;
  radius: number;
  opacity: number;
  twinkleSpeed: number | null;
  colorIndex: number;
}

interface StarBackgroundProps {
  starDensity?: number;
  allStarsTwinkle?: boolean;
  twinkleProbability?: number;
  minTwinkleSpeed?: number;
  maxTwinkleSpeed?: number;
  className?: string;
}

export const StarsBackground: React.FC<StarBackgroundProps> = ({
  starDensity = 0.00015,
  allStarsTwinkle = true,
  twinkleProbability = 0.7,
  minTwinkleSpeed = 0.5,
  maxTwinkleSpeed = 1,
  className,
}) => {
  const { theme } = useTheme();
  const [stars, setStars] = useState<StarProps[]>([]);
  const canvasRef: RefObject<HTMLCanvasElement> =
    useRef<HTMLCanvasElement>(null);

  const generateStars = useCallback(
    (width: number, height: number): StarProps[] => {
      const area = width * height;
      const densityMultiplier = theme === "light" ? 1.25 : 1;
      const numStars = Math.floor(area * starDensity * densityMultiplier);
      return Array.from({ length: numStars }, () => {
        const shouldTwinkle =
          allStarsTwinkle || Math.random() < twinkleProbability;
        return {
          x: Math.random() * width,
          y: Math.random() * height,
          radius:
            theme === "light"
              ? Math.random() * 0.75 + 0.65
              : Math.random() * 0.25 + 0.45,
          opacity:
            theme === "light"
              ? Math.random() * 0.2 + 0.8
              : Math.random() * 0.5 + 0.5,
          colorIndex: Math.floor(Math.random() * 3),
          twinkleSpeed: shouldTwinkle
            ? minTwinkleSpeed +
              Math.random() * (maxTwinkleSpeed - minTwinkleSpeed)
            : null,
        };
      });
    },
    [
      starDensity,
      allStarsTwinkle,
      twinkleProbability,
      minTwinkleSpeed,
      maxTwinkleSpeed,
      theme,
    ]
  );

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const updateStars = () => {
      const { width, height } = canvas.getBoundingClientRect();
      canvas.width = width;
      canvas.height = height;
      setStars(generateStars(width, height));
    };

    updateStars();

    const resizeObserver = new ResizeObserver(updateStars);
    resizeObserver.observe(canvas);

    return () => {
      resizeObserver.disconnect();
    };
  }, [
    starDensity,
    allStarsTwinkle,
    twinkleProbability,
    minTwinkleSpeed,
    maxTwinkleSpeed,
    generateStars,
  ]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let animationFrameId = 0;
    let lastFrameTime = 0;
    let isScrolling = false;
    let scrollTimer = 0;
    const frameInterval = 1000 / 30;
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    const starPalette = [
      getCssColor("--color-star-primary"),
      getCssColor("--color-star-secondary"),
      getCssColor("--color-star-tertiary"),
    ];
    const primaryNebula = ctx.createRadialGradient(
      canvas.width * 0.18,
      canvas.height * 0.2,
      0,
      canvas.width * 0.18,
      canvas.height * 0.2,
      Math.max(canvas.width, canvas.height) * 0.72
    );
    primaryNebula.addColorStop(0, getCssColor("--color-canvas-nebula-primary"));
    primaryNebula.addColorStop(1, getCssColor("--color-transparent"));

    const secondaryNebula = ctx.createRadialGradient(
      canvas.width * 0.82,
      canvas.height * 0.76,
      0,
      canvas.width * 0.82,
      canvas.height * 0.76,
      Math.max(canvas.width, canvas.height) * 0.62
    );
    secondaryNebula.addColorStop(0, getCssColor("--color-canvas-nebula-secondary"));
    secondaryNebula.addColorStop(1, getCssColor("--color-transparent"));

    const onScroll = () => {
      isScrolling = true;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
      }, 120);
    };

    const render = (timestamp: number) => {
      if (!prefersReducedMotion) {
        animationFrameId = requestAnimationFrame(render);
      }

      if (
        document.hidden ||
        isScrolling ||
        timestamp - lastFrameTime < frameInterval
      )
        return;
      lastFrameTime = timestamp;

      ctx.fillStyle = getCssColor("--color-canvas-background");
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = primaryNebula;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      ctx.fillStyle = secondaryNebula;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      const twinkleTime = timestamp * 0.001;
      stars.forEach((star) => {
        ctx.beginPath();
        ctx.arc(star.x, star.y, star.radius, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${starPalette[star.colorIndex]}, ${star.opacity})`;
        ctx.fill();

        if (star.twinkleSpeed !== null) {
          star.opacity =
            0.5 +
            Math.abs(Math.sin(twinkleTime / star.twinkleSpeed) * 0.5);
        }
      });
    };

    if (prefersReducedMotion) {
      render(frameInterval);
    } else {
      window.addEventListener("scroll", onScroll, { passive: true });
      animationFrameId = requestAnimationFrame(render);
    }

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.clearTimeout(scrollTimer);
      window.removeEventListener("scroll", onScroll);
    };
  }, [stars, theme]);

  return (
    <canvas
      ref={canvasRef}
      className={cn("h-full w-full absolute inset-0 pointer-events-none", className)}
    />
  );
};
