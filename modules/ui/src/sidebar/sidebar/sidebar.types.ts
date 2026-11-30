/**
 * 'expanded' — Full-width sidebar with labels visible.
 * 'collapsed' — Icon-only rail (labels hidden).
 * 'overlay' — Off-canvas drawer (mobile).
 * 'auto' — Responsive: expanded > 1024px, collapsed 768-1024px, overlay < 768px.
 */
export type IvSidebarMode = 'expanded' | 'collapsed' | 'overlay' | 'auto';

/**
 * Visual appearance of the sidebar surface.
 * 'default' — Surface background with end/start border.
 * 'inset' — Subtle secondary background without border.
 * 'floating' — Elevated card with rounded corners and shadow.
 * 'transparent' — No background or border.
 */
export type IvSidebarAppearance = 'default' | 'inset' | 'floating' | 'transparent';

/**
 * Which side of the viewport the sidebar is pinned to.
 */
export type IvSidebarPosition = 'start' | 'end';
