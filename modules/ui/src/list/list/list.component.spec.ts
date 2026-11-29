import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import type { IvListItemVariant } from '../list-item/list-item.types';
import { IvListComponent } from './list.component';
import type { IvListDirection, IvListGap } from './list.types';

@Component({
  standalone: true,
  imports: [IvListComponent],
  template: `
    <iv-list
      [direction]="direction()"
      [gap]="gap()"
      [divide]="divide()"
      [variant]="variant()"
      [ariaLabel]="ariaLabel()"
      [styleClass]="styleClass()"
    >
      <div data-testid="projected-child">Child item</div>
    </iv-list>
  `,
})
class ListHostComponent {
  readonly direction = signal<IvListDirection>('vertical');
  readonly gap = signal<IvListGap>('none');
  readonly divide = signal<boolean>(false);
  readonly variant = signal<IvListItemVariant | null>(null);
  readonly ariaLabel = signal<string>('Navigation list');
  readonly styleClass = signal<string>('custom-list');
}

describe('IvListComponent', () => {
  let hostFixture: ComponentFixture<ListHostComponent>;
  let hostComponent: ListHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ListHostComponent, IvListComponent],
    }).compileComponents();

    hostFixture = TestBed.createComponent(ListHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('renders iv-list with default vertical direction, gap-none, aria-label, styleClass, and projected content', () => {
    const listElement = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-list');
    expect(listElement).not.toBeNull();
    expect(listElement?.getAttribute('role')).toBe('list');
    expect(listElement?.getAttribute('aria-label')).toBe('Navigation list');
    expect(listElement?.classList.contains('iv-list--vertical')).toBe(true);
    expect(listElement?.classList.contains('iv-list--gap-none')).toBe(true);
    expect(listElement?.classList.contains('custom-list')).toBe(true);

    const projectedChild = (hostFixture.nativeElement as HTMLElement).querySelector(
      '[data-testid="projected-child"]',
    );
    expect(projectedChild?.textContent).toContain('Child item');
  });

  it('applies horizontal direction, gap scale, and divide classes', () => {
    hostComponent.direction.set('horizontal');
    hostComponent.gap.set('md');
    hostComponent.divide.set(true);
    hostFixture.detectChanges();

    const listElement = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-list');
    expect(listElement?.classList.contains('iv-list--horizontal')).toBe(true);
    expect(listElement?.classList.contains('iv-list--gap-md')).toBe(true);
    expect(listElement?.classList.contains('iv-list--divide')).toBe(true);
  });

  it('defaults to gap-sm when gap is not provided', () => {
    const directFixture = TestBed.createComponent(IvListComponent);
    directFixture.detectChanges();

    const listElement = (directFixture.nativeElement as HTMLElement).querySelector('.iv-list');
    expect(listElement?.classList.contains('iv-list--gap-sm')).toBe(true);
  });

  it('omits aria-label when empty and ignores whitespace-only styleClass', () => {
    hostComponent.ariaLabel.set('');
    hostComponent.styleClass.set('   ');
    hostFixture.detectChanges();

    const listElement = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-list');
    expect(listElement?.hasAttribute('aria-label')).toBe(false);
    expect(listElement?.classList.contains('custom-list')).toBe(false);
    expect(Array.from(listElement?.classList ?? [])).toHaveLength(3);
  });
});
