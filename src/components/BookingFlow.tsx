
import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, MapPin, Clock, Home, Building } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface BookingFlowProps {
  onNavigate: (page: string) => void;
}

const BookingFlow: React.FC<BookingFlowProps> = ({ onNavigate }) => {
  const [step, setStep] = useState(1);
  const [serviceType, setServiceType] = useState('');
  const [visitType, setVisitType] = useState('');
  const [selectedProvider, setSelectedProvider] = useState('');
  const [selectedTime, setSelectedTime] = useState('');

  const services = [
    { id: 'vet', name: 'Veterinary', icon: '🏥', color: 'from-blue-500 to-purple-500' },
    { id: 'grooming', name: 'Grooming', icon: '✂️', color: 'from-pink-500 to-red-500' },
    { id: 'transport', name: 'Pet Transport', icon: '🚗', color: 'from-green-500 to-emerald-500' },
  ];

  const timeSlots = [
    '09:00', '10:00', '11:00', '14:00', '15:00', '16:00'
  ];

  const providers = [
    {
      id: 'petcare-plus',
      name: 'PetCare Plus Jakarta',
      rating: 4.9,
      distance: '2.1 km',
      price: 'Rp 150,000',
      type: 'Premium Clinic',
      available: true
    },
    {
      id: 'animal-hospital',
      name: 'Jakarta Animal Hospital',
      rating: 4.8,
      distance: '3.5 km',
      price: 'Rp 200,000',
      type: 'Hospital',
      available: true
    },
    {
      id: 'mobile-vet',
      name: 'Mobile Vet Service',
      rating: 4.7,
      distance: 'Home visit',
      price: 'Rp 250,000',
      type: 'House Call',
      available: true
    }
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onNavigate('confirmation');
    }
  };

  const handleBack = () => {
    if (step > 1) {
      setStep(step - 1);
    } else {
      onNavigate('dashboard');
    }
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Service</h2>
            {services.map((service) => (
              <Card
                key={service.id}
                className={`cursor-pointer transition-all ${
                  serviceType === service.id ? 'ring-2 ring-orange-500 shadow-lg' : ''
                }`}
                onClick={() => setServiceType(service.id)}
              >
                <CardContent className="p-4">
                  <div className="flex items-center space-x-4">
                    <div className={`w-12 h-12 bg-gradient-to-r ${service.color} rounded-full flex items-center justify-center text-2xl`}>
                      {service.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900">{service.name}</h3>
                      <p className="text-sm text-gray-600">Professional care for your pet</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        );

      case 2:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Visit Type</h2>
            
            <Card
              className={`cursor-pointer transition-all ${
                visitType === 'clinic' ? 'ring-2 ring-orange-500 shadow-lg' : ''
              }`}
              onClick={() => setVisitType('clinic')}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full flex items-center justify-center">
                    <Building className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Visit Clinic</h3>
                    <p className="text-sm text-gray-600">Bring your pet to the clinic</p>
                  </div>
                  <Badge variant="secondary">From Rp 150,000</Badge>
                </div>
              </CardContent>
            </Card>

            <Card
              className={`cursor-pointer transition-all ${
                visitType === 'home' ? 'ring-2 ring-orange-500 shadow-lg' : ''
              }`}
              onClick={() => setVisitType('home')}
            >
              <CardContent className="p-4">
                <div className="flex items-center space-x-4">
                  <div className="w-12 h-12 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                    <Home className="w-6 h-6 text-white" />
                  </div>
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">Home Visit</h3>
                    <p className="text-sm text-gray-600">Vet comes to your location</p>
                  </div>
                  <Badge variant="secondary">From Rp 250,000</Badge>
                </div>
              </CardContent>
            </Card>

            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-4 rounded-xl">
              <p className="text-sm text-gray-700">
                <span className="font-semibold">PetPass Premium:</span> Get 15% off all bookings + priority scheduling
              </p>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-4">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Choose Provider</h2>
            
            {providers
              .filter(provider => visitType === 'home' ? provider.type === 'House Call' : provider.type !== 'House Call')
              .map((provider) => (
                <Card
                  key={provider.id}
                  className={`cursor-pointer transition-all ${
                    selectedProvider === provider.id ? 'ring-2 ring-orange-500 shadow-lg' : ''
                  }`}
                  onClick={() => setSelectedProvider(provider.id)}
                >
                  <CardContent className="p-4">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="font-semibold text-gray-900">{provider.name}</h3>
                      <div className="text-right">
                        <p className="font-bold text-gray-900">{provider.price}</p>
                        <p className="text-xs text-gray-500">Base price</p>
                      </div>
                    </div>
                    <div className="flex items-center space-x-4 text-sm text-gray-600">
                      <div className="flex items-center">
                        <span className="text-yellow-500">★</span>
                        <span className="ml-1">{provider.rating}</span>
                      </div>
                      <div className="flex items-center">
                        <MapPin className="w-4 h-4 mr-1" />
                        <span>{provider.distance}</span>
                      </div>
                      <Badge variant="outline">{provider.type}</Badge>
                    </div>
                  </CardContent>
                </Card>
              ))}
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Select Time</h2>
            
            <Card>
              <CardHeader>
                <CardTitle className="text-base">Today - December 25, 2024</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-3 gap-3">
                  {timeSlots.map((time) => (
                    <Button
                      key={time}
                      variant={selectedTime === time ? "default" : "outline"}
                      className={`h-12 ${selectedTime === time ? 'bg-gradient-to-r from-orange-500 to-pink-500' : ''}`}
                      onClick={() => setSelectedTime(time)}
                    >
                      {time}
                    </Button>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Booking Summary */}
            <Card className="bg-gradient-to-r from-orange-100 to-pink-100">
              <CardContent className="p-4">
                <h3 className="font-semibold text-gray-900 mb-3">Booking Summary</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span>Service:</span>
                    <span className="font-medium">{services.find(s => s.id === serviceType)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Type:</span>
                    <span className="font-medium">{visitType === 'home' ? 'Home Visit' : 'Clinic Visit'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Provider:</span>
                    <span className="font-medium">{providers.find(p => p.id === selectedProvider)?.name}</span>
                  </div>
                  <div className="flex justify-between">
                    <span>Time:</span>
                    <span className="font-medium">{selectedTime}</span>
                  </div>
                  <hr className="my-2" />
                  <div className="flex justify-between font-semibold">
                    <span>Total:</span>
                    <span>{providers.find(p => p.id === selectedProvider)?.price}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        );

      default:
        return null;
    }
  };

  const canProceed = () => {
    switch (step) {
      case 1: return serviceType !== '';
      case 2: return visitType !== '';
      case 3: return selectedProvider !== '';
      case 4: return selectedTime !== '';
      default: return false;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 flex items-center">
        <Button variant="ghost" onClick={handleBack} className="p-0 mr-4">
          <ChevronLeft className="w-6 h-6" />
        </Button>
        <h1 className="text-xl font-bold text-gray-900">Book Service</h1>
      </div>

      {/* Progress Bar */}
      <div className="px-6 py-4">
        <div className="flex justify-between mb-2">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i <= step ? 'bg-gradient-to-r from-orange-400 to-pink-400' : 'bg-gray-200'
              } transition-all duration-300`}
            />
          ))}
        </div>
        <p className="text-sm text-gray-600 text-center">Step {step} of 4</p>
      </div>

      {/* Content */}
      <div className="px-6">
        {renderStep()}
      </div>

      {/* Bottom Actions */}
      <div className="fixed bottom-20 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <Button
          onClick={handleNext}
          disabled={!canProceed()}
          className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white py-3 text-lg font-medium rounded-xl"
        >
          {step === 4 ? 'Confirm Booking' : 'Continue'}
          <ChevronRight className="w-5 h-5 ml-2" />
        </Button>
      </div>
    </div>
  );
};

export default BookingFlow;
