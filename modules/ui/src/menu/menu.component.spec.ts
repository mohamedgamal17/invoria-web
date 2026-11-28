import { Component, ElementRef, signal, viewChild } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Copy, Pencil, Trash2 } from 'lucide-angular';
import { IvListItemComponent } from '../list';
import type { IvOverlayCloseReason } from '../overlay';
import { IvMenuComponent, type IvMenuItem, type IvMenuItemSelectEvent } from './index';

@Component({
  standalone: true,
  imports: [IvMenuComponent],
  template: `
    <button #anchorButton type="button" data-testid="anchor-btn">Actions</button>

    <iv-menu
      #menuRef
      [(open)]="isOpen"
      [anchor]="anchorElement()"
      [items]="items()"
      [closeOnSelect]="closeOnSelect()"
      [styleClass]="styleClass()"
      (opened)="onOpened()"
      (closed)="onClosed($event)"
      (itemSelect)="onItemSelect($event)"
    />
  `,
})
class DataMenuHostComponent {
  readonly anchorButton = viewChild<ElementRef<HTMLElement>>('anchorButton');
  readonly menuRef = viewChild.required<IvMenuComponent>('menuRef');

  readonly anchorElement = () => this.anchorButton();
  readonly isOpen = signal(false);
  readonly closeOnSelect = signal(true);
  readonly styleClass = signal('');
  readonly items = signal<IvMenuItem[]>([
    { id: 'edit', label: 'Edit', icon: Pencil },
    { id: 'duplicate', label: 'Duplicate', icon: Copy, badge: 'New' },
    { id: 'sep', label: '', separator: true },
    { id: 'delete', label: 'Delete', icon: Trash2, disabled: true },
  ]);

  openCount = 0;
  readonly closeReasons: IvOverlayCloseReason[] = [];
  readonly selectedEvents: IvMenuItemSelectEvent[] = [];

  onOpened(): void {
    this.openCount += 1;
  }

  onClosed(reason: IvOverlayCloseReason): void {
    this.closeReasons.push(reason);
  }

  onItemSelect(event: IvMenuItemSelectEvent): void {
    this.selectedEvents.push(event);
  }
}

@Component({
  standalone: true,
  imports: [IvMenuComponent],
  template: `
    <button #anchorButton type="button">Custom Template</button>

    <iv-menu #menuRef [(open)]="isOpen" [anchor]="anchorElement()" [items]="items()">
      <ng-template #menuItem let-item let-index="index">
        <button
          type="button"
          class="custom-menu-item"
          [attr.data-testid]="'custom-item-' + index"
          (click)="onCustomClick(item)"
        >
          {{ index + 1 }}. {{ item.label }}
        </button>
      </ng-template>
    </iv-menu>
  `,
})
class CustomTemplateMenuHostComponent {
  readonly anchorButton = viewChild<ElementRef<HTMLElement>>('anchorButton');
  readonly menuRef = viewChild.required<IvMenuComponent>('menuRef');

  readonly anchorElement = () => this.anchorButton();
  readonly isOpen = signal(false);
  readonly items = signal<IvMenuItem[]>([
    { id: 'first', label: 'First Action' },
    { id: 'second', label: 'Second Action' },
  ]);

  readonly clickedLabels: string[] = [];

  onCustomClick(item: IvMenuItem): void {
    this.clickedLabels.push(item.label);
  }
}

@Component({
  standalone: true,
  imports: [IvMenuComponent],
  template: `
    <button #anchorButton type="button">Grouped</button>

    <iv-menu
      #menuRef
      [(open)]="isOpen"
      [anchor]="anchorElement()"
      [items]="items()"
      (itemSelect)="onItemSelect($event)"
    />
  `,
})
class GroupedMenuHostComponent {
  readonly anchorButton = viewChild<ElementRef<HTMLElement>>('anchorButton');
  readonly menuRef = viewChild.required<IvMenuComponent>('menuRef');

