
import React from 'react';
import { Check, Calendar, MapPin, Clock, Share, MessageSquare } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';

interface BookingConfirmationProps {
  onNavigate: (page: string) => void;
}

const BookingConfirmation: React.FC<BookingConfirmationProps> = ({ onNavigate }) => {
  const bookingDetails = {
    id: 'PET-2024-001234',
    service: 'Veterinary Consultation',
    provider: 'PetCare Plus Jakarta',
    date: '2024-12-28',
    time: '14:00',
    type: 'Clinic Visit',
    pet: 'Luna',
    price: 150000,
    status: 'confirmed'
  };

  const handleShare = (platform: string) => {
    const message = `🐕 Just booked a vet appointment for Luna at ${bookingDetails.provider}! 
📅 ${new Date(bookingDetails.date).toLocaleDateString('id-ID')} at ${bookingDetails.time}
🏥 Taking great care of my furry friend! #PetCare #VetVisit`;

    if (platform === 'whatsapp') {
      window.open(`https://wa.me/?text=${encodeURIComponent(message)}`, '_blank');
    } else if (platform === 'instagram') {
      navigator.clipboard.writeText(message);
      alert('Caption copied! You can now paste it in your Instagram story.');
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Success Header */}
      <div className="bg-gradient-to-r from-green-500 to-emerald-500 px-6 pt-12 pb-8 text-white text-center">
        <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
          <Check className="w-10 h-10 text-green-500" />
        </div>
        <h1 className="text-2xl font-bold mb-2">Booking Confirmed!</h1>
        <p className="text-green-100">Your appointment has been successfully booked</p>
      </div>

      <div className="px-6 -mt-4 space-y-6">
        {/* Booking Details Card */}
        <Card className="shadow-lg border-0 bg-white">
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Booking Details</span>
              <Badge className="bg-green-500 text-white">Confirmed</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="text-center pb-4 border-b">
              <p className="text-sm text-gray-600">Booking ID</p>
              <p className="font-mono text-lg font-semibold">{bookingDetails.id}</p>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Service:</span>
                <span className="font-medium">{bookingDetails.service}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Pet:</span>
                <span className="font-medium">{bookingDetails.pet}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Provider:</span>
                <span className="font-medium">{bookingDetails.provider}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Type:</span>
                <span className="font-medium">{bookingDetails.type}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Date & Time:</span>
                <div className="text-right">
                  <div className="font-medium">{new Date(bookingDetails.date).toLocaleDateString('id-ID')}</div>
                  <div className="text-sm text-gray-600">{bookingDetails.time}</div>
                </div>
              </div>
              
              <div className="flex items-center justify-between pt-3 border-t">
                <span className="text-gray-600 font-medium">Total Paid:</span>
                <span className="font-bold text-lg">Rp {bookingDetails.price.toLocaleString('id-ID')}</span>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Next Steps */}
        <Card className="shadow-lg border-0 bg-white">
          <CardHeader>
            <CardTitle>What's Next?</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold text-sm">1</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Confirmation Call</h4>
                <p className="text-sm text-gray-600">You'll receive a confirmation call 1 day before your appointment</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold text-sm">2</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Prepare for Visit</h4>
                <p className="text-sm text-gray-600">Bring Luna's vaccine passport and any relevant medical records</p>
              </div>
            </div>

            <div className="flex items-start space-x-3">
              <div className="w-8 h-8 bg-blue-100 rounded-full flex items-center justify-center flex-shrink-0">
                <span className="text-blue-600 font-bold text-sm">3</span>
              </div>
              <div>
                <h4 className="font-medium text-gray-900">Arrival Instructions</h4>
                <p className="text-sm text-gray-600">Please arrive 15 minutes early for check-in</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Provider Info */}
        <Card className="shadow-lg border-0 bg-white">
          <CardContent className="p-4">
            <div className="flex items-center space-x-4">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-400 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">PC</span>
              </div>
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">{bookingDetails.provider}</h3>
                <div className="flex items-center text-sm text-gray-600">
                  <MapPin className="w-4 h-4 mr-1" />
                  <span>Jl. Sudirman No. 123, Jakarta</span>
                </div>
                <div className="flex items-center text-sm text-gray-600">
                  <span className="text-yellow-500">★</span>
                  <span className="ml-1">4.9 (1,234 reviews)</span>
                </div>
              </div>
              <Button variant="outline" size="sm">
                <MessageSquare className="w-4 h-4 mr-2" />
                Contact
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Share Success */}
        <Card className="shadow-lg border-0 bg-gradient-to-r from-pink-100 to-purple-100">
          <CardHeader>
            <CardTitle className="flex items-center">
              <Share className="w-5 h-5 mr-2" />
              Share Your Pet Care Journey
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-sm text-gray-700 mb-4">
              Let your friends know you're taking great care of Luna! Share your booking to inspire other pet parents.
            </p>
            
            <div className="grid grid-cols-2 gap-3">
              <Button
                onClick={() => handleShare('whatsapp')}
                className="bg-green-500 hover:bg-green-600 text-white"
              >
                <MessageSquare className="w-4 h-4 mr-2" />
                WhatsApp
              </Button>
              
              <Button
                onClick={() => handleShare('instagram')}
                className="bg-gradient-to-r from-pink-500 to-purple-500 hover:from-pink-600 hover:to-purple-600 text-white"
              >
                <span className="mr-2">📷</span>
                Instagram Story
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Rewards Earned */}
        <Card className="shadow-lg border-0 bg-gradient-to-r from-yellow-400 to-orange-400 text-white">
          <CardContent className="p-6 text-center">
            <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-2xl">🎉</span>
            </div>
            <h3 className="font-bold text-lg mb-2">PetPoints Earned!</h3>
            <p className="text-orange-100 mb-2">You earned 150 PetPoints from this booking</p>
            <p className="text-sm text-orange-100">Use points for discounts on future services</p>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="space-y-3">
          <Button
            onClick={() => onNavigate('dashboard')}
            className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white py-3 text-lg font-medium rounded-xl"
          >
            Back to Dashboard
          </Button>
          
          <Button
            onClick={() => onNavigate('booking')}
            variant="outline"
            className="w-full py-3 text-lg font-medium rounded-xl"
          >
            Book Another Service
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BookingConfirmation;
