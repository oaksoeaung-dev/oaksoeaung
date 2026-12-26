import { Product, ProductStatus } from '../models/product.model';

const FINISHES = ['Oak', 'Walnut', 'Matte black', 'Brushed steel', 'Ivory', 'Slate', 'Birch', 'Graphite'];

const ITEMS: { name: string; category: string }[] = [
  { name: 'desk', category: 'Furniture' },
  { name: 'office chair', category: 'Furniture' },
  { name: 'bookshelf', category: 'Furniture' },
  { name: 'desk lamp', category: 'Lighting' },
  { name: 'floor lamp', category: 'Lighting' },
  { name: 'pendant light', category: 'Lighting' },
  { name: 'filing cabinet', category: 'Storage' },
  { name: 'storage box', category: 'Storage' },
  { name: 'drawer unit', category: 'Storage' },
  { name: 'monitor stand', category: 'Accessories' },
  { name: 'cable tray', category: 'Accessories' },
  { name: 'pen holder', category: 'Accessories' },
  { name: 'wall clock', category: 'Decor' },
  { name: 'picture frame', category: 'Decor' },
  { name: 'planter', category: 'Decor' },
];

const LOW_STOCK_LIMIT = 20;

function statusFor(stock: number): ProductStatus {
  if (stock === 0) {
    return 'Out of stock';
  }
  return stock < LOW_STOCK_LIMIT ? 'Low stock' : 'In stock';
}

export function createSampleProducts(count: number): Product[] {
  return Array.from({ length: count }, (_, index) => {
    const item = ITEMS[index % ITEMS.length];
    const stock = (index * 53) % 140 < 8 ? 0 : (index * 53) % 140;
    return {
      sku: `P-${1001 + index}`,
      name: `${FINISHES[index % FINISHES.length]} ${item.name}`,
      category: item.category,
      status: statusFor(stock),
      stock,
      price: 19 + ((index * 37) % 480) + 0.99,
    };
  });
}

export function compareProducts(a: Product, b: Product, key: keyof Product): number {
  const left = a[key];
  const right = b[key];
  if (typeof left === 'number' && typeof right === 'number') {
    return left - right;
  }
  return String(left).localeCompare(String(right), undefined, { numeric: true });
}

export function matchesProduct(product: Product, query: string): boolean {
  const term = query.trim().toLowerCase();
  if (!term) {
    return true;
  }
  return [product.sku, product.name, product.category, product.status].some((value) =>
    value.toLowerCase().includes(term),
  );
}
