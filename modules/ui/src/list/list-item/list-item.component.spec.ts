import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Bell, Home, LucideAngularModule, Settings } from 'lucide-angular';
import {
  IvListComponent,
  IvListItemBadgeComponent,
  IvListItemComponent,
  IvListItemIconComponent,
  IvListItemLabelComponent,
  type IvListDirection,
  type IvListGap,
  type IvListItemVariant,
} from '../index';

@Component({
  standalone: true,
  imports: [
    LucideAngularModule,
    IvListComponent,
    IvListItemComponent,
    IvListItemIconComponent,
    IvListItemLabelComponent,
    IvListItemBadgeComponent,
  ],
  template: `
    <iv-list [direction]="direction()" [gap]="gap()" [divide]="divide()" [variant]="listVariant()">
      <iv-list-item [active]="true" (click)="onItemSelect('overview')">
        <iv-list-item-icon><lucide-icon [img]="homeIcon" [size]="16" /></iv-list-item-icon>
        <iv-list-item-label>Overview</iv-list-item-label>
        @if (badgeCount() !== null) {
          <iv-list-item-badge>{{ badgeCount() }}</iv-list-item-badge>
        }
      </iv-list-item>
      <iv-list-item [variant]="itemVariant()" (click)="onItemSelect('notifications')">
        <iv-list-item-icon><lucide-icon [img]="bellIcon" [size]="16" /></iv-list-item-icon>
        <iv-list-item-label>Notifications</iv-list-item-label>
        <iv-list-item-badge>New</iv-list-item-badge>
      </iv-list-item>
      <iv-list-item [disabled]="true" (click)="onItemSelect('settings')">
        <iv-list-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-list-item-icon>
        <iv-list-item-label>Settings</iv-list-item-label>
      </iv-list-item>
      <iv-list-item>
        <span data-testid="projected-item">Projected Content</span>
      </iv-list-item>
    </iv-list>
  `,
})
class ListItemHostComponent {
  readonly direction = signal<IvListDirection>('vertical');
  readonly gap = signal<IvListGap>('none');
  readonly divide = signal<boolean>(false);
  readonly listVariant = signal<IvListItemVariant | null>(null);
  readonly itemVariant = signal<IvListItemVariant | null>(null);
  readonly badgeCount = signal<number | string | null>(0);
  readonly selectedKeys: string[] = [];

  readonly homeIcon = Home;
  readonly bellIcon = Bell;
  readonly settingsIcon = Settings;

  onItemSelect(key: string): void {
    this.selectedKeys.push(key);
  }
}

@Component({
  standalone: true,
  imports: [IvListItemComponent, IvListItemLabelComponent],
  template: `
    <iv-list-item variant="underline" [active]="true">
      <iv-list-item-label>Standalone</iv-list-item-label>
    </iv-list-item>
  `,
})
class StandaloneListItemHostComponent {}

describe('IvListItemComponent', () => {
  let hostFixture: ComponentFixture<ListItemHostComponent>;
  let hostComponent: ListItemHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [
        ListItemHostComponent,
        StandaloneListItemHostComponent,
        IvListComponent,
        IvListItemComponent,
      ],
    }).compileComponents();

    hostFixture = TestBed.createComponent(ListItemHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('renders label, icon, active state, badge (including 0), and projected content', () => {
    const buttons = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-list-item');
    const firstButton = buttons[0] as HTMLButtonElement;
    expect(firstButton.textContent).toContain('Overview');
    expect(firstButton.querySelector('lucide-icon')).not.toBeNull();
    expect(firstButton.classList.contains('iv-list-item--active')).toBe(true);
    expect(firstButton.getAttribute('aria-current')).toBe('page');
    expect(firstButton.querySelector('.iv-list-item__badge')?.textContent?.trim()).toBe('0');

    hostComponent.badgeCount.set(null);
    hostFixture.detectChanges();
    expect(firstButton.querySelector('.iv-list-item__badge')).toBeNull();

    const projected = (hostFixture.nativeElement as HTMLElement).querySelector(
      '[data-testid="projected-item"]',
    );
    expect(projected?.textContent).toContain('Projected Content');
  });

  it('inherits direction and divide host classes from parent iv-list', () => {
    hostComponent.direction.set('horizontal');
    hostComponent.divide.set(true);
    hostFixture.detectChanges();

    const itemHosts = (hostFixture.nativeElement as HTMLElement).querySelectorAll('iv-list-item');
    expect(itemHosts[0]?.classList.contains('iv-list-item-host--divided')).toBe(true);
    expect(itemHosts[0]?.classList.contains('iv-list-item-host--horizontal')).toBe(true);
  });

  it('applies divided and gap classes together for vertical and horizontal lists', () => {
    hostComponent.divide.set(true);
    hostComponent.gap.set('md');
    hostFixture.detectChanges();

    const listElement = (hostFixture.nativeElement as HTMLElement).querySelector('.iv-list');
    const itemHosts = (hostFixture.nativeElement as HTMLElement).querySelectorAll('iv-list-item');
    expect(listElement?.classList.contains('iv-list--divide')).toBe(true);
    expect(listElement?.classList.contains('iv-list--gap-md')).toBe(true);
    expect(itemHosts[0]?.classList.contains('iv-list-item-host--divided')).toBe(true);
    expect(itemHosts[0]?.classList.contains('iv-list-item-host--vertical')).toBe(true);

    hostComponent.direction.set('horizontal');
    hostFixture.detectChanges();

    expect(listElement?.classList.contains('iv-list--horizontal')).toBe(true);
    expect(itemHosts[0]?.classList.contains('iv-list-item-host--horizontal')).toBe(true);
  });

  it('inherits variant from parent iv-list and allows per-item override', () => {
    hostComponent.listVariant.set('pill');
    hostFixture.detectChanges();

    const buttons = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-list-item');
    expect(buttons[0]?.classList.contains('iv-list-item--pill')).toBe(true);
    expect(buttons[1]?.classList.contains('iv-list-item--pill')).toBe(true);

    hostComponent.itemVariant.set('underline');
    hostFixture.detectChanges();

    expect(buttons[0]?.classList.contains('iv-list-item--pill')).toBe(true);
    expect(buttons[1]?.classList.contains('iv-list-item--underline')).toBe(true);
  });

  it('emits click when enabled and blocks click when disabled', () => {
    const buttons = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-list-item');
    const activeButton = buttons[0] as HTMLButtonElement;
    const disabledButton = buttons[2] as HTMLButtonElement;

    expect(disabledButton.disabled).toBe(true);
    expect(disabledButton.classList.contains('iv-list-item--disabled')).toBe(true);

    activeButton.click();
    disabledButton.click();

    expect(hostComponent.selectedKeys).toEqual(['overview']);
  });

  it('renders standalone iv-list-item without parent iv-list using default vertical direction', () => {
    const itemFixture = TestBed.createComponent(StandaloneListItemHostComponent);
    itemFixture.detectChanges();

    const button = (itemFixture.nativeElement as HTMLElement).querySelector('.iv-list-item');
    expect(button?.textContent).toContain('Standalone');
    expect(button?.classList.contains('iv-list-item--underline')).toBe(true);
    expect(button?.classList.contains('iv-list-item--vertical')).toBe(true);
    expect(button?.classList.contains('iv-list-item--active')).toBe(true);
  });
});
