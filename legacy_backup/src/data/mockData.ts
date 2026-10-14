export interface ProduceListing {
  id: string;
  title: string;
  crop: string;
  variety?: string;
  price: number;
  unit: string;
  originalPrice?: number;
  location: string;
  county: string;
  rating: number;
  reviewsCount: number;
  image: string;
  category: 'Grains' | 'Vegetables' | 'Coffee & Tea' | 'Fruits' | 'All';
  isDirectFromFarm?: boolean;
  stockKg?: number;
  minOrderKg?: number;
  harvestDaysAgo?: number;
  farmerName?: string;
  farmerAvatar?: string;
  farmerJoinedYear?: number;
  farmerSales?: number;
  isPestFreeCertified?: boolean;
  deliveryAvailable?: boolean;
  description?: string;
}

export interface SellerListing {
  id: string;
  title: string;
  stock: string;
  pricePerKg: number;
  status: 'ACTIVE' | 'OUT OF STOCK';
  listedDaysAgo: string;
  image: string;
}

export interface OrderItem {
  id: string;
  orderNumber: string;
  buyerName: string;
  timeAgo: string;
  cropTitle: string;
  quantity: string;
  totalPrice: number;
  status: 'New' | 'Accepted' | 'Declined';
}

export interface ScanItem {
  id: string;
  title: string;
  status: 'CRITICAL' | 'SAFE' | 'WARNING';
  timeAgo: string;
  farm: string;
  crop: string;
  accuracy: number;
  image: string;
  symptoms: string[];
}

export interface ChatMessage {
  id: string;
  sender: 'ai' | 'user';
  text: string;
  timestamp: string;
  highlightWords?: string[];
  chips?: string[];
  actionBtn?: { label: string; action: string };
}

export const INITIAL_PRODUCE: ProduceListing[] = [
  {
    id: 'prod-1',
    title: 'Grade A White Maize',
    crop: 'Maize',
    price: 45,
    unit: 'kg',
    location: 'Karatina, Nyeri County',
    county: 'Nyeri',
    rating: 4.9,
    reviewsCount: 48,
    image: '/assets/grain_closeup.png',
    category: 'Grains',
    stockKg: 850,
    minOrderKg: 90,
    harvestDaysAgo: 3,
    farmerName: 'Samuel Karanja',
    farmerAvatar: '/assets/samuel_avatar.png',
    farmerJoinedYear: 2022,
    farmerSales: 120,
    isPestFreeCertified: true,
    deliveryAvailable: true,
    description: 'Freshly harvested and sun-dried to perfection. Our maize is Grade A quality, free from pests, and stored in moisture-controlled conditions. Perfect for milling or livestock feed.'
  },
  {
    id: 'prod-2',
    title: 'AA Arabica Coffee',
    crop: 'Coffee',
    price: 850,
    unit: 'kg',
    location: 'Nyeri, Kenya',
    county: 'Nyeri',
    rating: 4.8,
    reviewsCount: 120,
    image: '/assets/coffee_berries.png',
    category: 'Coffee & Tea',
    stockKg: 300,
    minOrderKg: 20,
    harvestDaysAgo: 2,
    farmerName: 'Wanjiku Mwangi',
    description: 'Specialty high altitude AA beans with bright citrus acidity and sweet caramel undertones.'
  },
  {
    id: 'prod-3',
    title: 'Loose Leaf Tea',
    crop: 'Tea',
    price: 1200,
    unit: 'kg',
    location: 'Kericho, Kenya',
    county: 'Kericho',
    rating: 4.9,
    reviewsCount: 88,
    image: '/assets/tea_leaves.png',
    category: 'Coffee & Tea',
    stockKg: 500,
    minOrderKg: 10,
    harvestDaysAgo: 1,
    farmerName: 'Kipchoge Langat',
    description: 'Hand-plucked tender two leaves and a bud, dried in geothermal warmth for richest aroma.'
  },
  {
    id: 'prod-4',
    title: 'Red Onions',
    crop: 'Onions',
    price: 120,
    unit: 'kg',
    location: 'Nakuru, Kenya',
    county: 'Nakuru',
    rating: 4.6,
    reviewsCount: 64,
    image: '/assets/red_onions.png',
    category: 'Vegetables',
    stockKg: 1200,
    minOrderKg: 50,
    harvestDaysAgo: 4,
    farmerName: 'Peter Kamau',
    description: 'Cured red creole onions, crisp, pungent and long storage life.'
  },
  {
    id: 'prod-5',
    title: 'Organic Bananas',
    crop: 'Bananas',
    price: 60,
    unit: 'bunch',
    location: 'Kisii, Kenya',
    county: 'Kisii',
    rating: 4.7,
    reviewsCount: 92,
    image: '/assets/bananas.png',
    category: 'Fruits',
    stockKg: 400,
    minOrderKg: 5,
    harvestDaysAgo: 1,
    farmerName: 'Mogaka Ondieki',
    description: 'Naturally ripened sweet mountain bananas grown chemical-free.'
  }
];

