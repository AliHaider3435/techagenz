import { useEffect, useRef, type CSSProperties } from "react";

// Use @splinetool/runtime directly (NOT react-spline) so Spline's WebGL
// animation loop runs outside React's reconciler — no deep Hu/Vu call stacks.
type SplineApp = import("@splinetool/runtime").Application;

interface SplineSceneProps {
  scene: string;
  className?: string;
  style?: CSSProperties;
  onLoad?: (app: SplineApp) => void;
}

type SplineInternal = {
  canvas?: HTMLElement & { style: CSSStyleDeclaration };
  _renderer?: {
    setClearColor?: (c: number, a: number) => void;
    setClearAlpha?: (a: number) => void;
  };
  _scene?: { activePage?: { background: null } };
  setBackgroundColor?: (color: string) => void;
};

function makeTransparent(app: SplineApp) {
  try {
    const a = app as SplineInternal;
    if (a.canvas) {
      a.canvas.style.background = "transparent";
      a.canvas.style.backgroundColor = "transparent";
    }
    a._renderer?.setClearColor?.(0x000000, 0);
    a._renderer?.setClearAlpha?.(0);
    if (typeof a.setBackgroundColor === "function") a.setBackgroundColor("transparent");
    if (a._scene?.activePage) a._scene.activePage.background = null;
  } catch {
    // safe – internal Spline API may change
  }
}

export function SplineScene({ scene, className, style, onLoad }: SplineSceneProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const appRef = useRef<SplineApp | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    let cancelled = false;

    // Dynamically import the runtime — keeps it out of the initial bundle
    import("@splinetool/runtime").then(({ Application }) => {
      if (cancelled) return;

      const app = new Application(canvas, {
        // Transparent WebGL context so site's background shows through
        renderOnDemand: false,
      });

      appRef.current = app;

      app
        .load(scene)
        .then(() => {
          if (cancelled) return;
          makeTransparent(app);
          // Second pass after a tick in case Spline re-applies its own background
          window.setTimeout(() => {
            if (!cancelled) {
              makeTransparent(app);
            }
          }, 250);
          onLoad?.(app);
        })
        .catch((err: unknown) => {
          // Suppress non-critical load errors (e.g. network abort on unmount)
          if (!cancelled) console.warn("[SplineScene] load error:", err);
        });
    });

    return () => {
      cancelled = true;
      try {
        appRef.current?.dispose?.();
      } catch {
        // ignore dispose errors
      }
      appRef.current = null;
    };
    // scene URL is intentionally a stable string — no need to re-run on re-renders
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [scene]);

  return (
    <canvas
      ref={canvasRef}
      className={className}
      style={{
        display: "block",
        width: "100%",
        height: "100%",
        background: "transparent",
        ...style,
      }}
      aria-label="Interactive 3D robot animation"
    />
  );
}
