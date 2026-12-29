import { CommonModule } from '@angular/common';
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  computed,
  effect,
  inject,
  signal,
} from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize, take } from 'rxjs';
import { Store } from '@ngrx/store';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_INPUT_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IvInputErrorComponent,
  IvSkeletonComponent,
  IvToastService,
} from '@invoria/ui';

import { presentApiError } from '@invoria/core';
import { DEFAULT_CURRENCY_CODE } from '@invoria/utils';
import { LOAD_STATUS } from '@invoria/utils';
import { PRODUCT_MUTATIONS_ACTIONS } from '@invoria/catalog/store/products-mutations/products-mutations.actions';
import { productsMutationsFeature } from '@invoria/catalog/store/products-mutations/products-mutations.reducer';
import { NavbarBreadcrumbService } from '../../../layout/navbar-breadcrumb.service';
import { ProductsApiService } from '@invoria/catalog/services/products-api.service';
import type { CreateProductRequest } from '@invoria/catalog/models/create-product.request';
import type { UpdateProductRequest } from '@invoria/catalog/models/update-product.request';

@Component({
  selector: 'app-product-form-page',
  standalone: true,
  imports: [
    CommonModule,
    ReactiveFormsModule,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_INPUT_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_PAGE_HEADER_COMPONENTS,
    IvInputErrorComponent,
    IvSkeletonComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './product-form-page.component.html',
})
export class ProductFormPageComponent {
  private readonly store = inject(Store);
  private readonly productsApi = inject(ProductsApiService);
  private readonly toastService = inject(IvToastService);
  protected readonly backIcon = ArrowLeft;
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly formBuilder = inject(FormBuilder);
  private readonly breadcrumbService = inject(NavbarBreadcrumbService);
  private readonly destroyRef = inject(DestroyRef);

  readonly currencyCode = DEFAULT_CURRENCY_CODE;

  readonly mode = computed<'create' | 'edit'>(() =>
    this.route.snapshot.data['mode'] === 'edit' ? 'edit' : 'create',
  );

  readonly productId = computed(() => this.route.snapshot.paramMap.get('id'));

  readonly loading = signal(false);
  private readonly createRequest = this.store.selectSignal(
    productsMutationsFeature.selectCreateRequest,
  );
  private readonly updateRequest = this.store.selectSignal(
    productsMutationsFeature.selectUpdateRequest,
  );

  /** Saving state is owned by the store: create/update put their request in flight. */
  readonly saving = computed(
    () =>
      this.createRequest().status === LOAD_STATUS.Loading ||
      this.updateRequest().status === LOAD_STATUS.Loading,
  );

  readonly form = this.formBuilder.group({
    name: this.formBuilder.nonNullable.control('', [
      Validators.required,
      Validators.maxLength(120),
    ]),
    price: this.formBuilder.nonNullable.control(0, [Validators.required, Validators.min(0.01)]),
  });

  private readonly loadedName = signal('');

  constructor() {
    this.destroyRef.onDestroy(() => this.breadcrumbService.clearOverride());

    effect(() => {
      const mode = this.mode();
      if (mode === 'create') {
        this.breadcrumbService.setOverride([
          { label: 'Inventory' },
          { label: 'Products', routerLink: ['/products'] },
          { label: 'Create' },
        ]);
        return;
      }
      const name = this.loadedName();
      this.breadcrumbService.setOverride([
        { label: 'Inventory' },
        { label: 'Products', routerLink: ['/products'] },
        { label: name || 'Product', routerLink: ['/products', this.productId() ?? ''] },
        { label: 'Edit' },
      ]);
    });

    effect(() => {
      if (this.saving()) {
        this.form.disable({ emitEvent: false });
      } else {
        this.form.enable({ emitEvent: false });
      }
    });

    if (this.mode() === 'edit' && this.productId()) {
      this.loadProduct(this.productId() as string);
    }
  }

  goBack(): void {
    void this.router.navigate(['../'], { relativeTo: this.route });
  }

  submit(): void {
    if (this.form.invalid) {
      this.form.markAllAsTouched();
      return;
    }
    if (this.saving()) {
      return;
    }

    const raw = this.form.getRawValue();
    const body: CreateProductRequest = {
      name: raw.name.trim(),
      price: raw.price,
    };

    if (this.mode() === 'create') {
      this.store.dispatch(PRODUCT_MUTATIONS_ACTIONS.createProduct({ request: body }));
      return;
    }

    const id = this.productId();
    if (!id) {
      return;
    }

    this.store.dispatch(
      PRODUCT_MUTATIONS_ACTIONS.updateProduct({
        id,
        request: body satisfies UpdateProductRequest,
      }),
    );
  }

  private loadProduct(id: string): void {
    this.loading.set(true);
    this.productsApi
      .getProduct(id)
      .pipe(
        take(1),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (!response.isSuccess || !response.result) {
            this.presentToast(presentApiError(response.error).toast);
            void this.router.navigate(['/products']);
            return;
          }
          const productResult = response.result;
          this.loadedName.set(productResult.name);
          this.form.reset({
            name: productResult.name,
            price: productResult.price,
          });
        },
        error: (error: unknown) => {
          this.presentToast(presentApiError(error).toast);
          void this.router.navigate(['/products']);
        },
      });
  }

  private presentToast(toast: {
    severity: 'error' | 'warn';
    summary: string;
    detail: string;
  }): void {
    if (toast.severity === 'warn') {
      this.toastService.warning(toast.detail, toast.summary);
    } else {
      this.toastService.error(toast.detail, toast.summary);
    }
  }
}
