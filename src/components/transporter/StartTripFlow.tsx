import React, { useState } from "react";
import { Button } from "../ui/button";
import { Input } from "../ui/input";
import { Label } from "../ui/label";
import { Card } from "../ui/card";
import { ArrowLeft, MapPin, Navigation, Calendar } from "lucide-react";

interface StartTripFlowProps {
  language: "odia" | "english";
  onComplete: (tripDetails: { pickupLocation: string; destination: string }) => void;
  onBack: () => void;
}

const translations = {
  odia: {
    title: "ନୂତନ ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ",
    pickupLocation: "ପିକଅପ୍ ସ୍ଥାନ (ଗାଁ)",
    destination: "ଗନ୍ତବ୍ୟ ସ୍ଥାନ (ମଣ୍ଡି)",
    date: "ତାରିଖ",
    today: "ଆଜି",
    createTrip: "ଯାତ୍ରା ମାନିଫେଷ୍ଟ ତିଆରି କରନ୍ତୁ",
    enterPickup: "ପିକଅପ୍ ଗାଁର ନାମ ଲେଖନ୍ତୁ",
    enterDestination: "ମଣ୍ଡିର ନାମ ଲେଖନ୍ତୁ",
    suggestions: "ପରାମର୍ଶ"
  },
  english: {
    title: "Start New Trip",
    pickupLocation: "Pickup Location (Village)",
    destination: "Destination (Mandi)",
    date: "Date",
    today: "Today",
    createTrip: "Create Trip Manifest",
    enterPickup: "Enter village or area name",
    enterDestination: "Enter mandi name",
    suggestions: "Suggestions"
  }
};

const commonPickupLocations = [
  "Khordha Villages",
  "Puri District",
  "Cuttack Rural",
  "Ganjam Villages",
  "Nayagarh Area"
];

const commonDestinations = [
  "Bhubaneswar Mandi",
  "Cuttack Mandi", 
  "Puri Mandi",
  "Berhampur Mandi",
  "Sambalpur Mandi"
];

export default function StartTripFlow({
  language,
  onComplete,
  onBack
}: StartTripFlowProps) {
  const t = translations[language];
  const [pickupLocation, setPickupLocation] = useState("");
  const [destination, setDestination] = useState("");
  const [showPickupSuggestions, setShowPickupSuggestions] = useState(false);
  const [showDestinationSuggestions, setShowDestinationSuggestions] = useState(false);

  const handleSubmit = () => {
    if (pickupLocation.trim() && destination.trim()) {
      onComplete({
        pickupLocation: pickupLocation.trim(),
        destination: destination.trim()
      });
    }
  };

  const isValid = pickupLocation.trim().length > 0 && destination.trim().length > 0;

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: '#f0f4f8' }}>
      {/* Header */}
      <div className="bg-green-600 text-white p-4 pt-12">
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-green-700 p-2"
            onClick={onBack}
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-lg">{t.title}</h1>
        </div>
      </div>

      <div className="flex-1 p-4">
        <Card className="p-6 space-y-6 bg-white">
          {/* Date Display */}
          <div className="flex items-center gap-3 p-3 rounded-lg" style={{ backgroundColor: '#e6ffe6' }}>
            <Calendar className="text-green-600" size={20} />
            <div>
              <Label className="text-sm text-gray-600">{t.date}</Label>
              <div className="text-green-700">
                {new Date().toLocaleDateString()} ({t.today})
              </div>
            </div>
          </div>

          {/* Pickup Location */}
          <div className="space-y-2">
            <Label htmlFor="pickup" className="flex items-center gap-2">
              <MapPin className="text-green-600" size={16} />
              {t.pickupLocation}
            </Label>
            <Input
              id="pickup"
              value={pickupLocation}
              onChange={(e) => setPickupLocation(e.target.value)}
              onFocus={() => setShowPickupSuggestions(true)}
              onBlur={() => setTimeout(() => setShowPickupSuggestions(false), 200)}
              placeholder={t.enterPickup}
              className="h-12 text-lg"
            />
            
            {showPickupSuggestions && (
              <div className="border rounded-lg bg-white shadow-sm">
                <div className="p-2 text-xs text-gray-500" style={{ backgroundColor: '#f0f4f8' }}>{t.suggestions}</div>
                {commonPickupLocations
                  .filter(location => 
                    location.toLowerCase().includes(pickupLocation.toLowerCase()) ||
                    pickupLocation === ""
                  )
                  .map((location) => (
                    <button
                      key={location}
                      className="w-full text-left p-3 hover:bg-gray-50 border-t first:border-t-0"
                      onClick={() => {
                        setPickupLocation(location);
                        setShowPickupSuggestions(false);
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <MapPin size={14} className="text-gray-400" />
                        {location}
                      </div>
                    </button>
                  ))
                }
              </div>
            )}
          </div>

          {/* Destination */}
          <div className="space-y-2">
            <Label htmlFor="destination" className="flex items-center gap-2">
              <Navigation className="text-green-600" size={16} />
              {t.destination}
            </Label>
            <Input
              id="destination"
              value={destination}
              onChange={(e) => setDestination(e.target.value)}
              onFocus={() => setShowDestinationSuggestions(true)}
              onBlur={() => setTimeout(() => setShowDestinationSuggestions(false), 200)}
              placeholder={t.enterDestination}
              className="h-12 text-lg"
            />
            
            {showDestinationSuggestions && (
              <div className="border rounded-lg bg-white shadow-sm">
                <div className="p-2 text-xs text-gray-500" style={{ backgroundColor: '#f0f4f8' }}>{t.suggestions}</div>
                {commonDestinations
                  .filter(dest => 
                    dest.toLowerCase().includes(destination.toLowerCase()) ||
                    destination === ""
                  )
                  .map((dest) => (
                    <button
                      key={dest}
                      className="w-full text-left p-3 hover:bg-gray-50 border-t first:border-t-0"
                      onClick={() => {
                        setDestination(dest);
                        setShowDestinationSuggestions(false);
                      }}
                    >
                      <div className="flex items-center gap-2">
                        <Navigation size={14} className="text-gray-400" />
                        {dest}
                      </div>
                    </button>
                  ))
                }
              </div>
            )}
          </div>

          {/* Route Preview */}
          {pickupLocation && destination && (
            <div className="p-4 rounded-lg" style={{ backgroundColor: '#cfe6ff' }}>
              <div className="flex items-center justify-between">
                <span className="text-blue-700">{pickupLocation}</span>
                <div className="flex-1 border-t border-dashed border-blue-300 mx-3"></div>
                <span className="text-blue-700">{destination}</span>
              </div>
            </div>
          )}
        </Card>

        {/* Create Trip Button */}
        <div className="mt-6">
          <Button
            onClick={handleSubmit}
            disabled={!isValid}
            className="w-full h-14 bg-green-600 hover:bg-green-700 text-white text-lg"
          >
            {t.createTrip}
          </Button>
        </div>
      </div>
    </div>
  );
}