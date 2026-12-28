import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { FileText, Folder, LucideAngularModule, Settings } from 'lucide-angular';
import {
  IV_TREE_COMPONENTS,
  type IvTreeConnectorAppearance,
  type IvTreeItemVariant,
} from '../index';

@Component({
  standalone: true,
  imports: [LucideAngularModule, ...IV_TREE_COMPONENTS],
  template: `
    <iv-tree [variant]="treeVariant()" [connectorAppearance]="connectorAppearance()">
      <iv-tree-item [active]="true" [(expanded)]="rootExpanded" (click)="onItemSelect('workspace')">
        <iv-tree-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-tree-item-icon>
        <iv-tree-item-label>Workspace</iv-tree-item-label>
        @if (badgeCount() !== null) {
          <iv-tree-item-badge>{{ badgeCount() }}</iv-tree-item-badge>
        }
        <iv-tree-item
          [variant]="childVariant()"
          [(expanded)]="nestedExpanded"
          (click)="onItemSelect('modules')"
        >
          <iv-tree-item-icon><lucide-icon [img]="folderIcon" [size]="16" /></iv-tree-item-icon>
          <iv-tree-item-label>Modules</iv-tree-item-label>
          <iv-tree-item (click)="onItemSelect('sidebar')">
            <iv-tree-item-icon>
              <lucide-icon [img]="fileIcon" [size]="16" />
            </iv-tree-item-icon>
            <iv-tree-item-label>Sidebar</iv-tree-item-label>
          </iv-tree-item>
        </iv-tree-item>
      </iv-tree-item>

      <iv-tree-item [disabled]="true" [expandable]="true" (click)="onItemSelect('restricted')">
        <iv-tree-item-icon><lucide-icon [img]="settingsIcon" [size]="16" /></iv-tree-item-icon>
        <iv-tree-item-label>Restricted</iv-tree-item-label>
      </iv-tree-item>
    </iv-tree>
  `,
})
class TreeItemHostComponent {
  readonly treeVariant = signal<IvTreeItemVariant | null>(null);
  readonly connectorAppearance = signal<IvTreeConnectorAppearance>('none');
  readonly childVariant = signal<IvTreeItemVariant | null>(null);
  readonly badgeCount = signal<number | string | null>(0);
  readonly rootExpanded = signal<boolean>(true);
  readonly nestedExpanded = signal<boolean>(false);
  readonly selectedKeys: string[] = [];

  readonly folderIcon = Folder;
  readonly fileIcon = FileText;
  readonly settingsIcon = Settings;

  onItemSelect(key: string): void {
    this.selectedKeys.push(key);
  }
}

