import React, { createContext, useContext, useState } from 'react';
import {
  type ProduceListing,
  type SellerListing,
  type OrderItem,
  type ScanItem,
  type ChatMessage,
  INITIAL_PRODUCE,
  INITIAL_SELLER_LISTINGS,
  INITIAL_ORDERS,
  INITIAL_SCANS,
  INITIAL_CHAT
} from '../data/mockData';

export type ScreenId =
  // Onboarding
  | 'language_select'     // Screen 6
  | 'role_select'         // Screen 2
  | 'phone_verify'        // Screen 7
  | 'farm_profile'        // Screen 8
  // Main Farmer Tabs
  | 'home'                // Screen 3: Farmer Dashboard
  | 'crops'               // Screen 17: Scan History (bottom nav "Crops" / "Alerts")
  | 'market'              // Screen 4: Seller Dashboard (in Farmer role) OR Screen 1: Marketplace (in Buyer role)
  | 'chat'                // Screen 21: Kilimo Expert AI
  | 'profile'             // Screen 19: Farmer Profile
  // Dedicated Screens
  | 'smart_advisory'      // Screen 20: Weather + Soil advisory
  | 'camera_scan'         // Screen 5: Camera disease scanner
  | 'diagnosis_result'    // Screen 18: Disease diagnosis
  | 'scan_history'        // Screen 17: Scan history list
  | 'marketplace'         // Screen 1: Produce Marketplace
  | 'produce_detail'      // Screen 15: Single Produce detail
  | 'seller_dashboard'    // Screen 4: Seller Store
  // Listing Wizard 5 Steps
  | 'listing_step_1'      // Screen 10: Crop
  | 'listing_step_2'      // Screen 11: Quantity & Units
  | 'listing_step_3'      // Screen 12: Pricing
  | 'listing_step_4'      // Screen 13: Location
  | 'listing_step_5'      // Screen 14: Review & Post
  // Settings & Profile
  | 'edit_profile'        // Screen 22: Edit Profile
  | 'help_safety'         // Screen 9: Help & Safety
  | 'market_safety'       // Screen 16: Urgent actions / Blocked users
  | 'support_center';     // Screen 23: Support Hub

export interface UserProfile {
  name: string;
  phone: string;
  location: string;
  farmSize: string;
  primaryCrop: string;
  bio: string;
  avatar: string;
  salesCount: number;
  rating: number;
  balanceKsh: number;
}

export interface ListingDraft {
  crop: string;
  quantity: number;
  unit: string;
  pricePerKg: number;
  location: string;
  landmark: string;
  photoUrl: string;
}

interface AppContextType {
  currentScreen: ScreenId;
  navigateTo: (screen: ScreenId) => void;
  goBack: () => void;
  screenHistory: ScreenId[];
  userRole: 'farmer' | 'buyer';
  setUserRole: (role: 'farmer' | 'buyer') => void;
  language: 'en' | 'sw';
  setLanguage: (lang: 'en' | 'sw') => void;
  profile: UserProfile;
  updateProfile: (updated: Partial<UserProfile>) => void;
  produceListings: ProduceListing[];
  sellerListings: SellerListing[];
  orders: OrderItem[];
  scans: ScanItem[];
  chatMessages: ChatMessage[];
  cartCount: number;
  addToCart: () => void;
  activeProduceId: string;
  setActiveProduceId: (id: string) => void;
  listingDraft: ListingDraft;
  updateListingDraft: (fields: Partial<ListingDraft>) => void;
  publishListing: () => void;
  acceptOrder: (orderId: string) => void;
  declineOrder: (orderId: string) => void;
  sendChatMessage: (text: string) => void;
  isSimulatedCameraOn: boolean;
  setIsSimulatedCameraOn: (val: boolean) => void;
}

const AppStateContext = createContext<AppContextType | undefined>(undefined);

