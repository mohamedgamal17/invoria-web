import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Copy, LucideAngularModule, Pencil, Trash2 } from 'lucide-angular';
import { IV_ITEM_COMPONENTS } from '../../common';
import { IV_MENU_COMPONENTS, IvMenuComponent } from '../index';

@Component({
  standalone: true,
  imports: [...IV_MENU_COMPONENTS, ...IV_ITEM_COMPONENTS, LucideAngularModule],
  template: `
    <button #anchorButton type="button" data-testid="anchor-btn">Actions</button>

    <iv-menu
      #menuRef
      [(open)]="isOpen"
      [anchor]="anchorElement()"
      [closeOnSelect]="closeOnSelect()"
      (itemSelect)="selectedCount = selectedCount + 1"
    >
      <iv-menu-group>
        <iv-menu-label>Actions</iv-menu-label>
        <iv-menu-item (selected)="lastAction = 'edit'">
          <iv-item-media><lucide-icon [img]="editIcon" [size]="16" /></iv-item-media>
          <iv-item-title>Edit</iv-item-title>
        </iv-menu-item>
        <iv-menu-item (selected)="lastAction = 'duplicate'">
          <iv-item-media><lucide-icon [img]="copyIcon" [size]="16" /></iv-item-media>
          <iv-item-title>Duplicate</iv-item-title>
          <iv-item-trailing>New</iv-item-trailing>
        </iv-menu-item>
      </iv-menu-group>
      <iv-menu-separator />
      <iv-menu-group [disabled]="groupDisabled()">
        <iv-menu-item [disabled]="true" (selected)="lastAction = 'delete'">
          <iv-item-media><lucide-icon [img]="deleteIcon" [size]="16" /></iv-item-media>
          <iv-item-title>Delete</iv-item-title>
        </iv-menu-item>
      </iv-menu-group>
    </iv-menu>
  `,
})
class ComposedMenuHostComponent {
  readonly anchorButton = viewChild<ElementRef<HTMLElement>>('anchorButton');
  readonly menuRef = viewChild.required<IvMenuComponent>('menuRef');

  readonly anchorElement = () => this.anchorButton();
  readonly isOpen = signal(false);
  readonly closeOnSelect = signal(true);
  readonly groupDisabled = signal(false);
  selectedCount = 0;
  lastAction = '';

  readonly editIcon = Pencil;
  readonly copyIcon = Copy;
  readonly deleteIcon = Trash2;
}

describe('IvMenuComponent', () => {
  let fixture: ComponentFixture<ComposedMenuHostComponent>;
  let host: ComposedMenuHostComponent;

  beforeEach(async () => {
    vi.useFakeTimers();
    await TestBed.configureTestingModule({
      imports: [ComposedMenuHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(ComposedMenuHostComponent);
    host = fixture.componentInstance;
    fixture.detectChanges();
  });

  afterEach(() => {
    host.isOpen.set(false);
    fixture.detectChanges();
    vi.advanceTimersByTime(150);
    vi.useRealTimers();
  });

  it('opens menu and selects composed menu item, closing when closeOnSelect is true', () => {
    host.menuRef().show();
    fixture.detectChanges();

    const items = document.querySelectorAll('button[role="menuitem"]') as NodeListOf<HTMLButtonElement>;
    expect(items.length).toBe(3);

    items[0].click();
    fixture.detectChanges();

    expect(host.lastAction).toBe('edit');
    expect(host.selectedCount).toBe(1);
    expect(host.isOpen()).toBe(false);
  });

  it('ignores disabled menu items and propagates group disabled state', () => {
    host.groupDisabled.set(true);
    host.menuRef().show();
    fixture.detectChanges();

    const items = document.querySelectorAll('button[role="menuitem"]') as NodeListOf<HTMLButtonElement>;
    items[2].click();
    fixture.detectChanges();

    expect(host.lastAction).toBe('');
    expect(host.selectedCount).toBe(0);
    expect(host.isOpen()).toBe(true);
  });
});
