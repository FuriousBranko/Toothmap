import React, { useLayoutEffect, useRef, useState } from "react";
import type { BBox, DesignTool, InnerEdgeSide, ToothId } from "../types";
import { ToothDecorations } from "./ToothDecorations";

export function Tooth({
  toothId,
  selectedInChain,
  appliedTools,
  innerEdgeSide,
  onClickTooth,
  children,
}: {
  toothId: ToothId;
  selectedInChain: boolean;
  appliedTools: Set<DesignTool>;
  innerEdgeSide?: InnerEdgeSide;
  onClickTooth: (id: ToothId) => void;
  children: React.ReactNode;
}) {
  const rootRef = useRef<SVGGElement | null>(null);
  const [bbox, setBbox] = useState<BBox | null>(null);

  useLayoutEffect(() => {
    const el = rootRef.current as unknown as SVGGraphicsElement | null;
    if (!el) return;
    try {
      const b = el.getBBox();
      setBbox({ x: b.x, y: b.y, width: b.width, height: b.height });
    } catch {
      // ignore
    }
  }, [children]);

  return (
    <g
      ref={rootRef}
      data-tooth-id={toothId}
      onClick={() => onClickTooth(toothId)}
      style={{ cursor: "pointer" }}
      opacity={selectedInChain ? 1 : 0.75}
    >
      {children}
      <ToothDecorations
        tools={appliedTools}
        bbox={bbox}
        innerEdgeSide={innerEdgeSide}
      />
    </g>
  );
}
