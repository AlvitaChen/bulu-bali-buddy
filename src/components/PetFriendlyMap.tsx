
import React, { useState } from 'react';
import { ChevronLeft, MapPin, Filter, Search, Heart, Star } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Badge } from '@/components/ui/badge';

interface PetFriendlyMapProps {
  onNavigate: (page: string) => void;
}

const PetFriendlyMap: React.FC<PetFriendlyMapProps> = ({ onNavigate }) => {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');

  const categories = [
    { id: 'all', name: 'All', icon: '🏠' },
    { id: 'cafe', name: 'Cafés', icon: '☕' },
    { id: 'park', name: 'Parks', icon: '🌳' },
    { id: 'beach', name: 'Beaches', icon: '🏖️' },
    { id: 'hotel', name: 'Hotels', icon: '🏨' },
  ];

  const petFriendlyPlaces = [
    {
      id: 1,
      name: 'Taman Suropati',
      category: 'park',
      rating: 4.5,
      distance: '1.2 km',
      price: 'Free',
      image: 'photo-1452378174528-3090a4bba7b2',
      features: ['Dog Park', 'Water Fountain', 'Waste Bags'],
      description: 'Beautiful park in the heart of Jakarta with dedicated dog areas'
    },
    {
      id: 2,
      name: 'Kafe Anjing',
      category: 'cafe',
      rating: 4.8,
      distance: '0.8 km',
      price: 'Rp 50,000-100,000',
      image: 'photo-1582562124811-c09040d0a901',
      features: ['Pet Menu', 'Indoor Seating', 'Play Area'],
      description: 'Cozy café where pets are family members'
    },
    {
      id: 3,
      name: 'Canggu Beach',
      category: 'beach',
      rating: 4.6,
      distance: '15.3 km',
      price: 'Free',
      image: 'photo-1535268647677-300dbf3d78d1',
      features: ['Off-leash Area', 'Pet Shower', 'Shade'],
      description: 'Pet-friendly beach in Bali with designated dog areas'
    },
    {
      id: 4,
      name: 'The Pet Hotel Bali',
      category: 'hotel',
      rating: 4.9,
      distance: '12.5 km',
      price: 'Rp 800,000/night',
      image: 'photo-1485833077593-4278bba3f11f',
      features: ['Pet Spa', 'Dog Walking', 'Pet Sitting'],
      description: 'Luxury accommodation welcoming pets and their families'
    },
    {
      id: 5,
      name: 'Central Park Mall',
      category: 'mall',
      rating: 4.3,
      distance: '3.2 km',
      price: 'Free entry',
      image: 'photo-1452378174528-3090a4bba7b2',
      features: ['Pet Store', 'Indoor Walking', 'AC'],
      description: 'Shopping mall with pet-friendly policies and services'
    },
    {
      id: 6,
      name: 'Paws & Coffee',
      category: 'cafe',
      rating: 4.7,
      distance: '2.1 km',
      price: 'Rp 40,000-80,000',
      image: 'photo-1582562124811-c09040d0a901',
      features: ['Outdoor Seating', 'Pet Treats', 'Wi-Fi'],
      description: 'Trendy café with amazing coffee and pet-friendly atmosphere'
    }
  ];

  const filteredPlaces = petFriendlyPlaces.filter(place => {
    const matchesCategory = selectedCategory === 'all' || place.category === selectedCategory;
    const matchesSearch = place.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         place.description.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 pb-20">
      {/* Header */}
      <div className="bg-white shadow-sm px-6 py-4">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Button variant="ghost" onClick={() => onNavigate('dashboard')} className="p-0 mr-4">
              <ChevronLeft className="w-6 h-6" />
            </Button>
            <h1 className="text-xl font-bold text-gray-900">Pet-Friendly Places</h1>
          </div>
          <Button variant="ghost" size="sm">
            <Filter className="w-5 h-5" />
          </Button>
        </div>

        {/* Search */}
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <Input
            placeholder="Search cafés, parks, beaches..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="pl-10 py-3"
          />
        </div>
      </div>

      {/* Categories */}
      <div className="px-6 py-4">
        <div className="flex space-x-3 overflow-x-auto">
          {categories.map((category) => (
            <Button
              key={category.id}
              variant={selectedCategory === category.id ? "default" : "outline"}
              onClick={() => setSelectedCategory(category.id)}
              className={`whitespace-nowrap ${
                selectedCategory === category.id 
                  ? 'bg-gradient-to-r from-orange-500 to-pink-500 text-white' 
                  : ''
              }`}
            >
              <span className="mr-2">{category.icon}</span>
              {category.name}
            </Button>
          ))}
        </div>
      </div>

      {/* Map Placeholder */}
      <div className="mx-6 mb-6">
        <Card className="h-48 bg-gradient-to-br from-blue-100 to-green-100 border-0">
          <CardContent className="h-full flex items-center justify-center">
            <div className="text-center">
              <MapPin className="w-12 h-12 text-blue-500 mx-auto mb-2" />
              <p className="text-gray-600">Interactive map coming soon</p>
              <p className="text-sm text-gray-500">{filteredPlaces.length} places nearby</p>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Places List */}
      <div className="px-6 space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-lg font-bold text-gray-900">
            {selectedCategory === 'all' ? 'All Places' : categories.find(c => c.id === selectedCategory)?.name}
          </h2>
          <span className="text-sm text-gray-600">{filteredPlaces.length} found</span>
        </div>

        {filteredPlaces.map((place) => (
          <Card key={place.id} className="shadow-lg border-0 bg-white overflow-hidden">
            <CardContent className="p-0">
              <div className="flex">
                <div 
                  className="w-24 h-24 bg-gray-200 bg-cover bg-center flex-shrink-0"
                  style={{
                    backgroundImage: `url(https://images.unsplash.com/${place.image}?w=200&h=200&fit=crop)`
                  }}
                />
                <div className="flex-1 p-4">
                  <div className="flex items-start justify-between mb-2">
                    <div>
                      <h3 className="font-semibold text-gray-900">{place.name}</h3>
                      <div className="flex items-center space-x-2 text-sm text-gray-600">
                        <div className="flex items-center">
                          <Star className="w-4 h-4 text-yellow-500 mr-1" />
                          <span>{place.rating}</span>
                        </div>
                        <span>•</span>
                        <span>{place.distance}</span>
                        <span>•</span>
                        <span>{place.price}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      <Heart className="w-5 h-5 text-gray-400" />
                    </Button>
                  </div>
                  
                  <p className="text-sm text-gray-600 mb-2">{place.description}</p>
                  
                  <div className="flex flex-wrap gap-1">
                    {place.features.slice(0, 3).map((feature) => (
                      <Badge key={feature} variant="secondary" className="text-xs">
                        {feature}
                      </Badge>
                    ))}
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Quick Filters */}
      <div className="px-6 py-4">
        <Card className="bg-gradient-to-r from-purple-100 to-pink-100">
          <CardContent className="p-4">
            <h3 className="font-semibold text-gray-900 mb-2">💡 Pro Tip</h3>
            <p className="text-sm text-gray-700">Use PetPass Premium for exclusive access to partner locations and special discounts!</p>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default PetFriendlyMap;