  readonly anchorElement = () => this.anchorButton();
  readonly isOpen = signal(false);
  readonly selectedEvents: IvMenuItemSelectEvent[] = [];
  readonly items = signal<IvMenuItem[]>([
    {
      id: 'general-group',
      label: 'General',
      items: [
        { id: 'edit', label: 'Edit', icon: Pencil },
        { id: 'duplicate', label: 'Duplicate', icon: Copy },
      ],
    },
    {
      id: 'danger-group',
      label: 'Restricted',
      disabled: true,
      items: [{ id: 'delete', label: 'Delete', icon: Trash2 }],
    },
  ]);

  onItemSelect(event: IvMenuItemSelectEvent): void {
    this.selectedEvents.push(event);
  }
}

@Component({
  standalone: true,
  imports: [IvMenuComponent],
  template: `
    <button #anchorButton type="button">Custom Group</button>

    <iv-menu #menuRef [(open)]="isOpen" [anchor]="anchorElement()" [items]="items()">
      <ng-template #menuGroup let-groupItem let-groupIndex="index">
        <div class="custom-group-header" [attr.data-testid]="'custom-group-' + groupIndex">
          {{ groupIndex + 1 }}: {{ groupItem.label }}
        </div>
      </ng-template>
    </iv-menu>
  `,
})
class CustomGroupTemplateMenuHostComponent {
  readonly anchorButton = viewChild<ElementRef<HTMLElement>>('anchorButton');
  readonly menuRef = viewChild.required<IvMenuComponent>('menuRef');

  readonly anchorElement = () => this.anchorButton();
  readonly isOpen = signal(false);
  readonly items = signal<IvMenuItem[]>([
    {
      id: 'group-one',
      label: 'Primary',
      items: [{ id: 'first', label: 'First Action' }],
    },
    {
      id: 'group-two',
      label: 'Secondary',
      items: [{ id: 'second', label: 'Second Action' }],
    },
  ]);
}

@Component({
  standalone: true,
  imports: [IvMenuComponent, IvListItemComponent],
  template: `
    <button #anchorButton type="button">Projected</button>

    <iv-menu #menuRef [(open)]="isOpen" [anchor]="anchorElement()">
      <iv-list-item label="Projected One" (itemClick)="onProjectedClick('one')" />
      <iv-list-item label="Projected Two" (itemClick)="onProjectedClick('two')" />
    </iv-menu>
  `,
})
class ProjectedMenuHostComponent {
  readonly anchorButton = viewChild<ElementRef<HTMLElement>>('anchorButton');
  readonly menuRef = viewChild.required<IvMenuComponent>('menuRef');

  readonly anchorElement = () => this.anchorButton();
  readonly isOpen = signal(false);
  readonly clickedItems: string[] = [];

  onProjectedClick(key: string): void {
    this.clickedItems.push(key);
  }
}

