
import React, { useState } from 'react';
import { ChevronRight, Heart, Camera } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Checkbox } from '@/components/ui/checkbox';

interface OnboardingFlowProps {
  onComplete: () => void;
}

const OnboardingFlow: React.FC<OnboardingFlowProps> = ({ onComplete }) => {
  const [step, setStep] = useState(1);
  const [petData, setPetData] = useState({
    name: '',
    breed: '',
    gender: '',
    sterilized: false,
    pedigree: false,
    birthDate: '',
    weight: '',
    allergies: '',
    dietaryPrefs: '',
    favoriteVet: '',
    favoriteGroomer: ''
  });

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    } else {
      onComplete();
    }
  };

  const handleInputChange = (field: string, value: any) => {
    setPetData(prev => ({ ...prev, [field]: value }));
  };

  const renderStep = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-orange-400 to-pink-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Heart className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Let's meet your furry friend!</h2>
              <p className="text-gray-600">Tell us about your pet so we can provide the best care</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="petName" className="text-base font-medium">Pet Name *</Label>
                <Input
                  id="petName"
                  placeholder="e.g., Buddy, Luna, Milo"
                  value={petData.name}
                  onChange={(e) => handleInputChange('name', e.target.value)}
                  className="mt-1 text-lg py-3"
                />
              </div>

              <div>
                <Label htmlFor="breed" className="text-base font-medium">Breed *</Label>
                <Select onValueChange={(value) => handleInputChange('breed', value)}>
                  <SelectTrigger className="text-lg py-3">
                    <SelectValue placeholder="Select breed" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="golden-retriever">Golden Retriever</SelectItem>
                    <SelectItem value="labrador">Labrador</SelectItem>
                    <SelectItem value="persian-cat">Persian Cat</SelectItem>
                    <SelectItem value="maine-coon">Maine Coon</SelectItem>
                    <SelectItem value="shih-tzu">Shih Tzu</SelectItem>
                    <SelectItem value="pomeranian">Pomeranian</SelectItem>
                    <SelectItem value="bengal-cat">Bengal Cat</SelectItem>
                    <SelectItem value="mixed">Mixed Breed</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="gender" className="text-base font-medium">Gender *</Label>
                  <Select onValueChange={(value) => handleInputChange('gender', value)}>
                    <SelectTrigger className="text-lg py-3">
                      <SelectValue placeholder="Select" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="male">Male</SelectItem>
                      <SelectItem value="female">Female</SelectItem>
                    </SelectContent>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="birthDate" className="text-base font-medium">Birth Date</Label>
                  <Input
                    id="birthDate"
                    type="date"
                    value={petData.birthDate}
                    onChange={(e) => handleInputChange('birthDate', e.target.value)}
                    className="text-lg py-3"
                  />
                </div>
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Health & Care Details</h2>
              <p className="text-gray-600">Help us provide personalized care recommendations</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="weight" className="text-base font-medium">Current Weight (kg)</Label>
                <Input
                  id="weight"
                  placeholder="e.g., 15.5"
                  value={petData.weight}
                  onChange={(e) => handleInputChange('weight', e.target.value)}
                  className="text-lg py-3"
                />
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="sterilized"
                  checked={petData.sterilized}
                  onCheckedChange={(checked) => handleInputChange('sterilized', checked)}
                />
                <Label htmlFor="sterilized" className="text-base font-medium">Sterilized/Neutered</Label>
              </div>

              <div className="flex items-center space-x-3">
                <Checkbox
                  id="pedigree"
                  checked={petData.pedigree}
                  onCheckedChange={(checked) => handleInputChange('pedigree', checked)}
                />
                <Label htmlFor="pedigree" className="text-base font-medium">Has Pedigree Certificate (Stambum)</Label>
              </div>

              <div>
                <Label htmlFor="allergies" className="text-base font-medium">Known Allergies</Label>
                <Input
                  id="allergies"
                  placeholder="e.g., chicken, dairy, pollen"
                  value={petData.allergies}
                  onChange={(e) => handleInputChange('allergies', e.target.value)}
                  className="text-lg py-3"
                />
              </div>

              <div>
                <Label htmlFor="dietary" className="text-base font-medium">Dietary Preferences</Label>
                <Input
                  id="dietary"
                  placeholder="e.g., grain-free, raw diet, premium kibble"
                  value={petData.dietaryPrefs}
                  onChange={(e) => handleInputChange('dietaryPrefs', e.target.value)}
                  className="text-lg py-3"
                />
              </div>
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Favorite Providers</h2>
              <p className="text-gray-600">Who do you usually trust with your pet's care?</p>
            </div>

            <div className="space-y-4">
              <div>
                <Label htmlFor="favoriteVet" className="text-base font-medium">Favorite Veterinary Clinic</Label>
                <Select onValueChange={(value) => handleInputChange('favoriteVet', value)}>
                  <SelectTrigger className="text-lg py-3">
                    <SelectValue placeholder="Select or skip" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="petcare-plus">PetCare Plus Jakarta</SelectItem>
                    <SelectItem value="animal-hospital">Jakarta Animal Hospital</SelectItem>
                    <SelectItem value="bali-vet">Bali Veterinary Clinic</SelectItem>
                    <SelectItem value="pet-wellness">Pet Wellness Center</SelectItem>
                    <SelectItem value="none">I don't have a preference</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div>
                <Label htmlFor="favoriteGroomer" className="text-base font-medium">Favorite Grooming Service</Label>
                <Select onValueChange={(value) => handleInputChange('favoriteGroomer', value)}>
                  <SelectTrigger className="text-lg py-3">
                    <SelectValue placeholder="Select or skip" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="pawsome-grooming">Pawsome Grooming Jakarta</SelectItem>
                    <SelectItem value="pet-spa">Pet Spa Premium</SelectItem>
                    <SelectItem value="fluffy-cuts">Fluffy Cuts Salon</SelectItem>
                    <SelectItem value="bali-pet-care">Bali Pet Care & Grooming</SelectItem>
                    <SelectItem value="none">I don't have a preference</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="bg-gradient-to-r from-orange-100 to-pink-100 p-4 rounded-xl">
                <h3 className="font-semibold text-gray-900 mb-2">🎉 Welcome to PetPass Premium!</h3>
                <p className="text-sm text-gray-700">You'll get 30 days free trial with priority booking, 15% discounts, and exclusive PetPoints rewards!</p>
              </div>
            </div>
          </div>
        );

      case 4:
        return (
          <div className="space-y-6">
            <div className="text-center mb-8">
              <div className="w-24 h-24 bg-gradient-to-br from-green-400 to-blue-400 rounded-full mx-auto mb-4 flex items-center justify-center">
                <Camera className="w-12 h-12 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">Add a Photo</h2>
              <p className="text-gray-600">Help providers recognize your pet easily</p>
            </div>

            <div className="text-center">
              <div className="w-48 h-48 bg-gray-100 rounded-2xl mx-auto border-2 border-dashed border-gray-300 flex items-center justify-center">
                <div className="text-center">
                  <Camera className="w-12 h-12 text-gray-400 mx-auto mb-2" />
                  <p className="text-gray-500">Tap to add photo</p>
                </div>
              </div>
            </div>

            <div className="bg-gradient-to-r from-yellow-100 to-orange-100 p-4 rounded-xl">
              <h3 className="font-semibold text-gray-900 mb-2">✨ All Set!</h3>
              <p className="text-sm text-gray-700">Your pet profile is ready. You can always update these details later in settings.</p>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-orange-50 via-amber-50 to-yellow-50 px-4 py-8">
      <div className="max-w-md mx-auto">
        {/* Progress indicator */}
        <div className="flex justify-between mb-8">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className={`w-3 h-3 rounded-full ${
                i <= step ? 'bg-gradient-to-r from-orange-400 to-pink-400' : 'bg-gray-200'
              } transition-all duration-300`}
            />
          ))}
        </div>

        {renderStep()}

        <div className="mt-8 space-y-3">
          <Button
            onClick={handleNext}
            className="w-full bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 text-white py-3 text-lg font-medium rounded-xl"
            disabled={step === 1 && (!petData.name || !petData.breed || !petData.gender)}
          >
            {step === 4 ? 'Complete Setup' : 'Continue'}
            <ChevronRight className="w-5 h-5 ml-2" />
          </Button>
          
          {step > 1 && (
            <Button
              variant="outline"
              onClick={() => setStep(step - 1)}
              className="w-full py-3 text-lg font-medium rounded-xl"
            >
              Back
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default OnboardingFlow;
