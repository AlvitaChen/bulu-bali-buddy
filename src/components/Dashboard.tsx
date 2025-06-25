
import React from 'react';
import { Calendar, Wallet, Heart, MapPin, Users, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';

interface DashboardProps {
  onNavigate: (page: string) => void;
}

const Dashboard: React.FC<DashboardProps> = ({ onNavigate }) => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Header */}
      <div className="bg-gradient-to-r from-orange-500 to-pink-500 px-6 pt-12 pb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-white text-2xl font-bold">Hi there! 👋</h1>
            <p className="text-orange-100">Luna is due for her vaccine</p>
          </div>
          <div className="relative">
            <Bell className="w-6 h-6 text-white" />
            <div className="absolute -top-1 -right-1 w-3 h-3 bg-yellow-400 rounded-full"></div>
          </div>
        </div>

        {/* Pet Profile Card */}
        <Card className="bg-white/90 backdrop-blur-sm border-0 shadow-lg">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-gradient-to-br from-gray-200 to-gray-300 rounded-full flex items-center justify-center">
                <Heart className="w-8 h-8 text-gray-600" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900">Luna</h3>
                <p className="text-sm text-gray-600">Golden Retriever • Female • 2 years</p>
                <div className="flex items-center mt-1">
                  <div className="w-2 h-2 bg-green-400 rounded-full mr-2"></div>
                  <span className="text-xs text-green-600 font-medium">Healthy</span>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => onNavigate('vaccine')}
                className="text-orange-600 border-orange-200"
              >
                View Profile
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      <div className="px-6 -mt-4 space-y-6">
        {/* Quick Actions */}
        <Card className="shadow-lg border-0 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-gray-900">Quick Book</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-4">
              <Button
                onClick={() => onNavigate('booking')}
                className="bg-gradient-to-r from-blue-500 to-purple-500 text-white p-4 h-auto flex-col rounded-xl"
              >
                <Calendar className="w-6 h-6 mb-2" />
                <span className="text-sm font-medium">Book Vet</span>
              </Button>
              <Button
                onClick={() => onNavigate('booking')}
                className="bg-gradient-to-r from-pink-500 to-red-500 text-white p-4 h-auto flex-col rounded-xl"
              >
                <Heart className="w-6 h-6 mb-2" />
                <span className="text-sm font-medium">Grooming</span>
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Wallet */}
        <Card className="shadow-lg border-0 bg-gradient-to-r from-green-500 to-emerald-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-green-100 text-sm">Wallet Balance</p>
                <h3 className="text-2xl font-bold">Rp 150,000</h3>
                <div className="flex items-center mt-2">
                  <div className="w-6 h-6 bg-yellow-400 rounded-full flex items-center justify-center mr-2">
                    <span className="text-xs font-bold text-gray-900">P</span>
                  </div>
                  <span className="text-sm">2,450 PetPoints</span>
                </div>
              </div>
              <Button
                onClick={() => onNavigate('wallet')}
                className="bg-white text-green-600 hover:bg-gray-100"
              >
                <Wallet className="w-4 h-4 mr-2" />
                Top Up
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Next Appointment */}
        <Card className="shadow-lg border-0 bg-white">
          <CardHeader>
            <CardTitle className="text-lg font-bold text-gray-900">Upcoming</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="bg-gradient-to-r from-orange-100 to-pink-100 p-4 rounded-xl">
              <div className="flex items-center justify-between mb-2">
                <h4 className="font-semibold text-gray-900">Vaccine Booster</h4>
                <span className="text-sm text-orange-600 font-medium">Due in 3 days</span>
              </div>
              <p className="text-sm text-gray-600 mb-3">DPT-HB-Hib vaccine for Luna</p>
              <Button
                onClick={() => onNavigate('booking')}
                size="sm"
                className="bg-gradient-to-r from-orange-500 to-pink-500 text-white"
              >
                Book Now
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Features Grid */}
        <div className="grid grid-cols-2 gap-4">
          <Button
            onClick={() => onNavigate('map')}
            variant="outline"
            className="h-20 flex-col border-2 border-gray-200 hover:border-orange-300"
          >
            <MapPin className="w-6 h-6 mb-2 text-orange-500" />
            <span className="text-sm font-medium">Pet Places</span>
          </Button>
          
          <Button
            onClick={() => onNavigate('playdate')}
            variant="outline"
            className="h-20 flex-col border-2 border-gray-200 hover:border-pink-300"
          >
            <Users className="w-6 h-6 mb-2 text-pink-500" />
            <span className="text-sm font-medium">Playdate</span>
          </Button>
        </div>

        {/* PetPass Subscription */}
        <Card className="shadow-lg border-0 bg-gradient-to-r from-purple-500 to-indigo-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-bold mb-1">PetPass Premium</h3>
                <p className="text-sm text-purple-100">24 days trial remaining</p>
              </div>
              <div className="text-right">
                <p className="text-sm text-purple-100">Next billing</p>
                <p className="font-semibold">Rp 99,000/month</p>
              </div>
            </div>
            <div className="mt-4 bg-white/20 rounded-lg p-3">
              <p className="text-sm font-medium">💰 Saved Rp 45,000 this month</p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Dashboard;
