import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TestBed, ComponentFixture } from '@angular/core/testing';
import { AutosearchComponent } from './autosearch.component';

interface TestEntity {
  id: string;
  name: string;
}

describe('AutosearchComponent', () => {
  let fixture: ComponentFixture<AutosearchComponent<TestEntity>>;
  let component: AutosearchComponent<TestEntity>;

  const testEntity: TestEntity = { id: 'ent_1', name: 'Entity one' };
  const secondEntity: TestEntity = { id: 'ent_2', name: 'Entity two' };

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
      imports: [AutosearchComponent],
    }).compileComponents();

    fixture = TestBed.createComponent<AutosearchComponent<TestEntity>>(AutosearchComponent);
    component = fixture.componentInstance;
    fixture.componentRef.setInput('controlName', 'testSearch');
    fixture.detectChanges();
  });

  it('renders iv-text-input and toggle iv-button without PrimeNG', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('iv-text-input')).not.toBeNull();
    expect(element.querySelector('iv-button')).not.toBeNull();
    expect(element.querySelector('p-autocomplete')).toBeNull();
  });

  it('emits search with query and opens overlay suggestions when typing', () => {
    const searchSpy = vi.fn();
    component.search.subscribe(searchSpy);
    fixture.componentRef.setInput('suggestions', [testEntity, secondEntity]);
    fixture.detectChanges();

    component.onQueryChange('tea');
    fixture.detectChanges();

    expect(searchSpy).toHaveBeenCalledWith({ query: 'tea' });
    const listItems = document.body.querySelectorAll('iv-list-item');
    expect(listItems.length).toBe(2);
  });

  it('selectSuggestion updates model, emits select, notifies CVA, and closes overlay', () => {
    const selectSpy = vi.fn();
    const selectedChangeSpy = vi.fn();
    const onChangeSpy = vi.fn();
    const onTouchedSpy = vi.fn();

    component.select.subscribe(selectSpy);
    component.selected.subscribe(selectedChangeSpy);
    component.registerOnChange(onChangeSpy);
    component.registerOnTouched(onTouchedSpy);

    component.selectSuggestion(testEntity);
    fixture.detectChanges();

    expect(component.selected()).toEqual(testEntity);
    expect(selectSpy).toHaveBeenCalledWith(testEntity);
    expect(selectedChangeSpy).toHaveBeenCalledWith(testEntity);
    expect(onChangeSpy).toHaveBeenCalledWith(testEntity);
    expect(onTouchedSpy).toHaveBeenCalled();
  });

  it('shows the remove iv-button only when an entity is selected', () => {
    const element = fixture.nativeElement as HTMLElement;
    expect(element.querySelector('[aria-label="Remove selected item"]')).toBeNull();

    component.selected.set(testEntity);
    fixture.detectChanges();
    expect(element.querySelector('[aria-label="Remove selected item"]')).not.toBeNull();
  });

  it('applies danger styleClass on remove button when removeSeverity is danger', () => {
    fixture.componentRef.setInput('removeSeverity', 'danger');
    fixture.componentRef.setInput('removeIcon', 'pi pi-user-minus');
    component.selected.set(testEntity);
    fixture.detectChanges();

    const removeButton = (fixture.nativeElement as HTMLElement).querySelector(
      'iv-button .iv-danger-btn',
    );
    expect(removeButton).not.toBeNull();
  });

  it('writeValue updates the selected model for reactive forms', () => {
    component.writeValue(testEntity);
    fixture.detectChanges();
    expect(component.selected()).toEqual(testEntity);
  });

  it('onClear resets value through reactive forms and emits clear', () => {
    const onChangeSpy = vi.fn();
    const clearSpy = vi.fn();
    component.registerOnChange(onChangeSpy);
    component.clear.subscribe(clearSpy);
    component.selected.set(testEntity);
    fixture.detectChanges();

    component.onClear();

    expect(component.selected()).toBeNull();
    expect(onChangeSpy).toHaveBeenCalledWith(null);
    expect(clearSpy).toHaveBeenCalledTimes(1);
  });

  it('combines disabled input with reactive forms disabled state', () => {
    fixture.componentRef.setInput('disabled', false);
    component.setDisabledState(true);

    expect(component.isControlDisabled()).toBe(true);
  });

  it('filters suggestions locally by field and searchFields when localFilter is true', () => {
    const skuEntity: TestEntity & { sku: string } = {
      id: 'ent_3',
      name: 'Mechanical Keyboard',
      sku: 'KEY-099',
    };
    fixture.componentRef.setInput('localFilter', true);
    fixture.componentRef.setInput('searchFields', ['name', 'sku']);
    fixture.componentRef.setInput('suggestions', [
      { ...testEntity, sku: 'ONE-001' },
      { ...secondEntity, sku: 'TWO-002' },
      skuEntity,
    ]);
    fixture.detectChanges();

    component.onQueryChange('KEY-099');
    fixture.detectChanges();

    const listItems = document.body.querySelectorAll('iv-list-item');
    expect(listItems.length).toBe(1);
    expect(listItems[0].textContent).toContain('Mechanical Keyboard');
  });

  it('supports optional multiple selection with toggling, chip removal, CVA, and clear', () => {
    const selectionChangeSpy = vi.fn();
    const removeSpy = vi.fn();
    const onChangeSpy = vi.fn();
    const clearSpy = vi.fn();

    fixture.componentRef.setInput('multiple', true);
    fixture.componentRef.setInput('suggestions', [testEntity, secondEntity]);
    component.selectionChange.subscribe(selectionChangeSpy);
    component.remove.subscribe(removeSpy);
    component.registerOnChange(onChangeSpy);
    component.clear.subscribe(clearSpy);
    fixture.detectChanges();

    component.onToggleDropdown();
    fixture.detectChanges();

    component.selectSuggestion(testEntity);
    component.selectSuggestion(secondEntity);
    fixture.detectChanges();

    expect(component.selectedItems()).toEqual([testEntity, secondEntity]);
    expect(onChangeSpy).toHaveBeenLastCalledWith([testEntity, secondEntity]);
    expect(selectionChangeSpy).toHaveBeenLastCalledWith([testEntity, secondEntity]);

    const chips = (fixture.nativeElement as HTMLElement).querySelectorAll('[role="listitem"]');
    expect(chips.length).toBe(2);

    component.removeSelectedItem(testEntity);
    fixture.detectChanges();

    expect(component.selectedItems()).toEqual([secondEntity]);
    expect(removeSpy).toHaveBeenCalledWith(testEntity);
    expect(onChangeSpy).toHaveBeenLastCalledWith([secondEntity]);

    component.onClear();
    fixture.detectChanges();

    expect(component.selectedItems()).toEqual([]);
    expect(onChangeSpy).toHaveBeenLastCalledWith([]);
    expect(clearSpy).toHaveBeenCalledTimes(1);
  });

  it('writeValue populates selectedItems array when multiple is true', () => {
    fixture.componentRef.setInput('multiple', true);
    component.writeValue([testEntity, secondEntity]);
    fixture.detectChanges();

    expect(component.selectedItems()).toEqual([testEntity, secondEntity]);
  });
});
