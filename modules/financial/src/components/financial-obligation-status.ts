import type { IvTagTone } from '@invoria/ui';
import {
  type FinancialObligationStatus,
  financialObligationStatusSeverity,
} from '@invoria/utils';

export function financialObligationStatusTone(status: FinancialObligationStatus): IvTagTone {
  const severity = financialObligationStatusSeverity(status);
  switch (severity) {
    case 'success':
      return 'success';
    case 'warn':
      return 'warning';
    case 'danger':
      return 'danger';
    case 'info':
      return 'info';
    default:
      return 'neutral';
  }
}
