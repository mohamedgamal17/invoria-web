import { DOCUMENT } from '@angular/common';
import { inject, Injectable } from '@angular/core';

/**
 * Coordinates stacked overlays and ref-counted body scroll locking so nested
 * overlays (e.g. an anchored dropdown inside a modal) close topmost-first and
 * never unlock scroll prematurely.
 */
@Injectable({ providedIn: 'root' })
export class IvOverlayStackService {
  private readonly documentRef = inject(DOCUMENT);
  private readonly openStack: string[] = [];
  private scrollLockCount = 0;
  private previousBodyOverflow: string | null = null;

  register(overlayId: string): void {
    if (!this.openStack.includes(overlayId)) {
      this.openStack.push(overlayId);
    }
  }

  unregister(overlayId: string): void {
    const entryIndex = this.openStack.indexOf(overlayId);
    if (entryIndex !== -1) {
      this.openStack.splice(entryIndex, 1);
    }
  }

  isTopmost(overlayId: string): boolean {
    if (this.openStack.length === 0) {
      return false;
    }
    return this.openStack[this.openStack.length - 1] === overlayId;
  }

  acquireScrollLock(): void {
    const body = this.documentRef.body;
    if (!body) {
      return;
    }

    if (this.scrollLockCount === 0) {
      this.previousBodyOverflow = body.style.overflow;
      body.style.overflow = 'hidden';
    }
    this.scrollLockCount += 1;
  }

  releaseScrollLock(): void {
    if (this.scrollLockCount === 0) {
      return;
    }

    this.scrollLockCount -= 1;
    if (this.scrollLockCount === 0) {
      const body = this.documentRef.body;
      if (body) {
        body.style.overflow = this.previousBodyOverflow ?? '';
      }
      this.previousBodyOverflow = null;
    }
  }
}
