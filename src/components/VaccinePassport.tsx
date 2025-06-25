
import React from 'react';
import { ChevronLeft, Calendar, Share, Bell } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';

interface VaccinePassportProps {
  onNavigate: (page: string) => void;
}

const VaccinePassport: React.FC<VaccinePassportProps> = ({ onNavigate }) => {
  const vaccineRecords = [
    {
      id: 1,
      name: 'DPT-HB-Hib',
      date: '2024-01-15',
      nextDue: '2025-01-15',
      status: 'completed',
      clinic: 'PetCare Plus Jakarta',
      batch: 'VAC001234'
    },
    {
      id: 2,
      name: 'Rabies',
      date: '2024-02-20',
      nextDue: '2025-02-20',
      status: 'completed',
      clinic: 'Jakarta Animal Hospital',
      batch: 'RAB005678'
    },
    {
      id: 3,
      name: 'Bordetella',
      date: '2024-03-10',
      nextDue: '2024-12-28',
      status: 'due-soon',
      clinic: 'PetCare Plus Jakarta',
      batch: 'BOR009012'
    },
    {
      id: 4,
      name: 'Heartworm Prevention',
      date: null,
      nextDue: '2024-12-30',
      status: 'overdue',
      clinic: null,
      batch: null
    }
  ];

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'completed':
        return 'bg-green-500';
      case 'due-soon':
        return 'bg-yellow-500';
      case 'overdue':
        return 'bg-red-500';
      default:
        return 'bg-gray-500';
    }
  };

  const getStatusText = (status: string) => {
    switch (status) {
      case 'completed':
        return 'Up to date';
      case 'due-soon':
        return 'Due soon';
      case 'overdue':
        return 'Overdue';
      default:
        return 'Pending';
    }
  };

  const completedVaccines = vaccineRecords.filter(v => v.status === 'completed').length;
  const totalVaccines = vaccineRecords.length;
  const completionPercentage = (completedVaccines / totalVaccines) * 100;

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4 flex items-center justify-between">
        <div className="flex items-center">
          <Button variant="ghost" onClick={() => onNavigate('dashboard')} className="p-0 mr-4">
            <ChevronLeft className="w-6 h-6" />
          </Button>
          <h1 className="text-xl font-bold text-gray-900">Vaccine Passport</h1>
        </div>
        <Button variant="ghost" size="sm">
          <Share className="w-5 h-5" />
        </Button>
      </div>

      <div className="px-6 py-6 space-y-6">
        {/* Pet Profile Card */}
        <Card className="bg-gradient-to-r from-blue-500 to-purple-500 text-white">
          <CardContent className="p-6">
            <div className="flex items-center space-x-4">
              <div className="w-16 h-16 bg-white/20 rounded-full flex items-center justify-center">
                <span className="text-2xl">🐕</span>
              </div>
              <div className="flex-1">
                <h3 className="text-xl font-bold">Luna</h3>
                <p className="text-blue-100">Golden Retriever • ID: PET001234</p>
                <p className="text-blue-100 text-sm">Born: January 15, 2022</p>
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Vaccination Progress */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Vaccination Progress</span>
              <span className="text-sm font-normal">{completedVaccines}/{totalVaccines}</span>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Progress value={completionPercentage} className="mb-4" />
            <div className="flex justify-between text-sm text-gray-600">
              <span>{Math.round(completionPercentage)}% complete</span>
              <span>Next due in 3 days</span>
            </div>
          </CardContent>
        </Card>

        {/* Upcoming Reminder */}
        <Card className="bg-gradient-to-r from-yellow-100 to-orange-100 border-yellow-200">
          <CardContent className="p-4">
            <div className="flex items-center">
              <Bell className="w-6 h-6 text-orange-500 mr-3" />
              <div className="flex-1">
                <h3 className="font-semibold text-gray-900">Vaccine Reminder</h3>
                <p className="text-sm text-gray-600">Bordetella vaccine due in 3 days</p>
              </div>
              <Button 
                size="sm" 
                onClick={() => onNavigate('booking')}
                className="bg-gradient-to-r from-orange-500 to-pink-500 text-white"
              >
                Book Now
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Vaccine Records */}
        <Card>
          <CardHeader>
            <CardTitle>Vaccination Records</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {vaccineRecords.map((vaccine) => (
              <div key={vaccine.id} className="border rounded-lg p-4">
                <div className="flex items-start justify-between mb-2">
                  <div className="flex-1">
                    <h3 className="font-semibold text-gray-900">{vaccine.name}</h3>
                    {vaccine.clinic && (
                      <p className="text-sm text-gray-600">{vaccine.clinic}</p>
                    )}
                  </div>
                  <Badge className={`${getStatusColor(vaccine.status)} text-white`}>
                    {getStatusText(vaccine.status)}
                  </Badge>
                </div>
                
                <div className="space-y-1 text-sm text-gray-600">
                  {vaccine.date && (
                    <div className="flex items-center">
                      <Calendar className="w-4 h-4 mr-2" />
                      <span>Given: {new Date(vaccine.date).toLocaleDateString('id-ID')}</span>
                    </div>
                  )}
                  <div className="flex items-center">
                    <Calendar className="w-4 h-4 mr-2" />
                    <span>Next due: {new Date(vaccine.nextDue).toLocaleDateString('id-ID')}</span>
                  </div>
                  {vaccine.batch && (
                    <p className="text-xs text-gray-500">Batch: {vaccine.batch}</p>
                  )}
                </div>

                {vaccine.status === 'overdue' && (
                  <Button 
                    size="sm" 
                    className="w-full mt-3 bg-red-500 hover:bg-red-600 text-white"
                    onClick={() => onNavigate('booking')}
                  >
                    Schedule Urgent Appointment
                  </Button>
                )}

                {vaccine.status === 'due-soon' && (
                  <Button 
                    size="sm" 
                    variant="outline" 
                    className="w-full mt-3"
                    onClick={() => onNavigate('booking')}
                  >
                    Schedule Appointment
                  </Button>
                )}
              </div>
            ))}
          </CardContent>
        </Card>

        {/* Health Certificate */}
        <Card className="bg-gradient-to-r from-green-100 to-emerald-100">
          <CardContent className="p-4">
            <div className="text-center">
              <div className="w-12 h-12 bg-green-500 rounded-full flex items-center justify-center mx-auto mb-3">
                <span className="text-white text-xl">✓</span>
              </div>
              <h3 className="font-semibold text-gray-900 mb-1">Health Certificate Valid</h3>
              <p className="text-sm text-gray-600 mb-3">Valid until February 20, 2025</p>
              <Button size="sm" variant="outline" className="text-green-600 border-green-300">
                Download PDF
              </Button>
            </div>
          </CardContent>
        </Card>

        {/* Share Options */}
        <Card>
          <CardHeader>
            <CardTitle>Share Vaccination Status</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button variant="outline" className="h-12">
                <span className="text-green-600 mr-2">📱</span>
                WhatsApp
              </Button>
              <Button variant="outline" className="h-12">
                <span className="text-pink-600 mr-2">📷</span>
                Instagram
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default VaccinePassport;
