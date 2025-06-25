
import React, { useState } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import OnboardingFlow from '../components/OnboardingFlow';
import Dashboard from '../components/Dashboard';
import BookingFlow from '../components/BookingFlow';
import WalletScreen from '../components/WalletScreen';
import VaccinePassport from '../components/VaccinePassport';
import PetFriendlyMap from '../components/PetFriendlyMap';
import PlaydateMatching from '../components/PlaydateMatching';
import BookingConfirmation from '../components/BookingConfirmation';
import Navigation from '../components/Navigation';

const Index = () => {
  const [isOnboarded, setIsOnboarded] = useState(false);
  const [currentPage, setCurrentPage] = useState('dashboard');

  const handleOnboardingComplete = () => {
    setIsOnboarded(true);
    setCurrentPage('dashboard');
  };

  if (!isOnboarded) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  const renderCurrentPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard onNavigate={setCurrentPage} />;
      case 'booking':
        return <BookingFlow onNavigate={setCurrentPage} />;
      case 'wallet':
        return <WalletScreen onNavigate={setCurrentPage} />;
      case 'vaccine':
        return <VaccinePassport onNavigate={setCurrentPage} />;
      case 'map':
        return <PetFriendlyMap onNavigate={setCurrentPage} />;
      case 'playdate':
        return <PlaydateMatching onNavigate={setCurrentPage} />;
      case 'confirmation':
        return <BookingConfirmation onNavigate={setCurrentPage} />;
      default:
        return <Dashboard onNavigate={setCurrentPage} />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50">
      {renderCurrentPage()}
      <Navigation currentPage={currentPage} onNavigate={setCurrentPage} />
    </div>
  );
};

export default Index;
