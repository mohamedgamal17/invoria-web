import {
  AlertCircle,
  AlertTriangle,
  ArrowLeft,
  ArrowRight,
  BadgeCheck,
  Ban,
  Check,
  CheckCircle2,
  Clock,
  Cog,
  Copy,
  Download,
  FileText,
  Filter,
  History,
  Hourglass,
  Inbox,
  Info,
  ListChecks,
  LoaderCircle,
  Package,
  Plus,
  RefreshCw,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  SquarePen,
  Trash2,
  Truck,
  Undo2,
  UserMinus,
  Users,
  Wallet,
  X,
} from 'lucide-angular';
import type { IvIcon } from '../../common';

export type CompositeIconInput = IvIcon | string | null | undefined;

export interface ResolvedCompositeIcon {
  icon: IvIcon | null;
  spin: boolean;
}

const LEGACY_PRIME_ICON_MAP: Record<string, IvIcon> = {
  'pi-alert-circle': AlertCircle,
  'pi-arrow-left': ArrowLeft,
  'pi-arrow-right': ArrowRight,
  'pi-ban': Ban,
  'pi-box': Package,
  'pi-check': Check,
  'pi-check-circle': CheckCircle2,
  'pi-clock': Clock,
  'pi-cog': Cog,
  'pi-copy': Copy,
  'pi-download': Download,
  'pi-exclamation-triangle': AlertTriangle,
  'pi-file': FileText,
  'pi-filter': Filter,
  'pi-history': History,
  'pi-hourglass': Hourglass,
  'pi-inbox': Inbox,
  'pi-info-circle': Info,
  'pi-list': ListChecks,
  'pi-pen-to-square': SquarePen,
  'pi-plus': Plus,
  'pi-refresh': RefreshCw,
  'pi-search': Search,
  'pi-shopping-cart': ShoppingCart,
  'pi-sliders-h': SlidersHorizontal,
  'pi-spinner': LoaderCircle,
  'pi-sync': RefreshCw,
  'pi-times': X,
  'pi-trash': Trash2,
  'pi-truck': Truck,
  'pi-undo': Undo2,
  'pi-user-minus': UserMinus,
  'pi-users': Users,
  'pi-verified': BadgeCheck,
  'pi-wallet': Wallet,
};

/**
 * Resolves either a direct Lucide `IvIcon` or a legacy PrimeIcon class string
 * (e.g. `'pi pi-inbox'`, `'pi pi-spinner pi-spin'`) into a Lucide SVG icon.
 * Keeps existing feature callers compatible while eliminating `<i class="pi ...">`.
 */
export function resolveLucideIcon(
  iconInput: CompositeIconInput,
  fallbackIcon: IvIcon | null = null,
): ResolvedCompositeIcon {
  if (!iconInput) {
    return { icon: fallbackIcon, spin: false };
  }

  if (typeof iconInput !== 'string') {
    return { icon: iconInput, spin: false };
  }

  const trimmed = iconInput.trim();
  if (!trimmed) {
    return { icon: fallbackIcon, spin: false };
  }

  const tokens = trimmed.split(/\s+/);
  const spin = tokens.includes('pi-spin');

  for (const token of tokens) {
    const mapped = LEGACY_PRIME_ICON_MAP[token];
    if (mapped) {
      return { icon: mapped, spin };
    }
  }

  return { icon: fallbackIcon, spin };
}
