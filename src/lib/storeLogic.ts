export type BrandId =
  | 'nike'
  | 'adidas'
  | 'puma'
  | 'new-balance'
  | 'converse'
  | 'vans';

export type CategoryId =
  | 'running'
  | 'lifestyle'
  | 'basketball'
  | 'training'
  | 'sneakers'
  | 'slides'
  | 'boots';

export type NavSection =
  | 'home'
  | 'shop'
  | 'men'
  | 'women'
  | 'kids'
  | 'brands'
  | 'sale';

export type Audience = 'Men' | 'Women' | 'Kids' | 'Unisex';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating';

export interface Product {
  id: string;
  name: string;
  brand: BrandId;
  brandLabel: string;
  category: CategoryId;
  audience: Audience;
  audienceLabel: string;
  price: number;
  originalPrice?: number;
  rating: number;
  reviewCountLabel: string;
  image: string;
  imageFit?: 'contain' | 'cover';
  isBestSeller?: boolean;
  isNewArrival?: boolean;
  isSale?: boolean;
  sizes: number[];
  colorway: string;
  description: string;
  features: string[];
  sku: string;
}

export interface CartItem {
  productId: string;
  size: number;
  quantity: number;
}

export interface CatalogFilters {
  navSection: NavSection;
  brand: BrandId | null;
  category: CategoryId | null;
  searchQuery: string;
  sortBy: SortOption;
  showAll: boolean;
}

export interface CartTotals {
  itemCount: number;
  subtotal: number;
  discount: number;
  shipping: number;
  freeShippingRemaining: number;
  qualifiesForFreeShipping: boolean;
  total: number;
}

export interface CheckoutForm {
  fullName: string;
  email: string;
  address: string;
  city: string;
  postalCode: string;
}

export const FREE_SHIPPING_THRESHOLD = 100;
export const STANDARD_SHIPPING_FEE = 9.95;

export function formatPrice(amount: number): string {
  return `$${amount.toFixed(2)}`;
}

export function getDiscountPercent(price: number, originalPrice?: number): number {
  if (!originalPrice || originalPrice <= price) return 0;
  return Math.round(((originalPrice - price) / originalPrice) * 100);
}

export function filterProducts(
  products: Product[],
  filters: CatalogFilters
): Product[] {
  const query = filters.searchQuery.trim().toLowerCase();
  const hasExplicitFilter =
    Boolean(filters.brand) ||
    Boolean(filters.category) ||
    Boolean(query) ||
    filters.navSection !== 'home' ||
    filters.showAll;

  let result = products.filter((product) => {
    if (filters.navSection === 'men') {
      if (product.audience !== 'Men' && product.audience !== 'Unisex') return false;
    } else if (filters.navSection === 'women') {
      if (product.audience !== 'Women' && product.audience !== 'Unisex') return false;
    } else if (filters.navSection === 'kids') {
      if (product.audience !== 'Kids') return false;
    } else if (filters.navSection === 'sale') {
      if (!product.isSale) return false;
    }

    if (filters.brand && product.brand !== filters.brand) {
      return false;
    }

    if (filters.category && product.category !== filters.category) {
      return false;
    }

    if (query) {
      const searchable = [
        product.name,
        product.brandLabel,
        product.category,
        product.audienceLabel,
        product.colorway,
        product.sku,
      ]
        .join(' ')
        .toLowerCase();
      if (!searchable.includes(query)) {
        return false;
      }
    }

    if (!hasExplicitFilter && !product.isBestSeller) {
      return false;
    }

    return true;
  });

  if (filters.sortBy === 'price-asc') {
    result = [...result].sort((a, b) => a.price - b.price);
  } else if (filters.sortBy === 'price-desc') {
    result = [...result].sort((a, b) => b.price - a.price);
  } else if (filters.sortBy === 'rating') {
    result = [...result].sort((a, b) => b.rating - a.rating);
  }

  return result;
}

export function addItemToCart(
  items: CartItem[],
  productId: string,
  size: number,
  quantity = 1
): CartItem[] {
  const safeQty = Math.max(1, Math.floor(quantity));
  const existingIndex = items.findIndex(
    (item) => item.productId === productId && item.size === size
  );
  if (existingIndex === -1) {
    return [...items, { productId, size, quantity: safeQty }];
  }
  return items.map((item, idx) =>
    idx === existingIndex
      ? { ...item, quantity: item.quantity + safeQty }
      : item
  );
}

export function updateCartItemQuantity(
  items: CartItem[],
  productId: string,
  size: number,
  delta: number
): CartItem[] {
  return items
    .map((item) => {
      if (item.productId !== productId || item.size !== size) return item;
      return { ...item, quantity: item.quantity + delta };
    })
    .filter((item) => item.quantity > 0);
}

export function removeCartItem(
  items: CartItem[],
  productId: string,
  size: number
): CartItem[] {
  return items.filter(
    (item) => !(item.productId === productId && item.size === size)
  );
}

export function calculateCartTotals(
  items: CartItem[],
  products: Product[],
  promoCode = ''
): CartTotals {
  const productMap = new Map(products.map((p) => [p.id, p]));
  let itemCount = 0;
  let subtotal = 0;

  for (const item of items) {
    const product = productMap.get(item.productId);
    if (!product) continue;
    itemCount += item.quantity;
    subtotal += product.price * item.quantity;
  }

  subtotal = Math.round(subtotal * 100) / 100;

  const normalizedPromo = promoCode.trim().toUpperCase();
  let discountRate = 0;
  if (normalizedPromo === 'SUMMER40') {
    discountRate = 0.4;
  } else if (normalizedPromo === 'SOLEX15') {
    discountRate = 0.15;
  }

  const discount = Math.round(subtotal * discountRate * 100) / 100;
  const discountedSubtotal = Math.max(0, Math.round((subtotal - discount) * 100) / 100);
  const qualifiesForFreeShipping =
    discountedSubtotal >= FREE_SHIPPING_THRESHOLD || discountedSubtotal === 0;
  const freeShippingRemaining =
    discountedSubtotal === 0
      ? FREE_SHIPPING_THRESHOLD
      : Math.max(0, Math.round((FREE_SHIPPING_THRESHOLD - discountedSubtotal) * 100) / 100);
  const shipping =
    discountedSubtotal === 0 || qualifiesForFreeShipping
      ? 0
      : STANDARD_SHIPPING_FEE;
  const total = Math.round((discountedSubtotal + shipping) * 100) / 100;

  return {
    itemCount,
    subtotal,
    discount,
    shipping,
    freeShippingRemaining,
    qualifiesForFreeShipping,
    total,
  };
}

export function validateNewsletterEmail(email: string): {
  valid: boolean;
  error?: string;
} {
  const trimmed = email.trim();
  if (!trimmed) {
    return { valid: false, error: 'Please enter your email address.' };
  }
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  if (!emailPattern.test(trimmed)) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  return { valid: true };
}

export function validateCheckoutForm(form: CheckoutForm): {
  valid: boolean;
  errors: Partial<Record<keyof CheckoutForm, string>>;
} {
  const errors: Partial<Record<keyof CheckoutForm, string>> = {};

  if (form.fullName.trim().length < 2) {
    errors.fullName = 'Full name is required.';
  }
  const emailCheck = validateNewsletterEmail(form.email);
  if (!emailCheck.valid) {
    errors.email = emailCheck.error;
  }
  if (form.address.trim().length < 5) {
    errors.address = 'Street address is required.';
  }
  if (form.city.trim().length < 2) {
    errors.city = 'City is required.';
  }
  if (form.postalCode.trim().length < 3) {
    errors.postalCode = 'Postal code is required.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}