export const INITIAL_SELLER_LISTINGS: SellerListing[] = [
  {
    id: 'sl-1',
    title: 'Premium White Maize',
    stock: 'Stock: 450kg · Ksh 45/kg',
    pricePerKg: 45,
    status: 'ACTIVE',
    listedDaysAgo: 'Listed 2 days ago',
    image: '/assets/seller_maize.png'
  },
  {
    id: 'sl-2',
    title: 'Beefsteak Tomatoes',
    stock: 'Stock: 0kg · Ksh 80/kg',
    pricePerKg: 80,
    status: 'OUT OF STOCK',
    listedDaysAgo: 'Listed 1 week ago',
    image: '/assets/seller_tomatoes.png'
  }
];

export const INITIAL_ORDERS: OrderItem[] = [
  {
    id: 'ord-1',
    orderNumber: 'Order #84920',
    buyerName: 'Sarah Omondi',
    timeAgo: '2h ago',
    cropTitle: '50kg White Maize',
    quantity: '50kg',
    totalPrice: 2250,
    status: 'New'
  }
];

export const INITIAL_SCANS: ScanItem[] = [
  {
    id: 'scan-1',
    title: 'Maize Lethal Necrosis',
    status: 'CRITICAL',
    timeAgo: '2 days ago',
    farm: 'Karatina Farm',
    crop: 'MAIZE',
    accuracy: 92,
    image: '/assets/scan_mln.png',
    symptoms: ['Yellowing from leaf margins', 'Stunted growth', 'Drying of the cob']
  },
  {
    id: 'scan-2',
    title: 'Healthy Crop',
    status: 'SAFE',
    timeAgo: '5 days ago',
    farm: 'Nyeri Farm',
    crop: 'COFFEE',
    accuracy: 98,
    image: '/assets/scan_coffee.png',
    symptoms: ['Vibrant leaf color', 'Strong nodal formation']
  },
  {
    id: 'scan-3',
    title: 'Early Blight',
    status: 'WARNING',
    timeAgo: '3 weeks ago',
    farm: 'Kiambu Plot',
    crop: 'TOMATO',
    accuracy: 89,
    image: '/assets/scan_blight.png',
    symptoms: ['Concentric dark rings', 'Lower leaf yellowing']
  },
  {
    id: 'scan-4',
    title: 'Bacterial Wilt',
    status: 'CRITICAL',
    timeAgo: '1 month ago',
    farm: 'Meru Acreage',
    crop: 'POTATO',
    accuracy: 94,
    image: '/assets/scan_wilt.png',
    symptoms: ['Rapid daytime wilting', 'Stem vascular browning']
  }
];

export const INITIAL_CHAT: ChatMessage[] = [
  {
    id: 'chat-1',
    sender: 'ai',
    text: "Greetings, Samuel. I've analyzed the Maize Lethal Necrosis scan from your Karatina plot.\n\nThe infection is localized. I recommend an immediate application of Neem-based extract. Should I fetch the best local prices for you?",
    timestamp: '08:15 AM',
    highlightWords: ['Maize Lethal Necrosis', 'Neem-based extract'],
    chips: ['Weather risk?', 'Best Market price', 'Registered chemical alternatives']
  }
];

export const KENYA_COUNTIES = [
  'Kiambu County',
  'Nyeri County',
  'Nakuru County',
  'Uasin Gishu County',
  'Trans Nzoia County',
  'Meru County',
  'Machakos County',
  'Kericho County',
  'Murang’a County',
  'Bungoma County',
  'Kisii County',
  'Embu County'
];
