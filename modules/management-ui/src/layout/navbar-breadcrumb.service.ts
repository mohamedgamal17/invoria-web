import { Injectable, computed, inject, signal } from '@angular/core';
import { takeUntilDestroyed } from '@angular/core/rxjs-interop';
import { NavigationEnd, Router } from '@angular/router';
import { filter } from 'rxjs';
import type { ModuleNavGroup, ModuleNavItem } from '@invoria/core';
import { MANAGEMENT_NAV_ENTRIES } from './navigation.config';

export interface NavbarBreadcrumbItem {
  readonly label: string;
  readonly routerLink?: readonly string[];
}

interface ResolvedNavMatch {
  readonly group: ModuleNavGroup | null;
  readonly item: ModuleNavItem;
}

@Injectable({ providedIn: 'root' })
export class NavbarBreadcrumbService {
  private readonly router = inject(Router);
  private readonly currentUrl = signal(this.router.url);
  private readonly overrideItems = signal<readonly NavbarBreadcrumbItem[] | null>(null);

  readonly items = computed<readonly NavbarBreadcrumbItem[]>(
    () => this.overrideItems() ?? this.buildFromUrl(this.currentUrl()),
  );

  constructor() {
    this.router.events
      .pipe(
        filter((event): event is NavigationEnd => event instanceof NavigationEnd),
        takeUntilDestroyed(),
      )
      .subscribe((event) => {
        this.overrideItems.set(null);
        this.currentUrl.set(event.urlAfterRedirects);
      });
  }

  setOverride(items: readonly NavbarBreadcrumbItem[]): void {
    this.overrideItems.set(items);
  }

  clearOverride(): void {
    this.overrideItems.set(null);
  }

  private buildFromUrl(url: string): readonly NavbarBreadcrumbItem[] {
    const normalizedPath = this.normalizePath(url);
    const exactMatch = this.findExactMatch(normalizedPath);

    if (exactMatch) {
      const crumbs: NavbarBreadcrumbItem[] = [];
      if (exactMatch.group) {
        crumbs.push({ label: exactMatch.group.label });
        const parentItem = this.findParentItemInGroup(exactMatch.group, normalizedPath);
        if (parentItem && parentItem.path !== exactMatch.item.path) {
          crumbs.push({ label: parentItem.label, routerLink: [parentItem.path] });
        }
      }
      crumbs.push({ label: exactMatch.item.label });
      return crumbs;
    }

    const prefixMatch = this.findLongestPrefixMatch(normalizedPath);
    if (!prefixMatch) {
      return this.buildFallbackFromSegments(normalizedPath);
    }

    const crumbs: NavbarBreadcrumbItem[] = [];
    if (prefixMatch.group) {
      crumbs.push({ label: prefixMatch.group.label });
    }
    crumbs.push({ label: prefixMatch.item.label, routerLink: [prefixMatch.item.path] });

    const remainder = normalizedPath.slice(prefixMatch.item.path.length).replace(/^\/+/, '');
    const segments = remainder ? remainder.split('/') : [];

    if (segments.length === 1 && segments[0] === 'new') {
      crumbs.push({ label: 'Create' });
    } else if (segments.length === 1) {
      crumbs.push({ label: 'Details' });
    } else if (segments.length === 2 && segments[1] === 'edit') {
      crumbs.push({
        label: 'Details',
        routerLink: [prefixMatch.item.path, segments[0]],
      });
      crumbs.push({ label: 'Edit' });
    } else {
      for (const segment of segments) {
        crumbs.push({ label: this.formatSegment(segment) });
      }
    }

    return crumbs;
  }

  private normalizePath(url: string): string {
    const clean = url.split('?')[0].split('#')[0].replace(/\/+$/, '');
    return clean || '/';
  }

  private findAllNavMatches(): ResolvedNavMatch[] {
    const matches: ResolvedNavMatch[] = [];
    for (const entry of MANAGEMENT_NAV_ENTRIES) {
      if ('children' in entry) {
        for (const child of entry.children) {
          matches.push({ group: entry, item: child });
        }
      } else {
        matches.push({ group: null, item: entry });
      }
    }
    return matches;
  }

  private findExactMatch(path: string): ResolvedNavMatch | undefined {
    return this.findAllNavMatches().find((match) => match.item.path === path);
  }

  private findLongestPrefixMatch(path: string): ResolvedNavMatch | undefined {
    const candidates = this.findAllNavMatches().filter(
      (match) => match.item.path !== '/' && path.startsWith(`${match.item.path}/`),
    );
    if (candidates.length === 0) {
      return undefined;
    }
    return candidates.sort((first, second) => second.item.path.length - first.item.path.length)[0];
  }

  private findParentItemInGroup(group: ModuleNavGroup, path: string): ModuleNavItem | undefined {
    const candidates = group.children.filter(
      (child) => child.path !== path && path.startsWith(`${child.path}/`),
    );
    if (candidates.length === 0) {
      return undefined;
    }
    return candidates.sort((first, second) => first.path.length - second.path.length)[0];
  }

  private buildFallbackFromSegments(path: string): readonly NavbarBreadcrumbItem[] {
    if (path === '/') {
      return [{ label: 'Dashboard' }];
    }
    const segments = path.split('/').filter(Boolean);
    return segments.map((segment) => ({ label: this.formatSegment(segment) }));
  }

  private formatSegment(segment: string): string {
    const decoded = decodeURIComponent(segment).replace(/[-_]+/g, ' ').trim();
    if (!decoded) {
      return segment;
    }
    return decoded.charAt(0).toUpperCase() + decoded.slice(1);
  }
}
