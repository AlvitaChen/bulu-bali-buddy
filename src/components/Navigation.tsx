
import React from 'react';
import { Home, Calendar, Wallet, MapPin, Users } from 'lucide-react';
import { Button } from '@/components/ui/button';

interface NavigationProps {
  currentPage: string;
  onNavigate: (page: string) => void;
}

const Navigation: React.FC<NavigationProps> = ({ currentPage, onNavigate }) => {
  const navItems = [
    { id: 'dashboard', icon: Home, label: 'Home' },
    { id: 'booking', icon: Calendar, label: 'Book' },
    { id: 'wallet', icon: Wallet, label: 'Wallet' },
    { id: 'map', icon: MapPin, label: 'Places' },
    { id: 'playdate', icon: Users, label: 'Match' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 px-6 py-3">
      <div className="flex items-center justify-between">
        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = currentPage === item.id;
          
          return (
            <Button
              key={item.id}
              variant="ghost"
              onClick={() => onNavigate(item.id)}
              className={`flex-col h-auto p-2 ${
                isActive 
                  ? 'text-orange-500' 
                  : 'text-gray-400 hover:text-gray-600'
              }`}
            >
              <Icon className="w-6 h-6 mb-1" />
              <span className="text-xs font-medium">{item.label}</span>
              {isActive && (
                <div className="w-1 h-1 bg-orange-500 rounded-full mt-1" />
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default Navigation;
