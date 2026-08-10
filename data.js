/* ===== Category icon paths (simple inline SVG shapes, single-color) ===== */
const CATEGORY_ICONS = {
  electronics: '<path d="M4 6h16v10H4z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M9 20h6M12 16v4" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>',
  fashion: '<path d="M8 4l4 2 4-2 3 4-3 2v10H8V10L5 8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  home: '<path d="M3 11l9-6 9 6" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/><path d="M5 10v9h14v-9" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M10 19v-5h4v5" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  grocery: '<path d="M5 8h14l-1.5 10a2 2 0 01-2 1.7H8.5a2 2 0 01-2-1.7L5 8z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/><path d="M8 8a4 4 0 018 0" fill="none" stroke="currentColor" stroke-width="1.6"/>',
  beauty: '<path d="M10 3h4v4h-4z" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M8 7h8l1 13a2 2 0 01-2 2H9a2 2 0 01-2-2z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round"/>',
  sports: '<circle cx="12" cy="12" r="8" fill="none" stroke="currentColor" stroke-width="1.6"/><path d="M12 4v16M4 12h16M6.5 6.5c2 2 9 2 11 0M6.5 17.5c2-2 9-2 11 0" fill="none" stroke="currentColor" stroke-width="1.2"/>',
};

const CATEGORIES = [
  { key: 'all', label: 'All' },
  { key: 'electronics', label: 'Electronics' },
  { key: 'fashion', label: 'Fashion' },
  { key: 'home', label: 'Home & Kitchen' },
  { key: 'grocery', label: 'Grocery' },
  { key: 'beauty', label: 'Beauty' },
  { key: 'sports', label: 'Sports' },
];

const PRODUCTS = [
  { id: 'p01', name: 'Wireless Over-Ear Headphones', category: 'electronics', price: 2499, mrp: 4999, rating: 4.3, reviews: 1284, tag: 'Bestseller' },
  { id: 'p02', name: '27" QHD Monitor, 144Hz', category: 'electronics', price: 18999, mrp: 23999, rating: 4.5, reviews: 542, tag: 'Deal' },
  { id: 'p03', name: 'Mechanical Keyboard, Hot-swap', category: 'electronics', price: 3299, mrp: 4499, rating: 4.6, reviews: 901 },
  { id: 'p04', name: 'Portable SSD 1TB', category: 'electronics', price: 6499, mrp: 8999, rating: 4.4, reviews: 2210, tag: 'Deal' },
  { id: 'p05', name: 'Cotton Casual Shirt', category: 'fashion', price: 799, mrp: 1499, rating: 4.1, reviews: 3320 },
  { id: 'p06', name: 'Running Shoes, Breathable Mesh', category: 'fashion', price: 1899, mrp: 3299, rating: 4.2, reviews: 1567, tag: 'Bestseller' },
  { id: 'p07', name: 'Denim Jacket', category: 'fashion', price: 1599, mrp: 2799, rating: 4.0, reviews: 645 },
  { id: 'p08', name: 'Leather Wallet, RFID-safe', category: 'fashion', price: 599, mrp: 999, rating: 4.3, reviews: 1890 },
  { id: 'p09', name: 'Non-stick Cookware Set, 5pc', category: 'home', price: 2199, mrp: 3999, rating: 4.4, reviews: 987, tag: 'Deal' },
  { id: 'p10', name: 'Memory Foam Pillow, Pair', category: 'home', price: 899, mrp: 1599, rating: 4.2, reviews: 2043 },
  { id: 'p11', name: 'LED Desk Lamp, Dimmable', category: 'home', price: 1099, mrp: 1799, rating: 4.5, reviews: 712 },
  { id: 'p12', name: 'Cold-pressed Groundnut Oil, 1L', category: 'grocery', price: 249, mrp: 329, rating: 4.6, reviews: 4210, tag: 'Bestseller' },
  { id: 'p13', name: 'Assorted Dry Fruits, 500g', category: 'grocery', price: 599, mrp: 899, rating: 4.5, reviews: 1345 },
  { id: 'p14', name: 'Organic Masala Chai, 250g', category: 'grocery', price: 199, mrp: 279, rating: 4.7, reviews: 2988 },
  { id: 'p15', name: 'Vitamin C Face Serum', category: 'beauty', price: 449, mrp: 799, rating: 4.3, reviews: 3567, tag: 'Deal' },
  { id: 'p16', name: 'Herbal Shampoo, 400ml', category: 'beauty', price: 299, mrp: 449, rating: 4.1, reviews: 1980 },
  { id: 'p17', name: 'Yoga Mat, Non-slip 6mm', category: 'sports', price: 699, mrp: 1199, rating: 4.4, reviews: 1123 },
  { id: 'p18', name: 'Adjustable Dumbbell Set', category: 'sports', price: 3499, mrp: 4999, rating: 4.5, reviews: 456, tag: 'Deal' },
];
