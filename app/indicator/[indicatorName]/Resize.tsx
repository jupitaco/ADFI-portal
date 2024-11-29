// useResizeObserver.ts
import { useEffect, useState, useRef } from "react";

interface DimensionObject {
  width: number;
  height: number;
}

export function useResizeObserver(
  ref: React.RefObject<HTMLElement>
): DimensionObject {
  const [dimensions, setDimensions] = useState<DimensionObject>({
    width: 0,
    height: 0,
  });
  const resizeObserver = useRef<ResizeObserver | null>(null);

  useEffect(() => {
    if (ref.current) {
      resizeObserver.current = new ResizeObserver((entries) => {
        if (entries[0]) {
          const { width, height } = entries[0].contentRect;
          setDimensions({ width, height });
        }
      });

      resizeObserver.current.observe(ref.current);

      return () => {
        if (resizeObserver.current) {
          resizeObserver.current.disconnect();
        }
      };
    }
  }, [ref]);

  return dimensions;
}
