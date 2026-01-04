import type { Point } from "../types";

export function getElementCenter(
  svg: SVGSVGElement,
  el: SVGGraphicsElement
): Point | null {
  const bbox = el.getBBox();
  const cx = bbox.x + bbox.width / 2;
  const cy = bbox.y + bbox.height / 2;

  const ctm = el.getCTM();
  if (!ctm) return null;

  const pt = svg.createSVGPoint();
  pt.x = cx;
  pt.y = cy;

  const t = pt.matrixTransform(ctm);
  return { x: t.x, y: t.y };
}
