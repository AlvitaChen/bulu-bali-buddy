
import React, { useState } from 'react';
import { ChevronLeft, Heart, X, MessageSquare, MapPin, Calendar } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';

interface PlaydateMatchingProps {
  onNavigate: (page: string) => void;
}

const PlaydateMatching: React.FC<PlaydateMatchingProps> = ({ onNavigate }) => {
  const [matchingType, setMatchingType] = useState('playdate');
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const petProfiles = [
    {
      id: 1,
      name: 'Max',
      breed: 'Golden Retriever',
      age: '3 years',
      gender: 'Male',
      temperament: ['Friendly', 'Energetic', 'Social'],
      owner: 'Sarah',
      location: 'Menteng, Jakarta',
      distance: '1.2 km',
      image: 'photo-1452378174528-3090a4bba7b2',
      description: 'Max loves playing fetch and meeting new friends at the park!',
      verified: true,
      lastActive: '2 hours ago',
      photos: 3,
      interests: ['Beach walks', 'Fetch', 'Dog parks']
    },
    {
      id: 2,
      name: 'Bella',
      breed: 'Persian Cat',
      age: '2 years',
      gender: 'Female',
      temperament: ['Calm', 'Gentle', 'Affectionate'],
      owner: 'Michael',
      location: 'Kemang, Jakarta',
      distance: '2.8 km',
      image: 'photo-1582562124811-c09040d0a901',
      description: 'Bella is looking for a gentle companion for quiet playdates.',
      verified: true,
      lastActive: '1 day ago',
      photos: 5,
      interests: ['Indoor play', 'Cuddling', 'Toy mice']
    },
    {
      id: 3,
      name: 'Charlie',
      breed: 'Labrador Mix',
      age: '4 years',
      gender: 'Male',
      temperament: ['Playful', 'Loyal', 'Protective'],
      owner: 'Jessica',
      location: 'Senayan, Jakarta',
      distance: '3.5 km',
      image: 'photo-1535268647677-300dbf3d78d1',
      description: 'Charlie is great with kids and loves adventure. Looking for a hiking buddy!',
      verified: false,
      lastActive: '3 hours ago',
      photos: 4,
      interests: ['Hiking', 'Swimming', 'Training']
    },
    {
      id: 4,
      name: 'Ruby',
      breed: 'Shih Tzu',
      age: '1 year',
      gender: 'Female',
      temperament: ['Sweet', 'Curious', 'Playful'],
      owner: 'David',
      location: 'Canggu, Bali',
      distance: '5.2 km',
      image: 'photo-1485833077593-4278bba3f11f',
      description: 'Ruby is a young pup eager to make friends and learn social skills.',
      verified: true,
      lastActive: '30 minutes ago',
      photos: 6,
      interests: ['Puppy classes', 'Short walks', 'Treats']
    }
  ];

  const currentPet = petProfiles[currentCardIndex];

  const handleLike = () => {
    console.log(`Liked ${currentPet.name}`);
    nextCard();
  };

  const handlePass = () => {
    console.log(`Passed ${currentPet.name}`);
    nextCard();
  };

  const nextCard = () => {
    if (currentCardIndex < petProfiles.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
    } else {
      setCurrentCardIndex(0); // Loop back to beginning
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <Button variant="ghost" onClick={() => onNavigate('dashboard')} className="p-0 mr-4">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-xl font-bold text-gray-900">Pet Matching</h1>
          </div>
        </div>
      </div>

      {/* Matching Type Selector */}
      <div className="px-6 py-4">
        <Select value={matchingType} onValueChange={setMatchingType}>
          <SelectTrigger>
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            <SelectItem value="playdate">🎾 Playdate Matching</SelectItem>
            <SelectItem value="mating">💕 Breeding/Mating</SelectItem>
            <SelectItem value="training">🎓 Training Partners</SelectItem>
          </SelectContent>
        </Select>
      </div>

      {/* Pet Card */}
      <div className="px-6 pb-6">
        {currentPet && (
          <Card className="max-w-sm mx-auto shadow-2xl border-0 overflow-hidden bg-white">
            <div className="relative">
              <div 
                className="h-96 bg-gray-200 bg-cover bg-center relative"
                style={{
                  backgroundImage: `url(https://images.unsplash.com/${currentPet.image}?w=400&h=600&fit=crop)`
                }}
              >
                {/* Photo indicators */}
                <div className="absolute top-4 left-4 right-4 flex space-x-1">
                  {Array.from({ length: currentPet.photos }).map((_, i) => (
                    <div key={i} className="flex-1 h-1 bg-white/50 rounded-full">
                      <div className={`h-full bg-white rounded-full ${i === 0 ? 'w-full' : 'w-0'}`} />
                    </div>
                  ))}
                </div>

                {/* Verification badge */}
                {currentPet.verified && (
                  <div className="absolute top-4 right-4">
                    <Badge className="bg-green-500 text-white">✓ Verified</Badge>
                  </div>
                )}

                {/* Distance */}
                <div className="absolute bottom-4 right-4">
                  <Badge className="bg-black/50 text-white">
                    <MapPin className="w-3 h-3 mr-1" />
                    {currentPet.distance}
                  </Badge>
                </div>
              </div>
              
              <CardContent className="p-6">
                <div className="mb-4">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-2xl font-bold text-gray-900">{currentPet.name}</h3>
                    <span className="text-lg text-gray-600">{currentPet.age}</span>
                  </div>
                  <p className="text-gray-600">{currentPet.breed} • {currentPet.gender}</p>
                  <p className="text-sm text-gray-500">Owner: {currentPet.owner} • {currentPet.location}</p>
                  <p className="text-xs text-gray-400">Active {currentPet.lastActive}</p>
                </div>

                <p className="text-gray-700 mb-4">{currentPet.description}</p>

                {/* Temperament */}
                <div className="mb-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Temperament</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentPet.temperament.map((trait) => (
                      <Badge key={trait} variant="outline" className="text-xs">
                        {trait}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Interests */}
                <div className="mb-6">
                  <h4 className="font-semibold text-gray-900 mb-2">Interests</h4>
                  <div className="flex flex-wrap gap-2">
                    {currentPet.interests.map((interest) => (
                      <Badge key={interest} variant="secondary" className="text-xs">
                        {interest}
                      </Badge>
                    ))}
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex justify-center space-x-4">
                  <Button
                    onClick={handlePass}
                    size="lg"
                    className="w-16 h-16 rounded-full bg-gray-100 hover:bg-gray-200 text-gray-600"
                  >
                    <X className="w-8 h-8" />
                  </Button>
                  
                  <Button
                    size="lg"
                    className="w-16 h-16 rounded-full bg-blue-500 hover:bg-blue-600 text-white"
                  >
                    <MessageSquare className="w-8 h-8" />
                  </Button>
                  
                  <Button
                    onClick={handleLike}
                    size="lg"
                    className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-red-500 hover:from-pink-600 hover:to-red-600 text-white"
                  >
                    <Heart className="w-8 h-8" />
                  </Button>
                </div>
              </CardContent>
            </div>
          </Card>
        )}
      </div>

      {/* Bottom Info */}
      <div className="px-6">
        <Card className="bg-gradient-to-r from-purple-100 to-pink-100">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-gray-900">Premium Feature</h3>
                <p className="text-sm text-gray-600">Unlimited likes & super likes</p>
              </div>
              <Button size="sm" className="bg-gradient-to-r from-purple-500 to-pink-500 text-white">
                Upgrade
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Matches Section */}
      <div className="px-6 py-6">
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center justify-between">
              <span>Recent Matches</span>
              <Badge variant="secondary">3 new</Badge>
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex space-x-3 overflow-x-auto">
              {petProfiles.slice(0, 3).map((pet) => (
                <div key={pet.id} className="flex-shrink-0">
                  <div 
                    className="w-16 h-16 bg-gray-200 rounded-full bg-cover bg-center border-2 border-pink-300"
                    style={{
                      backgroundImage: `url(https://images.unsplash.com/${pet.image}?w=100&h=100&fit=crop)`
                    }}
                  />
                  <p className="text-xs text-center mt-1 text-gray-600">{pet.name}</p>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PlaydateMatching;
