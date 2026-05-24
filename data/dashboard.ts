// Mock data for the farmer dashboard (Phase 2)
// In production this would be replaced by Firebase / MongoDB queries.

export type OrderStatus = 'new' | 'packed' | 'out-for-delivery' | 'delivered' | 'cancelled';
export type Channel = 'whatsapp' | 'phone' | 'offline' | 'website';

export type Order = {
  id: string;
  customer: string;
  phone: string;
  product: string;
  qty: number;
  amount: number;
  channel: Channel;
  status: OrderStatus;
  date: string;
  location: string;
  paid: boolean;
};

export const orders: Order[] = [
  { id: 'SF-1042', customer: 'Priya Subramanian', phone: '+91 98450 12340', product: 'Stone-Ground Turmeric Powder · 250g', qty: 2, amount: 698, channel: 'whatsapp', status: 'new',              date: '2026-05-21', location: 'Bengaluru',  paid: false },
  { id: 'SF-1041', customer: 'Dr. Anand Rao',     phone: '+91 99620 87711', product: 'Lakadong Reserve · 200g',            qty: 1, amount: 749, channel: 'whatsapp', status: 'packed',           date: '2026-05-21', location: 'Chennai',    paid: true  },
  { id: 'SF-1040', customer: 'Ramesh Iyer',       phone: '+91 90030 55421', product: 'Whole Turmeric Root · 500g',         qty: 3, amount: 1797,channel: 'offline',  status: 'delivered',        date: '2026-05-20', location: 'Erode',      paid: true  },
  { id: 'SF-1039', customer: 'Meera Kapoor',      phone: '+91 98202 34987', product: 'Stone-Ground Turmeric Powder · 250g', qty: 1, amount: 349, channel: 'website',  status: 'out-for-delivery', date: '2026-05-20', location: 'Mumbai',     paid: true  },
  { id: 'SF-1038', customer: 'Kavitha Nair',      phone: '+91 99461 22310', product: 'Lakadong Reserve · 200g',            qty: 2, amount: 1498,channel: 'phone',    status: 'delivered',        date: '2026-05-19', location: 'Kochi',      paid: true  },
  { id: 'SF-1037', customer: 'Suresh Pillai',     phone: '+91 98841 66520', product: 'Stone-Ground Turmeric Powder · 250g', qty: 4, amount: 1396,channel: 'whatsapp', status: 'delivered',        date: '2026-05-18', location: 'Coimbatore', paid: true  },
  { id: 'SF-1036', customer: 'Lakshmi Devi',      phone: '+91 87654 39210', product: 'Whole Turmeric Root · 500g',         qty: 1, amount: 599, channel: 'offline',  status: 'delivered',        date: '2026-05-18', location: 'Salem',      paid: true  },
  { id: 'SF-1035', customer: 'Arjun Mehta',       phone: '+91 98112 47783', product: 'Lakadong Reserve · 200g',            qty: 1, amount: 749, channel: 'website',  status: 'cancelled',        date: '2026-05-17', location: 'Delhi',      paid: false },
];

export type Stock = {
  id: string;
  product: string;
  sku: string;
  weight: string;
  units: number;
  reorderAt: number;
  lastUpdated: string;
};

export const inventory: Stock[] = [
  { id: 'i1', product: 'Stone-Ground Turmeric Powder', sku: 'SF-PWD-250', weight: '250g', units: 184, reorderAt: 50,  lastUpdated: '2026-05-21' },
  { id: 'i2', product: 'Whole Turmeric Root',          sku: 'SF-RWT-500', weight: '500g', units: 96,  reorderAt: 30,  lastUpdated: '2026-05-21' },
  { id: 'i3', product: 'Lakadong Reserve',             sku: 'SF-LKD-200', weight: '200g', units: 42,  reorderAt: 50,  lastUpdated: '2026-05-21' },
  { id: 'i4', product: 'Stone-Ground Turmeric Powder', sku: 'SF-PWD-500', weight: '500g', units: 22,  reorderAt: 25,  lastUpdated: '2026-05-20' },
];

export type Customer = {
  id: string;
  name: string;
  phone: string;
  location: string;
  orders: number;
  lifetime: number;
  lastOrder: string;
  channel: Channel;
};

export const customers: Customer[] = [
  { id: 'c1', name: 'Priya Subramanian', phone: '+91 98450 12340', location: 'Bengaluru',  orders: 8,  lifetime: 4892,  lastOrder: '2026-05-21', channel: 'whatsapp' },
  { id: 'c2', name: 'Dr. Anand Rao',     phone: '+91 99620 87711', location: 'Chennai',    orders: 12, lifetime: 9885,  lastOrder: '2026-05-21', channel: 'whatsapp' },
  { id: 'c3', name: 'Ramesh Iyer',       phone: '+91 90030 55421', location: 'Erode',      orders: 24, lifetime: 14376, lastOrder: '2026-05-20', channel: 'offline'  },
  { id: 'c4', name: 'Meera Kapoor',      phone: '+91 98202 34987', location: 'Mumbai',     orders: 3,  lifetime: 1047,  lastOrder: '2026-05-20', channel: 'website'  },
  { id: 'c5', name: 'Kavitha Nair',      phone: '+91 99461 22310', location: 'Kochi',      orders: 6,  lifetime: 4194,  lastOrder: '2026-05-19', channel: 'phone'    },
  { id: 'c6', name: 'Suresh Pillai',     phone: '+91 98841 66520', location: 'Coimbatore', orders: 9,  lifetime: 6282,  lastOrder: '2026-05-18', channel: 'whatsapp' },
  { id: 'c7', name: 'Lakshmi Devi',      phone: '+91 87654 39210', location: 'Salem',      orders: 14, lifetime: 7186,  lastOrder: '2026-05-18', channel: 'offline'  },
];

export const salesByDay = [
  { day: 'Mon', amount: 2400 }, { day: 'Tue', amount: 3800 }, { day: 'Wed', amount: 2100 },
  { day: 'Thu', amount: 4900 }, { day: 'Fri', amount: 3400 }, { day: 'Sat', amount: 6100 },
  { day: 'Sun', amount: 4700 },
];
