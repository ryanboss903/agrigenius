import React from 'react';
import { AppStateProvider, useAppState } from './context/AppStateContext';

// Screens
import { LanguageSelectScreen } from './screens/onboarding/LanguageSelectScreen';
import { RoleSelectScreen } from './screens/onboarding/RoleSelectScreen';
import { PhoneVerifyScreen } from './screens/onboarding/PhoneVerifyScreen';
import { FarmProfileScreen } from './screens/onboarding/FarmProfileScreen';

import { FarmerHomeScreen } from './screens/dashboard/FarmerHomeScreen';
import { SmartAdvisoryScreen } from './screens/dashboard/SmartAdvisoryScreen';

import { CameraScanScreen } from './screens/scanner/CameraScanScreen';
import { DiagnosisResultScreen } from './screens/scanner/DiagnosisResultScreen';
import { ScanHistoryScreen } from './screens/scanner/ScanHistoryScreen';

import { MarketplaceScreen } from './screens/marketplace/MarketplaceScreen';
import { ProduceDetailScreen } from './screens/marketplace/ProduceDetailScreen';
import { SellerDashboardScreen } from './screens/marketplace/SellerDashboardScreen';

import { ListingStep1Crop } from './screens/listingWizard/ListingStep1Crop';
import { ListingStep2Quantity } from './screens/listingWizard/ListingStep2Quantity';
import { ListingStep3Pricing } from './screens/listingWizard/ListingStep3Pricing';
import { ListingStep4Location } from './screens/listingWizard/ListingStep4Location';
import { ListingStep5Review } from './screens/listingWizard/ListingStep5Review';

import { KilimoExpertChatScreen } from './screens/assistant/KilimoExpertChatScreen';

import { ProfileScreen } from './screens/profile/ProfileScreen';
import { EditProfileScreen } from './screens/profile/EditProfileScreen';

import { HelpSafetyScreen } from './screens/support/HelpSafetyScreen';
import { MarketSafetyScreen } from './screens/support/MarketSafetyScreen';
import { SupportCenterScreen } from './screens/support/SupportCenterScreen';

const MainScreenRouter: React.FC = () => {
  const { currentScreen, userRole } = useAppState();

  switch (currentScreen) {
    case 'language_select':
      return <LanguageSelectScreen />;
    case 'role_select':
      return <RoleSelectScreen />;
    case 'phone_verify':
      return <PhoneVerifyScreen />;
    case 'farm_profile':
      return <FarmProfileScreen />;

    case 'home':
      return <FarmerHomeScreen />;
    case 'smart_advisory':
      return <SmartAdvisoryScreen />;

    case 'camera_scan':
      return <CameraScanScreen />;
    case 'diagnosis_result':
      return <DiagnosisResultScreen />;
    case 'scan_history':
    case 'crops':
      return <ScanHistoryScreen />;

    case 'marketplace':
      return <MarketplaceScreen />;
    case 'produce_detail':
      return <ProduceDetailScreen />;
    case 'seller_dashboard':
      return <SellerDashboardScreen />;
    case 'market':
      return userRole === 'farmer' ? <SellerDashboardScreen /> : <MarketplaceScreen />;

    case 'listing_step_1':
      return <ListingStep1Crop />;
    case 'listing_step_2':
      return <ListingStep2Quantity />;
    case 'listing_step_3':
      return <ListingStep3Pricing />;
    case 'listing_step_4':
      return <ListingStep4Location />;
    case 'listing_step_5':
      return <ListingStep5Review />;

    case 'chat':
      return <KilimoExpertChatScreen />;

    case 'profile':
      return <ProfileScreen />;
    case 'edit_profile':
      return <EditProfileScreen />;

    case 'help_safety':
      return <HelpSafetyScreen />;
    case 'market_safety':
      return <MarketSafetyScreen />;
    case 'support_center':
      return <SupportCenterScreen />;

    default:
      return <FarmerHomeScreen />;
  }
};

const AppContent: React.FC = () => {
  return (
    <div className="min-h-screen bg-slate-100 flex justify-center font-sans antialiased text-slate-800 selection:bg-emerald-600 selection:text-white">
      {/* Native Mobile App Container - 100% full screen on mobile, cleanly centered on desktop */}
      <div className="w-full max-w-md min-h-screen bg-[#f8faf9] shadow-sm sm:shadow-md sm:border-x sm:border-slate-200/80 flex flex-col relative overflow-x-hidden">
        <MainScreenRouter />
      </div>
    </div>
  );
};

export default function App() {
  return (
    <AppStateProvider>
      <AppContent />
    </AppStateProvider>
  );
}
