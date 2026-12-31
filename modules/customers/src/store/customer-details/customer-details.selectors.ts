import { createSelector } from '@ngrx/store';

import { LOAD_STATUS } from '@invoria/utils';
import { customerDetailsFeature } from './customer-details.reducer';

export interface CustomerIdentitySummary {
  id: string;
  name: string;
}

export interface CustomerActivitySummary {
  createdAt: string;
  createdBy: string | null;
  lastModifiedAt: string | null;
  lastModifiedBy: string | null;
}

export interface CustomerCategorizedDetails {
  identity: CustomerIdentitySummary;
  activity: CustomerActivitySummary;
}

const selectCustomerIdentity = createSelector(
  customerDetailsFeature.selectCustomer,
  (customer): CustomerIdentitySummary | null =>
    customer
      ? {
          id: customer.id,
          name: customer.name,
        }
      : null,
);

const selectCustomerActivity = createSelector(
  customerDetailsFeature.selectCustomer,
  (customer): CustomerActivitySummary | null =>
    customer
      ? {
          createdAt: customer.createdAt,
          createdBy: customer.createdBy ?? null,
          lastModifiedAt: customer.lastModifiedAt ?? null,
          lastModifiedBy: customer.lastModifiedBy ?? null,
        }
      : null,
);

const selectCategorizedDetails = createSelector(
  selectCustomerIdentity,
  selectCustomerActivity,
  (identity, activity): CustomerCategorizedDetails | null =>
    identity && activity ? { identity, activity } : null,
);

export const customerDetailsSelectors = {
  selectCustomerId: customerDetailsFeature.selectCustomerId,
  selectCustomer: customerDetailsFeature.selectCustomer,
  selectActiveTab: customerDetailsFeature.selectActiveTab,
  selectRequest: customerDetailsFeature.selectRequest,

  selectCustomerIdentity,
  selectCustomerActivity,
  selectCategorizedDetails,

  selectIsLoading: createSelector(
    customerDetailsFeature.selectRequest,
    (request) => request.status === LOAD_STATUS.Loading,
  ),

  selectError: createSelector(customerDetailsFeature.selectRequest, (request) => request.error),

  selectFailureNonce: createSelector(
    customerDetailsFeature.selectRequest,
    (request) => request.failureNonce,
  ),
} as const;
