import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { IvListItemVariant } from '../../list/list-item/list-item.types';
import { IvTreeComponent } from './tree.component';
import type { IvTreeConnectorAppearance, IvTreeGap } from './tree.types';

@Component({
  standalone: true,
  imports: [IvTreeComponent],
  template: `
    <iv-tree
      [gap]="gap()"
      [variant]="variant()"
      [connectorAppearance]="connectorAppearance()"
      [ariaLabel]="ariaLabel()"
      [styleClass]="styleClass()"
    >
      <div data-testid="projected-child">Tree node</div>
    </iv-tree>
  `,
})
class TreeHostComponent {
  readonly gap = signal<IvTreeGap>('none');
  readonly variant = signal<IvListItemVariant | null>(null);
  readonly connectorAppearance = signal<IvTreeConnectorAppearance>('none');
  readonly ariaLabel = signal<string>('Workspace tree');
  readonly styleClass = signal<string>('custom-tree');
}

describe('IvTreeComponent', () => {
  let hostFixture: ComponentFixture<TreeHostComponent>;
  let hostComponent: TreeHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeHostComponent, IvTreeComponent],
    }).compileComponents();

    hostFixture = TestBed.createComponent(TreeHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('renders iv-tree with role="tree", gap-none, aria-label, styleClass, and projected content', () => {
    const treeElement = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-tree');
    expect(treeElement).not.toBeNull();
    expect(treeElement?.getAttribute('role')).toBe('tree');
    expect(treeElement?.getAttribute('aria-label')).toBe('Workspace tree');
    expect(treeElement?.classList.contains('iv-tree--gap-none')).toBe(true);
    expect(treeElement?.classList.contains('custom-tree')).toBe(true);

    const projectedChild = (hostFixture.nativeElement as HTMLElement).querySelector(
      '[data-testid="projected-child"]',
    );
    expect(projectedChild?.textContent).toContain('Tree node');
  });

  it('applies gap scale classes', () => {
    hostComponent.gap.set('md');
    hostFixture.detectChanges();

    const treeElement = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-tree');
    expect(treeElement?.classList.contains('iv-tree--gap-md')).toBe(true);
  });

  it('defaults to gap-sm when gap is not provided', () => {
    const directFixture = TestBed.createComponent(IvTreeComponent);
    directFixture.detectChanges();

    const treeElement = (directFixture.nativeElement as HTMLElement).querySelector('.iv-tree');
    expect(treeElement?.classList.contains('iv-tree--gap-sm')).toBe(true);
  });

  it('omits aria-label when empty and ignores whitespace-only styleClass', () => {
    hostComponent.ariaLabel.set('');
    hostComponent.styleClass.set('   ');
    hostFixture.detectChanges();

    const treeElement = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-tree');
    expect(treeElement?.hasAttribute('aria-label')).toBe(false);
    expect(treeElement?.classList.contains('custom-tree')).toBe(false);
    expect(Array.from(treeElement?.classList ?? [])).toHaveLength(2);
  });

  it('applies connector appearance classes when configured', () => {
    const treeElement = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-tree');
    expect(treeElement?.classList.contains('iv-tree--connector-solid')).toBe(false);

    for (const appearance of ['solid', 'dashed', 'dotted'] as const) {
      hostComponent.connectorAppearance.set(appearance);
      hostFixture.detectChanges();
      expect(treeElement?.classList.contains(`iv-tree--connector-${appearance}`)).toBe(true);
    }

    hostComponent.connectorAppearance.set('none');
    hostFixture.detectChanges();
    expect(treeElement?.classList.contains('iv-tree--connector-dotted')).toBe(false);
  });
});
