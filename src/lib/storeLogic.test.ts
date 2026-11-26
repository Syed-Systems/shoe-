import test from 'node:test';
import assert from 'node:assert/strict';
import {
  addItemToCart,
  calculateCartTotals,
  filterProducts,
  formatPrice,
  getDiscountPercent,
  removeCartItem,
  updateCartItemQuantity,
  validateCheckoutForm,
  validateNewsletterEmail,
  type Product,
} from './storeLogic';

const sampleProducts: Product[] = [
  {
    id: 'af1',
    name: "Nike Air Force 1 '07",
    brand: 'nike',
    brandLabel: 'Nike',
    category: 'sneakers',
    audience: 'Men',
    audienceLabel: "Men's Shoes",
    price: 115,
    rating: 4.8,
    reviewCountLabel: '2.4k',
    image: '/test.jpg',
    isBestSeller: true,
    sizes: [8, 9, 10],
    colorway: 'Black / White',
    description: 'Classic court icon.',
    features: ['Leather upper'],
    sku: 'NK-AF1',
  },
  {
    id: 'superstar',
    name: 'Adidas Superstar',
    brand: 'adidas',
    brandLabel: 'Adidas',
    category: 'lifestyle',
    audience: 'Unisex',
    audienceLabel: 'Unisex Shoes',
    price: 90,
    originalPrice: 120,
    rating: 4.7,
    reviewCountLabel: '1.8k',
    image: '/test2.jpg',
    isBestSeller: true,
    isSale: true,
    sizes: [7, 8, 9],
    colorway: 'Cloud White / Core Black',
    description: 'Shell-toe icon.',
    features: ['Rubber shell toe'],
    sku: 'AD-SS',
  },
  {
    id: 'kids-runner',
    name: 'Nike Junior Pegasus',
    brand: 'nike',
    brandLabel: 'Nike',
    category: 'running',
    audience: 'Kids',
    audienceLabel: "Kids' Shoes",
    price: 68,
    originalPrice: 95,
    rating: 4.9,
    reviewCountLabel: '420',
    image: '/test3.jpg',
    isBestSeller: false,
    isSale: true,
    sizes: [4, 5, 6],
    colorway: 'Smoke Grey / Volt',
    description: 'Lightweight youth runner.',
    features: ['Mesh upper'],
    sku: 'NK-JR',
  },
];

test('filterProducts returns best sellers on default home state', () => {
  const result = filterProducts(sampleProducts, {
    navSection: 'home',
    brand: null,
    category: null,
    searchQuery: '',
    sortBy: 'featured',
    showAll: false,
  });
  assert.deepEqual(
    result.map((p) => p.id),
    ['af1', 'superstar']
  );
});

test('filterProducts filters by brand, category, audience, sale, and search', () => {
  const saleOnly = filterProducts(sampleProducts, {
    navSection: 'sale',
    brand: null,
    category: null,
    searchQuery: '',
    sortBy: 'price-asc',
    showAll: false,
  });
  assert.deepEqual(
    saleOnly.map((p) => p.id),
    ['kids-runner', 'superstar']
  );

  const kidsOnly = filterProducts(sampleProducts, {
    navSection: 'kids',
    brand: null,
    category: null,
    searchQuery: '',
    sortBy: 'featured',
    showAll: false,
  });
  assert.deepEqual(
    kidsOnly.map((p) => p.id),
    ['kids-runner']
  );

  const searchResult = filterProducts(sampleProducts, {
    navSection: 'home',
    brand: null,
    category: null,
    searchQuery: 'pegasus',
    sortBy: 'featured',
    showAll: false,
  });
  assert.deepEqual(
    searchResult.map((p) => p.id),
    ['kids-runner']
  );
});

test('cart item operations merge, increment, decrement, and remove cleanly', () => {
  let cart = addItemToCart([], 'af1', 10);
  cart = addItemToCart(cart, 'af1', 10, 2);
  cart = addItemToCart(cart, 'af1', 9, 1);
  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 3);

  cart = updateCartItemQuantity(cart, 'af1', 9, -1);
  assert.equal(cart.length, 1);

  cart = removeCartItem(cart, 'af1', 10);
  assert.equal(cart.length, 0);
});

test('calculateCartTotals enforces $100 free shipping threshold and promo codes', () => {
  const belowThreshold = calculateCartTotals(
    [{ productId: 'superstar', size: 8, quantity: 1 }],
    sampleProducts
  );
  assert.equal(belowThreshold.subtotal, 90);
  assert.equal(belowThreshold.qualifiesForFreeShipping, false);
  assert.equal(belowThreshold.freeShippingRemaining, 10);
  assert.equal(belowThreshold.shipping, 9.95);
  assert.equal(belowThreshold.total, 99.95);

  const aboveThreshold = calculateCartTotals(
    [{ productId: 'af1', size: 10, quantity: 1 }],
    sampleProducts
  );
  assert.equal(aboveThreshold.qualifiesForFreeShipping, true);
  assert.equal(aboveThreshold.shipping, 0);
  assert.equal(aboveThreshold.total, 115);

  const withPromo = calculateCartTotals(
    [{ productId: 'af1', size: 10, quantity: 2 }],
    sampleProducts,
    'SUMMER40'
  );
  assert.equal(withPromo.subtotal, 230);
  assert.equal(withPromo.discount, 92);
  assert.equal(withPromo.shipping, 0);
  assert.equal(withPromo.total, 138);
});

test('formatting and discount percentage utilities work accurately', () => {
  assert.equal(formatPrice(115), '$115.00');
  assert.equal(getDiscountPercent(90, 120), 25);
  assert.equal(getDiscountPercent(115), 0);
});

test('newsletter and checkout validators reject invalid input and accept valid input', () => {
  assert.equal(validateNewsletterEmail('').valid, false);
  assert.equal(validateNewsletterEmail('not-an-email').valid, false);
  assert.equal(validateNewsletterEmail('alex@solex.com').valid, true);

  const invalidCheckout = validateCheckoutForm({
    fullName: '',
    email: 'bad',
    address: '12',
    city: '',
    postalCode: '',
  });
  assert.equal(invalidCheckout.valid, false);
  assert.ok(invalidCheckout.errors.fullName);
  assert.ok(invalidCheckout.errors.email);
  assert.ok(invalidCheckout.errors.address);

  const validCheckout = validateCheckoutForm({
    fullName: 'Jordan Mercer',
    email: 'jordan@solex.com',
    address: '742 Mercer Street',
    city: 'New York',
    postalCode: '10012',
  });
  assert.equal(validCheckout.valid, true);
  assert.deepEqual(validCheckout.errors, {});
});
