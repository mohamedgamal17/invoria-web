import { ChangeDetectionStrategy, Component, computed, inject, signal } from '@angular/core';
import { FormBuilder, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { finalize, take } from 'rxjs';
import { ArrowLeft, LucideAngularModule } from 'lucide-angular';

import { Store } from '@ngrx/store';
import {
  IV_BUTTON_COMPONENTS,
  IV_CARD_COMPONENTS,
  IV_LABEL_COMPONENTS,
  IV_PAGE_HEADER_COMPONENTS,
  IvInputErrorComponent,
  IvSkeletonComponent,
  IvTextInputComponent,
  IvToastService,
} from '@invoria/ui';
import { presentApiError } from '@invoria/core';
import { LOAD_STATUS } from '@invoria/utils';
import { CUSTOMER_MUTATIONS_ACTIONS } from '@invoria/customers/store/customer-mutations/customer-mutations.actions';
import { customerMutationsFeature } from '@invoria/customers/store/customer-mutations/customer-mutations.reducer';
import { CustomersApiService } from '@invoria/customers/services/customers-api.service';
import type { CustomerRequest } from '@invoria/customers/models/customer-request';

@Component({
  selector: 'app-customer-form-page',
  standalone: true,
  imports: [
    ReactiveFormsModule,
    LucideAngularModule,
    IV_BUTTON_COMPONENTS,
    IV_CARD_COMPONENTS,
    IV_LABEL_COMPONENTS,
    IV_PAGE_HEADER_COMPONENTS,
    IvInputErrorComponent,
    IvSkeletonComponent,
    IvTextInputComponent,
  ],
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './customer-form-page.component.html',
})
export class CustomerFormPageComponent {
  protected readonly backIcon = ArrowLeft;
  private readonly store = inject(Store);
  private readonly customersApi = inject(CustomersApiService);
  private readonly toastService = inject(IvToastService);
  private readonly router = inject(Router);
  private readonly route = inject(ActivatedRoute);
  private readonly formBuilder = inject(FormBuilder);

  readonly mode = computed<'create' | 'edit'>(() =>
    this.route.snapshot.data['mode'] === 'edit' ? 'edit' : 'create',
  );

  readonly customerId = computed(() => this.route.snapshot.paramMap.get('id'));

  readonly loading = signal(false);
  private readonly createRequest = this.store.selectSignal(
    customerMutationsFeature.selectCreateRequest,
  );
  private readonly updateRequest = this.store.selectSignal(
    customerMutationsFeature.selectUpdateRequest,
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
  });

  constructor() {
    if (this.mode() === 'edit' && this.customerId()) {
      this.loadCustomer(this.customerId() as string);
    }
  }

  goBack(): void {
    if (this.mode() === 'create') {
      void this.router.navigate(['/customers']);
      return;
    }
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
    const body: CustomerRequest = { name: raw.name.trim() };

    if (this.mode() === 'create') {
      this.store.dispatch(CUSTOMER_MUTATIONS_ACTIONS.createCustomer({ request: body }));
      return;
    }

    const id = this.customerId();
    if (!id) {
      return;
    }

    this.store.dispatch(
      CUSTOMER_MUTATIONS_ACTIONS.updateCustomer({
        id,
        request: body,
      }),
    );
  }

  private loadCustomer(id: string): void {
    this.loading.set(true);
    this.customersApi
      .getCustomer(id)
      .pipe(
        take(1),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (!response.isSuccess || !response.result) {
            const toast = presentApiError(response.error).toast;
            if (toast.severity === 'warn') {
              this.toastService.warning(toast.detail, toast.summary);
            } else {
              this.toastService.error(toast.detail, toast.summary);
            }
            void this.router.navigate(['/customers']);
            return;
          }
          const customerResult = response.result;
          this.form.reset({ name: customerResult.name });
        },
        error: (error: unknown) => {
          const toast = presentApiError(error).toast;
          if (toast.severity === 'warn') {
            this.toastService.warning(toast.detail, toast.summary);
          } else {
            this.toastService.error(toast.detail, toast.summary);
          }
          void this.router.navigate(['/customers']);
        },
      });
  }
}
