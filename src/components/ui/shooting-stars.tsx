import { cn } from "../../lib/utils";
import React, { useEffect, useRef } from "react";

interface ShootingStar {
  x: number;
  y: number;
  angle: number;
  scale: number;
  speed: number;
  distance: number;
}

interface ShootingStarsProps {
  minSpeed?: number;
  maxSpeed?: number;
  minDelay?: number;
  maxDelay?: number;
  starColor?: string;
  trailColor?: string;
  starWidth?: number;
  starHeight?: number;
  className?: string;
}

const getRandomStartPoint = () => {
  const side = Math.floor(Math.random() * 4);
  const horizontalOffset = Math.random() * window.innerWidth;
  const verticalOffset = Math.random() * window.innerHeight;

  switch (side) {
    case 0:
      return { x: horizontalOffset, y: 0, angle: 45 };
    case 1:
      return { x: window.innerWidth, y: verticalOffset, angle: 135 };
    case 2:
      return { x: horizontalOffset, y: window.innerHeight, angle: 225 };
    case 3:
      return { x: 0, y: verticalOffset, angle: 315 };
    default:
      return { x: 0, y: 0, angle: 45 };
  }
};
export const ShootingStars: React.FC<ShootingStarsProps> = ({
  minSpeed = 10,
  maxSpeed = 30,
  minDelay = 1200,
  maxDelay = 4200,
  starColor = "var(--color-shooting-star)",
  trailColor = "var(--color-shooting-trail)",
  starWidth = 10,
  starHeight = 1,
  className,
}) => {
  const svgRef = useRef<SVGSVGElement>(null);
  const starRef = useRef<SVGRectElement>(null);

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion) return;

    let star: ShootingStar | null = null;
    let animationFrameId = 0;
    let creationTimerId = 0;
    let scrollTimerId = 0;
    let isScrolling = false;
    let lastFrameTime = performance.now();

    const onScroll = () => {
      isScrolling = true;
      window.clearTimeout(scrollTimerId);
      scrollTimerId = window.setTimeout(() => {
        isScrolling = false;
        lastFrameTime = performance.now();
      }, 120);
    };

    const updateStarElement = () => {
      if (!star || !starRef.current) return;
      const element = starRef.current;
      const width = starWidth * star.scale;

      element.setAttribute("x", String(star.x));
      element.setAttribute("y", String(star.y));
      element.setAttribute("width", String(width));
      element.setAttribute(
        "transform",
        `rotate(${star.angle}, ${star.x + width / 2}, ${star.y + starHeight / 2})`
      );
      element.setAttribute("opacity", "1");
    };

    const createStar = () => {
      const { x, y, angle } = getRandomStartPoint();
      star = {
        x,
        y,
        angle,
        scale: 1,
        speed: Math.random() * (maxSpeed - minSpeed) + minSpeed,
        distance: 0,
      };
      lastFrameTime = performance.now();
      updateStarElement();

      const randomDelay = Math.random() * (maxDelay - minDelay) + minDelay;
      creationTimerId = window.setTimeout(createStar, randomDelay);
    };

    const animate = (currentTime: number) => {
      if (star && !document.hidden && !isScrolling) {
        const frameScale = Math.min(
          (currentTime - lastFrameTime) / (1000 / 60),
          3
        );
        const step = star.speed * frameScale;
        star.x += step * Math.cos((star.angle * Math.PI) / 180);
        star.y += step * Math.sin((star.angle * Math.PI) / 180);
        star.distance += step;
        star.scale = 1 + star.distance / 100;
        lastFrameTime = currentTime;

        const isOutsideViewport =
          star.x < -20 ||
          star.x > window.innerWidth + 20 ||
          star.y < -20 ||
          star.y > window.innerHeight + 20;

        if (isOutsideViewport) {
          star = null;
          starRef.current?.setAttribute("opacity", "0");
        } else {
          updateStarElement();
        }
      }

      animationFrameId = requestAnimationFrame(animate);
    };

    createStar();
    window.addEventListener("scroll", onScroll, { passive: true });
    animationFrameId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(animationFrameId);
      window.clearTimeout(creationTimerId);
      window.clearTimeout(scrollTimerId);
      window.removeEventListener("scroll", onScroll);
    };
  }, [maxDelay, maxSpeed, minDelay, minSpeed, starHeight, starWidth]);

  return (
    <svg
      ref={svgRef}
      className={cn("w-full h-full absolute inset-0", className)}
    >
      <rect
        ref={starRef}
        x="0"
        y="0"
        width={starWidth}
        height={starHeight}
        fill="url(#gradient)"
        opacity="0"
      />
      <defs>
        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" style={{ stopColor: trailColor, stopOpacity: 0 }} />
          <stop
            offset="100%"
            style={{ stopColor: starColor, stopOpacity: 1 }}
          />
        </linearGradient>
      </defs>
    </svg>
  );
};
