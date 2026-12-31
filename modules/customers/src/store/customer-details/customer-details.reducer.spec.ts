import { describe, expect, it } from 'vitest';

import type { Customer } from '@invoria/customers/models/customer.entity';
import { LOAD_STATUS } from '@invoria/utils';
import { CUSTOMER_MUTATIONS_ACTIONS } from '../customer-mutations/customer-mutations.actions';
import { CUSTOMER_DETAILS_ACTIONS } from './customer-details.actions';
import {
  CUSTOMER_DETAILS_FEATURE_KEY,
  CUSTOMER_DETAILS_INITIAL_STATE,
  CustomerDetailsTab,
  customerDetailsReducer,
  type CustomerDetailsState,
} from './customer-details.reducer';
import { customerDetailsSelectors } from './customer-details.selectors';

describe('customerDetailsReducer', () => {
  const sampleCustomer: Customer = {
    id: 'cust_1',
    name: 'Acme Retail',
    createdAt: '2026-01-01T00:00:00.000Z',
    createdBy: 'system',
    lastModifiedAt: '2026-06-01T12:00:00.000Z',
    lastModifiedBy: 'admin',
  };

  it('should start loading and clear previous customer on loadCustomer', () => {
    const stateWithCustomer: CustomerDetailsState = {
      ...CUSTOMER_DETAILS_INITIAL_STATE,
      customerId: 'cust_old',
      customer: sampleCustomer,
    };

    const nextState = customerDetailsReducer(
      stateWithCustomer,
      CUSTOMER_DETAILS_ACTIONS.loadCustomer({ customerId: 'cust_2' }),
    );

    expect(nextState.customerId).toBe('cust_2');
    expect(nextState.customer).toBeNull();
    expect(nextState.request.status).toBe(LOAD_STATUS.Loading);
  });

  it('should store customer and mark loaded on loadCustomerSuccess', () => {
    const nextState = customerDetailsReducer(
      CUSTOMER_DETAILS_INITIAL_STATE,
      CUSTOMER_DETAILS_ACTIONS.loadCustomerSuccess({ customer: sampleCustomer }),
    );

    expect(nextState.customer).toEqual(sampleCustomer);
    expect(nextState.request.status).toBe('loaded');
    expect(nextState.request.error).toBeNull();
  });

  it('should clear customer and store error on loadCustomerFailure', () => {
    const nextState = customerDetailsReducer(
      { ...CUSTOMER_DETAILS_INITIAL_STATE, customer: sampleCustomer },
      CUSTOMER_DETAILS_ACTIONS.loadCustomerFailure({ error: 'Network error' }),
    );

    expect(nextState.customer).toBeNull();
    expect(nextState.request.status).toBe(LOAD_STATUS.Error);
    expect(nextState.request.error).toBeTruthy();
  });

  it('should return the same state reference when setting the already active tab', () => {
    const nextState = customerDetailsReducer(
      CUSTOMER_DETAILS_INITIAL_STATE,
      CUSTOMER_DETAILS_ACTIONS.setActiveTab({ activeTab: CustomerDetailsTab.Profile }),
    );

    expect(nextState).toBe(CUSTOMER_DETAILS_INITIAL_STATE);
  });

  it('should update activeTab when switching tabs', () => {
    const nextState = customerDetailsReducer(
      CUSTOMER_DETAILS_INITIAL_STATE,
      CUSTOMER_DETAILS_ACTIONS.setActiveTab({ activeTab: CustomerDetailsTab.Orders }),
    );

    expect(nextState.activeTab).toBe(CustomerDetailsTab.Orders);
  });

  it('should silently sync updateCustomerSuccess when holding the same customer id', () => {
    const loadedState: CustomerDetailsState = {
      ...CUSTOMER_DETAILS_INITIAL_STATE,
      customerId: sampleCustomer.id,
      customer: sampleCustomer,
    };
    const updatedCustomer: Customer = {
      ...sampleCustomer,
      name: 'Acme Retail Updated',
    };

    const nextState = customerDetailsReducer(
      loadedState,
      CUSTOMER_MUTATIONS_ACTIONS.updateCustomerSuccess({ customer: updatedCustomer }),
    );

    expect(nextState.customer).toEqual(updatedCustomer);
  });

  it('should return the same state reference on updateCustomerSuccess for a different customer id', () => {
    const loadedState: CustomerDetailsState = {
      ...CUSTOMER_DETAILS_INITIAL_STATE,
      customerId: sampleCustomer.id,
      customer: sampleCustomer,
    };
    const otherCustomer: Customer = {
      ...sampleCustomer,
      id: 'cust_other',
      name: 'Other Co',
    };

    const nextState = customerDetailsReducer(
      loadedState,
      CUSTOMER_MUTATIONS_ACTIONS.updateCustomerSuccess({ customer: otherCustomer }),
    );

    expect(nextState).toBe(loadedState);
  });

  it('should expose categorized identity and activity selectors', () => {
    const rootState = {
      [CUSTOMER_DETAILS_FEATURE_KEY]: {
        ...CUSTOMER_DETAILS_INITIAL_STATE,
        customerId: sampleCustomer.id,
        customer: sampleCustomer,
      },
    };

    expect(customerDetailsSelectors.selectCustomerIdentity(rootState)).toEqual({
      id: 'cust_1',
      name: 'Acme Retail',
    });

    expect(customerDetailsSelectors.selectCustomerActivity(rootState)).toEqual({
      createdAt: '2026-01-01T00:00:00.000Z',
      createdBy: 'system',
      lastModifiedAt: '2026-06-01T12:00:00.000Z',
      lastModifiedBy: 'admin',
    });

    expect(customerDetailsSelectors.selectCategorizedDetails(rootState)).toEqual({
      identity: {
        id: 'cust_1',
        name: 'Acme Retail',
      },
      activity: {
        createdAt: '2026-01-01T00:00:00.000Z',
        createdBy: 'system',
        lastModifiedAt: '2026-06-01T12:00:00.000Z',
        lastModifiedBy: 'admin',
      },
    });
  });

  it('should return null from categorized selectors when customer is null', () => {
    const rootState = {
      [CUSTOMER_DETAILS_FEATURE_KEY]: CUSTOMER_DETAILS_INITIAL_STATE,
    };

    expect(customerDetailsSelectors.selectCustomerIdentity(rootState)).toBeNull();
    expect(customerDetailsSelectors.selectCustomerActivity(rootState)).toBeNull();
    expect(customerDetailsSelectors.selectCategorizedDetails(rootState)).toBeNull();
  });
});
