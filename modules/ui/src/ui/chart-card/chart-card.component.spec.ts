import { ComponentFixture, TestBed } from '@angular/core/testing';
import { vi } from 'vitest';
import { provideEchartsCore } from 'ngx-echarts';
import * as echarts from 'echarts/core';
import { BarChart, LineChart } from 'echarts/charts';
import { GridComponent, LegendComponent, TooltipComponent } from 'echarts/components';
import { CanvasRenderer } from 'echarts/renderers';
import { ReportPeriod } from '@invoria/utils';
import { ChartCardComponent } from './chart-card.component';

echarts.use([
  BarChart,
  LineChart,
  GridComponent,
  TooltipComponent,
  LegendComponent,
  CanvasRenderer,
]);

describe('ChartCardComponent', () => {
  let component: ChartCardComponent;
  let fixture: ComponentFixture<ChartCardComponent>;

  beforeEach(async () => {
    vi.stubGlobal(
      'ResizeObserver',
      class {
        observe(): void {}
        unobserve(): void {}
        disconnect(): void {}
      },
    );

    await TestBed.configureTestingModule({
      imports: [ChartCardComponent],
      providers: [provideEchartsCore({ echarts })],
    }).compileComponents();

    fixture = TestBed.createComponent(ChartCardComponent);
    component = fixture.componentInstance;
  });

  it('renders title and subtitle inside iv-card', () => {
    fixture.componentRef.setInput('title', 'Weekly Revenue');
    fixture.componentRef.setInput('subtitle', 'Last 7 days');
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-card')).not.toBeNull();
    expect(element.textContent).toContain('Weekly Revenue');
    expect(element.textContent).toContain('Last 7 days');
  });

  it('renders skeleton block when loading is true', () => {
    fixture.componentRef.setInput('title', 'Loading Chart');
    fixture.componentRef.setInput('loading', true);
    fixture.detectChanges();

    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('.iv-skeleton-block')).not.toBeNull();
    expect(element.querySelector('[echarts]')).toBeNull();
  });

  it('renders iv-button period selector options and emits periodChange', () => {
    fixture.componentRef.setInput('title', 'Sales Trend');
    fixture.componentRef.setInput('showPeriodSelector', true);
    fixture.componentRef.setInput('selectedPeriod', ReportPeriod.Daily);
    fixture.detectChanges();

    const emitted: ReportPeriod[] = [];
    component.periodChange.subscribe((period) => emitted.push(period));

    const buttons = (fixture.nativeElement as HTMLElement).querySelectorAll('iv-button button');
    expect(buttons.length).toBe(component.periodOptions().length);

    (buttons[1] as HTMLButtonElement | undefined)?.click();
    expect(emitted.length).toBe(1);
    expect(emitted[0]).toBe(component.periodOptions()[1]?.value);
  });

  it('builds placeholder emptyOptions with emptyText graphic when options are null', () => {
    fixture.componentRef.setInput('title', 'Orders');
    fixture.componentRef.setInput('emptyText', 'No orders yet');
    fixture.componentRef.setInput('selectedPeriod', ReportPeriod.Monthly);
    fixture.detectChanges();

    const empty = component.emptyOptions() as Record<string, unknown>;
    expect(empty['graphic']).toBeTruthy();
  });
});
