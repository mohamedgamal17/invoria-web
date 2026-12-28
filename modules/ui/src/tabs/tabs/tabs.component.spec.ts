import { Component, signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import {
  IvTabBadgeComponent,
  IvTabComponent,
  IvTabListComponent,
  IvTabPanelComponent,
  IvTabsComponent,
} from '../index';

@Component({
  standalone: true,
  imports: [
    IvTabsComponent,
    IvTabListComponent,
    IvTabComponent,
    IvTabBadgeComponent,
    IvTabPanelComponent,
  ],
  template: `
    <iv-tabs [(value)]="activeTab" [lazy]="true" [keepAlive]="true">
      <iv-tab-list>
        <iv-tab value="info">Info</iv-tab>
        <iv-tab value="batches">Batches<iv-tab-badge>4</iv-tab-badge></iv-tab>
        <iv-tab value="locked" [disabled]="true">Locked</iv-tab>
      </iv-tab-list>

      <iv-tab-panel value="info">
        <ng-template #content>
          <div class="panel-info">Info Content</div>
        </ng-template>
      </iv-tab-panel>
      <iv-tab-panel value="batches">
        <ng-template #content>
          <div class="panel-batches">Batches Content</div>
        </ng-template>
      </iv-tab-panel>
      <iv-tab-panel value="locked">
        <div class="panel-locked">Locked Content</div>
      </iv-tab-panel>
    </iv-tabs>
  `,
})
class TabsHostComponent {
  activeTab = signal<string>('info');
}

describe('IvTabsComponent', () => {
  let fixture: ComponentFixture<TabsHostComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [TabsHostComponent],
    }).compileComponents();

    fixture = TestBed.createComponent(TabsHostComponent);
    fixture.detectChanges();
  });

  it('mounts only the active tab panel initially in lazy mode and keeps activated panels alive', () => {
    const root = fixture.nativeElement as HTMLElement;
    expect(root.querySelector('.panel-info')).toBeTruthy();
    expect(root.querySelector('.panel-batches')).toBeNull();
    expect(root.querySelector('.iv-tab__badge')?.textContent?.trim()).toBe('4');

    const tabButtons = root.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabButtons[1].click();
    fixture.detectChanges();

    expect(fixture.componentInstance.activeTab()).toBe('batches');
    expect(root.querySelector('.panel-batches')).toBeTruthy();
    expect(root.querySelector('.panel-info')).toBeTruthy();
  });

  it('ignores clicks on disabled tabs', () => {
    const root = fixture.nativeElement as HTMLElement;
    const tabButtons = root.querySelectorAll<HTMLButtonElement>('[role="tab"]');
    tabButtons[2].click();
    fixture.detectChanges();

    expect(fixture.componentInstance.activeTab()).toBe('info');
    expect(root.querySelector('.panel-locked')).toBeNull();
  });

  it('supports keyboard ArrowRight and Home navigation across enabled tabs', () => {
    const root = fixture.nativeElement as HTMLElement;
    const tabList = root.querySelector('[role="tablist"]') as HTMLElement;
    const tabButtons = root.querySelectorAll<HTMLButtonElement>('[role="tab"]');

    tabButtons[0].focus();
    tabList.dispatchEvent(new KeyboardEvent('keydown', { key: 'ArrowRight', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTab()).toBe('batches');

    tabList.dispatchEvent(new KeyboardEvent('keydown', { key: 'Home', bubbles: true }));
    fixture.detectChanges();
    expect(fixture.componentInstance.activeTab()).toBe('info');
  });
});
