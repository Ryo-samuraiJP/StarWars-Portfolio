import createGlobe, { COBEOptions } from "cobe";
import { useCallback, useEffect, useMemo, useRef } from "react";
import { cn } from "../../../lib/utils";
import { useTheme } from "../../../theme/ThemeProvider";
import { getCssNumberTuple } from "../../../theme/colors";

const GLOBE_CONFIG: COBEOptions = {
  width: 800,
  height: 800,
  onRender: () => {},
  devicePixelRatio: 2,
  phi: 0,
  theta: 0.3,
  dark: 1.2,
  diffuse: 0.4,
  mapSamples: 16000,
  mapBrightness: 1.2,
  baseColor: getCssNumberTuple("--color-globe-base"),
  markerColor: getCssNumberTuple("--color-globe-marker"),
  glowColor: getCssNumberTuple("--color-globe-glow"),
  markers: [
    { location: [49.1951, 16.6068], size: 0.1 }, // Brno
  ],
};

export function Globe({
  className,
  config = GLOBE_CONFIG,
}: {
  className?: string;
  config?: COBEOptions;
}) {
  const { theme } = useTheme();
  const themedConfig = useMemo(
    () => ({
      ...config,
      dark: theme === "dark" ? 1.2 : 0.25,
      baseColor: getCssNumberTuple("--color-globe-base"),
      markerColor: getCssNumberTuple("--color-globe-marker"),
      glowColor: getCssNumberTuple("--color-globe-glow"),
    }),
    [config, theme]
  );
  // Keep track of phi for animation purposes
  const phiRef = useRef(0);
  const widthRef = useRef(0);
  const canvasRef = useRef<HTMLCanvasElement>(null); // reference to the canvas element

  // Callback function to update the state of the globe on render
  const onRender = useCallback(
    (state: Record<string, unknown>) => {
      phiRef.current += 0.005;
      state.phi = phiRef.current;
      state.width = widthRef.current * 2;
      state.height = widthRef.current * 2;
    },
    []
  );

  // Callback function to resize the canvas when the window is resized
  const onResize = () => {
    if (canvasRef.current) {
      widthRef.current = canvasRef.current.offsetWidth;
    }
  };

  // UseEffect hook to add event listener for window resize and create the globe
  useEffect(() => {
    window.addEventListener("resize", onResize);
    onResize();
    const canvas = canvasRef.current!;
    const globe = createGlobe(canvas, {
      ...themedConfig,
      width: widthRef.current * 2,
      height: widthRef.current * 2,
      onRender,
    });
    const opacityTimer = window.setTimeout(() => {
      canvas.style.opacity = "1";
    });
    let isInViewport = true;
    let isPageVisible = !document.hidden;
    let isScrolling = false;
    let isRunning = true;
    let scrollTimer = 0;

    const syncAnimation = () => {
      const shouldRun = isInViewport && isPageVisible && !isScrolling;
      if (shouldRun === isRunning) return;
      globe.toggle(shouldRun);
      isRunning = shouldRun;
    };
    const onVisibilityChange = () => {
      isPageVisible = !document.hidden;
      syncAnimation();
    };
    const onScroll = () => {
      isScrolling = true;
      syncAnimation();
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        isScrolling = false;
        syncAnimation();
      }, 120);
    };
    const observer = new IntersectionObserver(
      ([entry]) => {
        isInViewport = entry?.isIntersecting ?? false;
        syncAnimation();
      },
      { threshold: 0.05 }
    );

    observer.observe(canvas);
    document.addEventListener("visibilitychange", onVisibilityChange);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", onVisibilityChange);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      window.clearTimeout(opacityTimer);
      window.clearTimeout(scrollTimer);
      globe.destroy();
    };
  }, [onRender, themedConfig]);

  return (
    <div
      className={cn(
        "relative aspect-square w-full max-w-[23.125rem]",
        className
      )}
    >
      {/* Add a canvas element to render the globe */}
      <canvas
        className="size-full opacity-0 transition-opacity duration-500 [contain:layout_paint_size]"
        ref={canvasRef}
      />
    </div>
  );
}
