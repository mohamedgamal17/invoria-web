import type {
  IvOverlayAnchoredPlacement,
  IvOverlayOffset,
  IvOverlayPlacement,
} from './overlay.types';

export interface IvOverlayRect {
  top: number;
  left: number;
  right: number;
  bottom: number;
  width: number;
  height: number;
}

export interface IvOverlaySize {
  width: number;
  height: number;
}

export interface IvOverlayPositionResult {
  top: number;
  left: number;
  placement: IvOverlayAnchoredPlacement;
}

type PrimarySide = 'top' | 'bottom' | 'left' | 'right';
type Alignment = 'center' | 'start' | 'end';

const OPPOSITE_SIDE: Record<PrimarySide, PrimarySide> = {
  top: 'bottom',
  bottom: 'top',
  left: 'right',
  right: 'left',
};

function parsePlacement(placement: IvOverlayPlacement): { side: PrimarySide; align: Alignment } {
  if (placement === 'center') {
    return { side: 'bottom', align: 'center' };
  }

  const [rawSide, rawAlign] = placement.split('-') as [PrimarySide, Alignment | undefined];
  return {
    side: rawSide,
    align: rawAlign ?? 'center',
  };
}

function formatPlacement(side: PrimarySide, align: Alignment): IvOverlayAnchoredPlacement {
  return align === 'center' ? side : `${side}-${align}`;
}

function normalizeOffset(offset: IvOverlayOffset): { mainAxis: number; crossAxis: number } {
  if (typeof offset === 'number') {
    return { mainAxis: offset, crossAxis: 0 };
  }
  return {
    mainAxis: offset.mainAxis ?? 0,
    crossAxis: offset.crossAxis ?? 0,
  };
}

function computeRawCoordinates(
  anchorRect: IvOverlayRect,
  panelSize: IvOverlaySize,
  side: PrimarySide,
  align: Alignment,
  mainOffset: number,
  crossOffset: number,
): { top: number; left: number } {
  let top = 0;
  let left = 0;

  if (side === 'top') {
    top = anchorRect.top - panelSize.height - mainOffset;
  } else if (side === 'bottom') {
    top = anchorRect.bottom + mainOffset;
  } else if (side === 'left') {
    left = anchorRect.left - panelSize.width - mainOffset;
  } else {
    left = anchorRect.right + mainOffset;
  }

  if (side === 'top' || side === 'bottom') {
    if (align === 'start') {
      left = anchorRect.left + crossOffset;
    } else if (align === 'end') {
      left = anchorRect.right - panelSize.width + crossOffset;
    } else {
      left = anchorRect.left + (anchorRect.width - panelSize.width) / 2 + crossOffset;
    }
  } else {
    if (align === 'start') {
      top = anchorRect.top + crossOffset;
    } else if (align === 'end') {
      top = anchorRect.bottom - panelSize.height + crossOffset;
    } else {
      top = anchorRect.top + (anchorRect.height - panelSize.height) / 2 + crossOffset;
    }
  }

  return { top, left };
}

function clamp(value: number, min: number, max: number): number {
  if (max < min) {
    return min;
  }
  return Math.min(Math.max(value, min), max);
}

/**
 * Computes fixed viewport coordinates for an anchored overlay, automatically
 * flipping along the primary axis if the preferred side overflows and clamping
 * within the viewport bounds.
 */
export function computeAnchoredPosition(params: {
  anchorRect: IvOverlayRect;
  panelSize: IvOverlaySize;
  viewportSize: IvOverlaySize;
  placement: IvOverlayPlacement;
  offset: IvOverlayOffset;
  viewportPadding?: number;
}): IvOverlayPositionResult {
  const { anchorRect, panelSize, viewportSize, placement, offset, viewportPadding = 8 } = params;

  const { side, align } = parsePlacement(placement);
  const { mainAxis, crossAxis } = normalizeOffset(offset);

  const primaryCoords = computeRawCoordinates(
    anchorRect,
    panelSize,
    side,
    align,
    mainAxis,
    crossAxis,
  );

  const oppositeSide = OPPOSITE_SIDE[side];
  const oppositeCoords = computeRawCoordinates(
    anchorRect,
    panelSize,
    oppositeSide,
    align,
    mainAxis,
    crossAxis,
  );

  let chosenSide = side;
  let chosenCoords = primaryCoords;

  const overflowsPrimary =
    (side === 'bottom' &&
      primaryCoords.top + panelSize.height > viewportSize.height - viewportPadding) ||
    (side === 'top' && primaryCoords.top < viewportPadding) ||
    (side === 'right' &&
      primaryCoords.left + panelSize.width > viewportSize.width - viewportPadding) ||
    (side === 'left' && primaryCoords.left < viewportPadding);

  if (overflowsPrimary) {
    const fitsOpposite =
      (oppositeSide === 'bottom' &&
        oppositeCoords.top + panelSize.height <= viewportSize.height - viewportPadding) ||
      (oppositeSide === 'top' && oppositeCoords.top >= viewportPadding) ||
      (oppositeSide === 'right' &&
        oppositeCoords.left + panelSize.width <= viewportSize.width - viewportPadding) ||
      (oppositeSide === 'left' && oppositeCoords.left >= viewportPadding);

    if (fitsOpposite) {
      chosenSide = oppositeSide;
      chosenCoords = oppositeCoords;
    }
  }

  const clampedTop = clamp(
    chosenCoords.top,
    viewportPadding,
    viewportSize.height - panelSize.height - viewportPadding,
  );
  const clampedLeft = clamp(
    chosenCoords.left,
    viewportPadding,
    viewportSize.width - panelSize.width - viewportPadding,
  );

  return {
    top: Math.round(clampedTop),
    left: Math.round(clampedLeft),
    placement: formatPlacement(chosenSide, align),
  };
}
