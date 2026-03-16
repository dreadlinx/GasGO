export type StockLevel = 'In Stock' | 'Low Stock' | 'Out of Stock';

export interface CylinderPrice {
  '9kg': number;
  '12kg': number;
  '19kg': number;
  '48kg': number;
}

export interface Supplier {
  id: string;
  name: string;
  area: string;
  prices: CylinderPrice;
  distance: number; // in km
  rating: number; // out of 5
  reviewCount: number;
  deliveryTime: string; // e.g. "30-45 min"
  stockLevel: StockLevel;
  verified: boolean;
}

export type CylinderSize = keyof CylinderPrice;

export const CYLINDER_SIZES: CylinderSize[] = ['9kg', '12kg', '19kg', '48kg'];

export const suppliers: Supplier[] = [
  {
    id: '1',
    name: 'Afrox Gas Depot',
    area: 'Sandton, Johannesburg',
    prices: { '9kg': 280, '12kg': 350, '19kg': 520, '48kg': 1150 },
    distance: 1.2,
    rating: 4.8,
    reviewCount: 342,
    deliveryTime: '25-35 min',
    stockLevel: 'In Stock',
    verified: true,
  },
  {
    id: '2',
    name: 'EasyGas SA',
    area: 'Midrand, Gauteng',
    prices: { '9kg': 265, '12kg': 330, '19kg': 495, '48kg': 1100 },
    distance: 3.4,
    rating: 4.5,
    reviewCount: 189,
    deliveryTime: '30-45 min',
    stockLevel: 'In Stock',
    verified: true,
  },
  {
    id: '3',
    name: 'Gas Express',
    area: 'Randburg, Johannesburg',
    prices: { '9kg': 295, '12kg': 370, '19kg': 540, '48kg': 1200 },
    distance: 2.1,
    rating: 4.2,
    reviewCount: 97,
    deliveryTime: '20-30 min',
    stockLevel: 'Low Stock',
    verified: false,
  },
  {
    id: '4',
    name: 'TownGas Suppliers',
    area: 'Roodepoort, Johannesburg',
    prices: { '9kg': 250, '12kg': 310, '19kg': 470, '48kg': 1050 },
    distance: 5.7,
    rating: 4.7,
    reviewCount: 256,
    deliveryTime: '40-55 min',
    stockLevel: 'In Stock',
    verified: true,
  },
  {
    id: '5',
    name: 'FlameMaster Gas',
    area: 'Centurion, Pretoria',
    prices: { '9kg': 275, '12kg': 345, '19kg': 510, '48kg': 1120 },
    distance: 8.3,
    rating: 4.9,
    reviewCount: 412,
    deliveryTime: '45-60 min',
    stockLevel: 'In Stock',
    verified: true,
  },
  {
    id: '6',
    name: 'QuickFlame Gas',
    area: 'Fourways, Johannesburg',
    prices: { '9kg': 290, '12kg': 360, '19kg': 530, '48kg': 1180 },
    distance: 1.8,
    rating: 3.9,
    reviewCount: 64,
    deliveryTime: '15-25 min',
    stockLevel: 'Low Stock',
    verified: false,
  },
  {
    id: '7',
    name: 'LP Gas King',
    area: 'Bryanston, Johannesburg',
    prices: { '9kg': 270, '12kg': 340, '19kg': 500, '48kg': 1090 },
    distance: 2.5,
    rating: 4.6,
    reviewCount: 178,
    deliveryTime: '25-40 min',
    stockLevel: 'In Stock',
    verified: true,
  },
  {
    id: '8',
    name: 'SafeFlame Distributors',
    area: 'Kempton Park, Ekurhuleni',
    prices: { '9kg': 260, '12kg': 325, '19kg': 485, '48kg': 1070 },
    distance: 12.4,
    rating: 4.3,
    reviewCount: 131,
    deliveryTime: '50-65 min',
    stockLevel: 'Out of Stock',
    verified: true,
  },
  {
    id: '9',
    name: 'GasZone SA',
    area: 'Benoni, Ekurhuleni',
    prices: { '9kg': 255, '12kg': 315, '19kg': 475, '48kg': 1040 },
    distance: 15.1,
    rating: 4.1,
    reviewCount: 88,
    deliveryTime: '55-70 min',
    stockLevel: 'In Stock',
    verified: false,
  },
  {
    id: '10',
    name: 'Blue Flame Gas Co.',
    area: 'Sunninghill, Johannesburg',
    prices: { '9kg': 285, '12kg': 355, '19kg': 525, '48kg': 1160 },
    distance: 0.8,
    rating: 4.4,
    reviewCount: 203,
    deliveryTime: '10-20 min',
    stockLevel: 'In Stock',
    verified: true,
  },
  {
    id: '11',
    name: 'Mzansi Gas Hub',
    area: 'Soweto, Johannesburg',
    prices: { '9kg': 240, '12kg': 300, '19kg': 455, '48kg': 1000 },
    distance: 9.6,
    rating: 4.0,
    reviewCount: 156,
    deliveryTime: '35-50 min',
    stockLevel: 'In Stock',
    verified: true,
  },
  {
    id: '12',
    name: 'ProGas Solutions',
    area: 'Alberton, Ekurhuleni',
    prices: { '9kg': 272, '12kg': 338, '19kg': 498, '48kg': 1095 },
    distance: 11.2,
    rating: 4.7,
    reviewCount: 289,
    deliveryTime: '45-60 min',
    stockLevel: 'Low Stock',
    verified: true,
  },
];
