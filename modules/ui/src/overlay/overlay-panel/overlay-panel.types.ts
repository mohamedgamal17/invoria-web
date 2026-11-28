import type { ElementRef } from '@angular/core';
import type { IvOverlayAnchoredPlacement, IvOverlayOffset } from '../overlay/overlay.types';

export type IvOverlayPanelPlacement = IvOverlayAnchoredPlacement;
export type IvOverlayPanelAnchor = HTMLElement | ElementRef<HTMLElement>;
export type IvOverlayPanelOffset = IvOverlayOffset;