describe('IvTreeItemComponent', () => {
  let hostFixture: ComponentFixture<TreeItemHostComponent>;
  let hostComponent: TreeItemHostComponent;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TreeItemHostComponent, ...IV_TREE_COMPONENTS],
    }).compileComponents();

    hostFixture = TestBed.createComponent(TreeItemHostComponent);
    hostComponent = hostFixture.componentInstance;
    hostFixture.detectChanges();
  });

  it('renders label, icon, active state, badge (including 0), and depth indentation', () => {
    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-tree-item');
    const rootItem = items[0] as HTMLElement;
    const rootContent = rootItem.querySelector('.iv-tree-item__content') as HTMLButtonElement;

    expect(rootContent.textContent).toContain('Workspace');
    expect(rootContent.querySelector('lucide-icon')).not.toBeNull();
    expect(rootItem.classList.contains('iv-tree-item--active')).toBe(true);
    expect(rootContent.getAttribute('aria-current')).toBe('page');
    expect(rootContent.querySelector('.iv-tree-item__badge')?.textContent?.trim()).toBe('0');
    expect(rootItem.style.paddingInlineStart).toContain('* 0');

    const nestedItem = items[1] as HTMLElement;
    expect(nestedItem.style.paddingInlineStart).toContain('* 1');

    hostComponent.badgeCount.set(null);
    hostFixture.detectChanges();
    expect(rootContent.querySelector('.iv-tree-item__badge')).toBeNull();
  });

  it('toggles nested subtree when chevron toggle button is clicked', () => {
    expect((hostFixture.nativeElement as HTMLElement).textContent).not.toContain('Sidebar');

    const toggleButtons = (hostFixture.nativeElement as HTMLElement).querySelectorAll(
      '.iv-tree-item__toggle',
    );
    const nestedToggle = toggleButtons[1] as HTMLButtonElement;
    nestedToggle.click();
    hostFixture.detectChanges();

    expect(hostComponent.nestedExpanded()).toBe(true);
    expect((hostFixture.nativeElement as HTMLElement).textContent).toContain('Sidebar');

    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-tree-item');
    const leafItem = items[2] as HTMLElement;
    expect(leafItem.style.paddingInlineStart).toContain('* 2');
  });

  it('inherits variant from parent iv-tree and allows per-item override', () => {
    hostComponent.treeVariant.set('pill');
    hostFixture.detectChanges();

    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-tree-item');
    expect(items[0]?.classList.contains('iv-tree-item--pill')).toBe(true);
    expect(items[1]?.classList.contains('iv-tree-item--pill')).toBe(true);

    hostComponent.childVariant.set('underline');
    hostFixture.detectChanges();

    expect(items[0]?.classList.contains('iv-tree-item--pill')).toBe(true);
    expect(items[1]?.classList.contains('iv-tree-item--underline')).toBe(true);
  });

  it('emits click when enabled and blocks click and toggle when disabled', () => {
    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-tree-item');
    const rootContent = items[0]?.querySelector('.iv-tree-item__content') as HTMLButtonElement;
    const disabledItem = items[2] as HTMLElement;
    const disabledContent = disabledItem.querySelector(
      '.iv-tree-item__content',
    ) as HTMLButtonElement;
    const disabledToggle = disabledItem.querySelector('.iv-tree-item__toggle') as HTMLButtonElement;

    expect(disabledContent.disabled).toBe(true);
    expect(disabledToggle.disabled).toBe(true);
    expect(disabledItem.classList.contains('iv-tree-item--disabled')).toBe(true);

    rootContent.click();
    disabledContent.click();
    disabledToggle.click();

    expect(hostComponent.selectedKeys).toEqual(['workspace']);
  });

  it('renders connector guides only for nested items when parent tree has connectorAppearance set', () => {
    expect(
      (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-tree-item__connector'),
    ).toHaveLength(0);

    hostComponent.connectorAppearance.set('dashed');
    hostComponent.nestedExpanded.set(true);
    hostFixture.detectChanges();

    const connectors = (hostFixture.nativeElement as HTMLElement).querySelectorAll(
      '.iv-tree-item__connector',
    );
    expect(connectors).toHaveLength(2);

    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-tree-item');
    expect(items[0]?.classList.contains('iv-tree-item--connector-dashed')).toBe(true);
    expect(items[1]?.querySelector('.iv-tree-item__connector')).not.toBeNull();
    expect(items[2]?.querySelector('.iv-tree-item__connector')).not.toBeNull();
  });

  it('wraps toggle caret and content button inside a unified row container', () => {
    const items = (hostFixture.nativeElement as HTMLElement).querySelectorAll('.iv-tree-item');
    const rootItem = items[0] as HTMLElement;
    const rowElement = rootItem.querySelector(':scope > .iv-tree-item__row') as HTMLElement | null;
    const toggleButton = rowElement?.querySelector(
      ':scope > .iv-tree-item__toggle',
    ) as HTMLButtonElement | null;
    const toggleIcon = toggleButton?.querySelector('.iv-tree-item__toggle-icon');
    const contentButton = rowElement?.querySelector(
      ':scope > .iv-tree-item__content',
    ) as HTMLButtonElement | null;

    expect(rowElement).not.toBeNull();
    expect(toggleButton).not.toBeNull();
    expect(toggleButton?.classList.contains('iv-tree-item__toggle--expanded')).toBe(true);
    expect(toggleIcon).not.toBeNull();
    expect(contentButton).not.toBeNull();
    expect(contentButton?.textContent).toContain('Workspace');
  });
});
