import React from 'react';

export type Category = 'Rod' | 'Reel' | 'Line' | 'Lure' | 'Hook' | 'Accessory';

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: Category;
  stockLevel: number;
  price: number;
  status: 'In Stock' | 'Low Stock' | 'Out of Stock';
  lastSold?: string;
}

export interface SalesMetric {
  date: string;
  amount: number;
  orders: number;
}

export interface AIPrediction {
  id: string;
  title: string;
  type: 'Demand' | 'Restock' | 'Trend';
  description: string;
  confidence: number;
  impact: 'High' | 'Medium' | 'Low';
  actionItem: string;
}

export interface NavItem {
  label: string;
  href: string;
  icon: React.ReactNode;
}