describe('IvMenuComponent', () => {
  describe('with data-driven items', () => {
    let fixture: ComponentFixture<DataMenuHostComponent>;
    let host: DataMenuHostComponent;

    beforeEach(async () => {
      vi.useFakeTimers();
      await TestBed.configureTestingModule({
        imports: [DataMenuHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(DataMenuHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    afterEach(() => {
      host.isOpen.set(false);
      fixture.detectChanges();
      vi.advanceTimersByTime(150);
      vi.useRealTimers();
    });

    it('is closed by default and does not render menu items in DOM', () => {
      expect(document.body.querySelector('.iv-menu-panel')).toBeNull();
    });

    it('opens via imperative show(), hide(), and toggle() and renders items with icons and separators', () => {
      const menu = host.menuRef();

      menu.show();
      fixture.detectChanges();
      expect(host.isOpen()).toBe(true);
      expect(host.openCount).toBe(1);

      const listItems = document.body.querySelectorAll('iv-list-item');
      const separators = document.body.querySelectorAll('.iv-menu-separator');
      expect(listItems.length).toBe(3);
      expect(separators.length).toBe(1);
      expect(listItems[0]?.textContent).toContain('Edit');
      expect(listItems[1]?.textContent).toContain('Duplicate');
      expect(listItems[1]?.textContent).toContain('New');

      menu.hide();
      fixture.detectChanges();
      vi.advanceTimersByTime(150);
      fixture.detectChanges();
      expect(host.isOpen()).toBe(false);
      expect(host.closeReasons).toEqual(['programmatic']);

      menu.toggle();
      fixture.detectChanges();
      expect(host.isOpen()).toBe(true);
    });

    it('invokes item.command, emits itemSelect, and closes menu when closeOnSelect is true', () => {
      let commandCalled = false;
      host.items.update((currentItems) =>
        currentItems.map((menuItem, itemIndex) =>
          itemIndex === 0
            ? {
                ...menuItem,
                command: () => {
                  commandCalled = true;
                },
              }
            : menuItem,
        ),
      );

      host.menuRef().show();
      fixture.detectChanges();

      const firstButton = document.body.querySelector(
        'iv-list-item button.iv-list-item',
      ) as HTMLButtonElement;
      firstButton.click();
      fixture.detectChanges();

      expect(commandCalled).toBe(true);
      expect(host.selectedEvents.length).toBe(1);
      expect(host.selectedEvents[0]?.item.id).toBe('edit');
      expect(host.selectedEvents[0]?.index).toBe(0);
      expect(host.isOpen()).toBe(false);
    });

    it('keeps menu open when closeOnSelect is false', () => {
      host.closeOnSelect.set(false);
      host.menuRef().show();
      fixture.detectChanges();

      const firstButton = document.body.querySelector(
        'iv-list-item button.iv-list-item',
      ) as HTMLButtonElement;
      firstButton.click();
      fixture.detectChanges();

      expect(host.selectedEvents.length).toBe(1);
      expect(host.isOpen()).toBe(true);
    });

    it('ignores clicks on disabled items', () => {
      host.menuRef().show();
      fixture.detectChanges();

      const buttons = document.body.querySelectorAll('iv-list-item button.iv-list-item');
      const disabledButton = buttons[2] as HTMLButtonElement;
      expect(disabledButton.disabled).toBe(true);

      disabledButton.click();
      fixture.detectChanges();

      expect(host.selectedEvents.length).toBe(0);
      expect(host.isOpen()).toBe(true);
    });

    it('closes on Escape key', () => {
      host.menuRef().show();
      fixture.detectChanges();

      document.dispatchEvent(new KeyboardEvent('keydown', { key: 'Escape', bubbles: true }));
      fixture.detectChanges();
      vi.advanceTimersByTime(150);
      fixture.detectChanges();

      expect(host.isOpen()).toBe(false);
      expect(host.closeReasons).toEqual(['escape']);
    });
  });

  describe('with custom #menuItem template', () => {
    let fixture: ComponentFixture<CustomTemplateMenuHostComponent>;
    let host: CustomTemplateMenuHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [CustomTemplateMenuHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(CustomTemplateMenuHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    afterEach(() => {
      host.isOpen.set(false);
      fixture.detectChanges();
    });

    it('renders end-user custom template for each menu item', () => {
      host.menuRef().show();
      fixture.detectChanges();

      const firstCustom = document.body.querySelector(
        '[data-testid="custom-item-0"]',
      ) as HTMLButtonElement;
      const secondCustom = document.body.querySelector(
        '[data-testid="custom-item-1"]',
      ) as HTMLButtonElement;

      expect(firstCustom?.textContent?.trim()).toBe('1. First Action');
      expect(secondCustom?.textContent?.trim()).toBe('2. Second Action');

      secondCustom.click();
      fixture.detectChanges();
      expect(host.clickedLabels).toEqual(['Second Action']);
    });
  });

  describe('with projected content', () => {
    let fixture: ComponentFixture<ProjectedMenuHostComponent>;
    let host: ProjectedMenuHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [ProjectedMenuHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(ProjectedMenuHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    afterEach(() => {
      host.isOpen.set(false);
      fixture.detectChanges();
    });

    it('renders projected iv-list-item children when items array is empty', () => {
      host.menuRef().show();
      fixture.detectChanges();

      const buttons = document.body.querySelectorAll('iv-list-item button.iv-list-item');
      expect(buttons.length).toBe(2);
      expect(buttons[0]?.textContent).toContain('Projected One');
      expect(buttons[1]?.textContent).toContain('Projected Two');

      (buttons[0] as HTMLButtonElement).click();
      fixture.detectChanges();
      expect(host.clickedItems).toEqual(['one']);
    });
  });

  describe('with grouped items', () => {
    let fixture: ComponentFixture<GroupedMenuHostComponent>;
    let host: GroupedMenuHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [GroupedMenuHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(GroupedMenuHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    afterEach(() => {
      host.isOpen.set(false);
      fixture.detectChanges();
    });

    it('renders groups with role="group", headers, and nested items', () => {
      host.menuRef().show();
      fixture.detectChanges();

      const groups = document.body.querySelectorAll('.iv-menu-group[role="group"]');
      const headers = document.body.querySelectorAll('.iv-menu-group-header');
      const listItems = document.body.querySelectorAll('iv-list-item');

      expect(groups.length).toBe(2);
      expect(groups[0]?.getAttribute('aria-label')).toBe('General');
      expect(groups[1]?.getAttribute('aria-label')).toBe('Restricted');
      expect(headers.length).toBe(2);
      expect(headers[0]?.textContent?.trim()).toBe('General');
      expect(headers[1]?.textContent?.trim()).toBe('Restricted');
      expect(listItems.length).toBe(3);
    });

    it('invokes command, emits itemSelect, and closes menu when clicking a grouped item', () => {
      let commandCalled = false;
      host.items.update((currentGroups) =>
        currentGroups.map((groupItem, groupIndex) =>
          groupIndex === 0
            ? {
                ...groupItem,
                items: groupItem.items?.map((childItem, childIndex) =>
                  childIndex === 1
                    ? {
                        ...childItem,
                        command: () => {
                          commandCalled = true;
                        },
                      }
                    : childItem,
                ),
              }
            : groupItem,
        ),
      );

      host.menuRef().show();
      fixture.detectChanges();

      const buttons = document.body.querySelectorAll('iv-list-item button.iv-list-item');
      (buttons[1] as HTMLButtonElement).click();
      fixture.detectChanges();

      expect(commandCalled).toBe(true);
      expect(host.selectedEvents.length).toBe(1);
      expect(host.selectedEvents[0]?.item.id).toBe('duplicate');
      expect(host.selectedEvents[0]?.index).toBe(1);
      expect(host.isOpen()).toBe(false);
    });

    it('disables child items when parent group is disabled', () => {
      host.menuRef().show();
      fixture.detectChanges();

      const buttons = document.body.querySelectorAll('iv-list-item button.iv-list-item');
      const restrictedButton = buttons[2] as HTMLButtonElement;
      expect(restrictedButton.disabled).toBe(true);

      restrictedButton.click();
      fixture.detectChanges();

      expect(host.selectedEvents.length).toBe(0);
      expect(host.isOpen()).toBe(true);
    });
  });

  describe('with custom #menuGroup template', () => {
    let fixture: ComponentFixture<CustomGroupTemplateMenuHostComponent>;
    let host: CustomGroupTemplateMenuHostComponent;

    beforeEach(async () => {
      await TestBed.configureTestingModule({
        imports: [CustomGroupTemplateMenuHostComponent],
      }).compileComponents();

      fixture = TestBed.createComponent(CustomGroupTemplateMenuHostComponent);
      host = fixture.componentInstance;
      fixture.detectChanges();
    });

    afterEach(() => {
      host.isOpen.set(false);
      fixture.detectChanges();
    });

    it('renders custom group header template for each group', () => {
      host.menuRef().show();
      fixture.detectChanges();

      const firstHeader = document.body.querySelector('[data-testid="custom-group-0"]');
      const secondHeader = document.body.querySelector('[data-testid="custom-group-1"]');

      expect(firstHeader?.textContent?.trim()).toBe('1: Primary');
      expect(secondHeader?.textContent?.trim()).toBe('2: Secondary');
    });
  });
});
