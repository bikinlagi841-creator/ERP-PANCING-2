import { Product, SalesMetric, AIPrediction } from './types';

export const MOCK_INVENTORY: Product[] = [
  { id: '1', sku: 'ROD-Shimano-001', name: 'Shimano Grappler Type J', category: 'Rod', stockLevel: 4, price: 249.99, status: 'Low Stock' },
  { id: '2', sku: 'REEL-Daiwa-BG', name: 'Daiwa BG 5000', category: 'Reel', stockLevel: 15, price: 129.99, status: 'In Stock' },
  { id: '3', sku: 'LURE-Rapala-X', name: 'Rapala X-Rap Saltwater', category: 'Lure', stockLevel: 45, price: 14.99, status: 'In Stock' },
  { id: '4', sku: 'LINE-PowerPro-30', name: 'PowerPro Braided 30lb', category: 'Line', stockLevel: 8, price: 29.99, status: 'Low Stock' },
  { id: '5', sku: 'HOOK-Gamakatsu-C', name: 'Gamakatsu Circle 4/0', category: 'Hook', stockLevel: 120, price: 5.99, status: 'In Stock' },
  { id: '6', sku: 'ROD-Penn-Bat', name: 'Penn Battalion II', category: 'Rod', stockLevel: 0, price: 119.99, status: 'Out of Stock' },
  { id: '7', sku: 'REEL-Penn-Slm', name: 'Penn Slammer IV', category: 'Reel', stockLevel: 2, price: 279.99, status: 'Low Stock' },
  { id: '8', sku: 'ACC-Pliers', name: 'Aluminum Fishing Pliers', category: 'Accessory', stockLevel: 25, price: 19.99, status: 'In Stock' },
];

export const MOCK_SALES_DATA: SalesMetric[] = [
  { date: 'Mon', amount: 1200, orders: 12 },
  { date: 'Tue', amount: 950, orders: 8 },
  { date: 'Wed', amount: 1500, orders: 15 },
  { date: 'Thu', amount: 800, orders: 7 },
  { date: 'Fri', amount: 2100, orders: 22 },
  { date: 'Sat', amount: 3500, orders: 35 },
  { date: 'Sun', amount: 2800, orders: 28 },
];

export const AI_PREDICTIONS: AIPrediction[] = [
  {
    id: 'p1',
    title: 'Seasonal Surge: Squid Season',
    type: 'Demand',
    description: 'Historical data and upcoming weather patterns indicate a 40% surge in Squid Jig demand over the next 14 days.',
    confidence: 92,
    impact: 'High',
    actionItem: 'Increase Squid Jig inventory by 200 units immediately.'
  },
  {
    id: 'p2',
    title: 'Smart Restock: 30lb Braid',
    type: 'Restock',
    description: 'Sales velocity for 30lb Braided Line has increased by 15% week-over-week. Current stock will deplete in 4 days.',
    confidence: 88,
    impact: 'High',
    actionItem: 'Reorder SKU LINE-PowerPro-30.'
  },
  {
    id: 'p3',
    title: 'Dead Stock Alert: Heavy Lures',
    type: 'Trend',
    description: 'Deep diving lures (>100g) have seen zero movement in 30 days due to calm water conditions.',
    confidence: 75,
    impact: 'Medium',
    actionItem: 'Launch 15% discount campaign to clear inventory.'
  }
];