export const AppStateProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [currentScreen, setCurrentScreen] = useState<ScreenId>('language_select');
  const [screenHistory, setScreenHistory] = useState<ScreenId[]>(['language_select']);
  const [userRole, setUserRole] = useState<'farmer' | 'buyer'>('farmer');
  const [language, setLanguage] = useState<'en' | 'sw'>('en');

  const [profile, setProfile] = useState<UserProfile>({
    name: 'Samuel Karanja',
    phone: '+254 712 345 678',
    location: 'Karatina, Nyeri County',
    farmSize: '2.5',
    primaryCrop: 'Maize',
    bio: 'Passionate about organic maize farming and community agriculture in Nyeri. Verified producer since 2022.',
    avatar: '/assets/profile_samuel.png',
    salesCount: 120,
    rating: 4.9,
    balanceKsh: 45200
  });

  const [produceListings] = useState<ProduceListing[]>(INITIAL_PRODUCE);
  const [sellerListings, setSellerListings] = useState<SellerListing[]>(INITIAL_SELLER_LISTINGS);
  const [orders, setOrders] = useState<OrderItem[]>(INITIAL_ORDERS);
  const [scans] = useState<ScanItem[]>(INITIAL_SCANS);
  const [chatMessages, setChatMessages] = useState<ChatMessage[]>(INITIAL_CHAT);
  const [cartCount, setCartCount] = useState<number>(3);
  const [activeProduceId, setActiveProduceId] = useState<string>('prod-1');
  const [isSimulatedCameraOn, setIsSimulatedCameraOn] = useState<boolean>(true);

  const [listingDraft, setListingDraft] = useState<ListingDraft>({
    crop: 'Maize',
    quantity: 450,
    unit: 'kg',
    pricePerKg: 45,
    location: 'Kiambu Road, Near Rock City, Kiambu County',
    landmark: 'Near Rock City',
    photoUrl: '/assets/barn_maize.png'
  });

  const navigateTo = (screen: ScreenId) => {
    setScreenHistory((prev) => [...prev, screen]);
    setCurrentScreen(screen);
  };

  const goBack = () => {
    if (screenHistory.length > 1) {
      const newHistory = [...screenHistory];
      newHistory.pop();
      const prev = newHistory[newHistory.length - 1];
      setScreenHistory(newHistory);
      setCurrentScreen(prev);
    } else {
      setCurrentScreen('home');
    }
  };

  const updateProfile = (updated: Partial<UserProfile>) => {
    setProfile((prev) => ({ ...prev, ...updated }));
  };

  const updateListingDraft = (fields: Partial<ListingDraft>) => {
    setListingDraft((prev) => ({ ...prev, ...fields }));
  };

  const publishListing = () => {
    const newListing: SellerListing = {
      id: `sl-${Date.now()}`,
      title: `${listingDraft.crop} (Fresh Harvest)`,
      stock: `Stock: ${listingDraft.quantity}${listingDraft.unit} · Ksh ${listingDraft.pricePerKg}/${listingDraft.unit}`,
      pricePerKg: listingDraft.pricePerKg,
      status: 'ACTIVE',
      listedDaysAgo: 'Listed just now',
      image: listingDraft.photoUrl || '/assets/seller_maize.png'
    };
    setSellerListings([newListing, ...sellerListings]);
    navigateTo('seller_dashboard');
  };

  const acceptOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Accepted' } : o))
    );
  };

  const declineOrder = (orderId: string) => {
    setOrders((prev) =>
      prev.map((o) => (o.id === orderId ? { ...o, status: 'Declined' } : o))
    );
  };

  const addToCart = () => {
    setCartCount((c) => c + 1);
  };

  const sendChatMessage = (text: string) => {
    const userMsg: ChatMessage = {
      id: `chat-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setChatMessages((prev) => [...prev, userMsg]);

    setTimeout(() => {
      let reply = "I'm monitoring your Karatina maize block and the weather forecast for Nyeri County.";
      const lower = text.toLowerCase();
      if (lower.includes('weather') || lower.includes('rain')) {
        reply = "Open-Meteo models show 60% probability of light rain (14mm) in Nyeri over the next 48 hours. Ensure your top-dressing fertilizer CAN is applied before the showers start.";
      } else if (lower.includes('price') || lower.includes('market')) {
        reply = "Current Nairobi wholesale market price for Grade A Maize is Ksh 42-46/kg. In Karatina local markets, observed buying rate is Ksh 45/kg. Your price of Ksh 45/kg is in the sweet spot.";
      } else if (lower.includes('neem') || lower.includes('spray') || lower.includes('chemical')) {
        reply = "Recommended application: Mix 50ml of cold-pressed Neem oil with 20L water and 10ml liquid detergent. Spray early morning or late evening. Repeat in 5 days.";
      } else {
        reply = `Understood. Based on Kenya Ministry of Agriculture advisory guidelines, your ${profile.primaryCrop} crop condition requires vigilance against leaf streak vectors. Would you like me to check local market pickup logistics?`;
      }

      const aiReply: ChatMessage = {
        id: `chat-${Date.now() + 1}`,
        sender: 'ai',
        text: reply,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        chips: ['Weather risk?', 'Best Market price', 'Registered agrochemicals']
      };
      setChatMessages((prev) => [...prev, aiReply]);
    }, 800);
  };

  return (
    <AppStateContext.Provider
      value={{
        currentScreen,
        navigateTo,
        goBack,
        screenHistory,
        userRole,
        setUserRole,
        language,
        setLanguage,
        profile,
        updateProfile,
        produceListings,
        sellerListings,
        orders,
        scans,
        chatMessages,
        cartCount,
        addToCart,
        activeProduceId,
        setActiveProduceId,
        listingDraft,
        updateListingDraft,
        publishListing,
        acceptOrder,
        declineOrder,
        sendChatMessage,
        isSimulatedCameraOn,
        setIsSimulatedCameraOn
      }}
    >
      {children}
    </AppStateContext.Provider>
  );
};

export const useAppState = () => {
  const context = useContext(AppStateContext);
  if (!context) {
    throw new Error('useAppState must be used within an AppStateProvider');
  }
  return context;
};
