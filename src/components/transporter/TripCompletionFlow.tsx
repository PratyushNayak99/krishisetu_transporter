import React, { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft, 
  QrCode, 
  Package, 
  CheckCircle,
  MapPin,
  Navigation,
  Calendar,
  Users,
  Scale,
  RefreshCw
} from "lucide-react";

interface ManifestEntry {
  id: string;
  farmerName: string;
  farmerId: string;
  cropType: string;
  quantity: number;
  unit: string;
  qrCode: string;
  scannedAt: string;
}

interface Trip {
  id: string;
  pickupLocation: string;
  destination: string;
  date: string;
  status: "active" | "completed" | "paid";
  manifestEntries: ManifestEntry[];
  totalQuantity: number;
  tripQrCode?: string;
}

interface TripCompletionFlowProps {
  trip: Trip | null;
  language: "odia" | "english";
  onConfirm: () => void;
  onBack: () => void;
}

const translations = {
  odia: {
    title: "ଯାତ୍ରା ସମାପ୍ତି",
    deliveryConfirmation: "ଡେଲିଭରୀ ନିଶ୍ଚିତକରଣ",
    tripQrCode: "ଯାତ୍ରା QR କୋଡ୍",
    presentToMandi: "ମଣ୍ଡି ଅଧିକାରୀଙ୍କ ନିକଟରେ ଏହି QR କୋଡ୍ ଦେଖାନ୍ତୁ",
    tripSummary: "ଯାତ୍ରା ସାରାଂଶ",
    confirmAndEnd: "ନିଶ୍ଚିତ କରନ୍ତୁ ଏବଂ ଯାତ୍ରା ସମାପ୍ତ କରନ୍ତୁ",
    totalPickups: "ମୋଟ ପିକଅପ୍",
    totalWeight: "ମୋଟ ଓଜନ",
    quintals: "କ୍ୱିଣ୍ଟାଲ",
    route: "ମାର୍ଗ",
    date: "ତାରିଖ",
    farmers: "କୃଷକ",
    waitingForConfirmation: "ନିଶ୍ଚିତକରଣ ଅପେକ୍ଷାରେ...",
    blockchainUpdate: "ବ୍ଲକଚେନ୍ ଅପଡେଟ୍ ହେଉଛି",
    rice: "ଚାଉଳ",
    millet: "ମାଣ୍ଡିଆ",
    corn: "ମକା",
    wheat: "ଗହମ"
  },
  english: {
    title: "Trip Completion",
    deliveryConfirmation: "Delivery Confirmation",
    tripQrCode: "Trip QR Code",
    presentToMandi: "Present this QR code to the mandi official",
    tripSummary: "Trip Summary",
    confirmAndEnd: "Confirm & End Trip",
    totalPickups: "Total Pickups",
    totalWeight: "Total Weight",
    quintals: "Quintals", 
    route: "Route",
    date: "Date",
    farmers: "Farmers",
    waitingForConfirmation: "Waiting for confirmation...",
    blockchainUpdate: "Updating blockchain records",
    rice: "Rice",
    millet: "Millet",
    corn: "Corn",
    wheat: "Wheat"
  }
};

const cropTranslations = {
  odia: {
    rice: "ଚାଉଳ",
    millet: "ମାଣ୍ଡିଆ",
    corn: "ମକା",
    wheat: "ଗହମ"
  },
  english: {
    rice: "Rice",
    millet: "Millet", 
    corn: "Corn",
    wheat: "Wheat"
  }
};

const cropIcons = {
  rice: "🌾",
  millet: "🌾",
  corn: "🌽", 
  wheat: "🌾"
};

export default function TripCompletionFlow({
  trip,
  language,
  onConfirm,
  onBack
}: TripCompletionFlowProps) {
  const t = translations[language];
  const cropT = cropTranslations[language];
  const [isProcessing, setIsProcessing] = useState(false);

  if (!trip) {
    return (
      <div className="h-full bg-gray-50 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <Package size={48} className="mx-auto mb-4" />
          <p>No trip data found</p>
          <Button onClick={onBack} className="mt-4">Go Back</Button>
        </div>
      </div>
    );
  }

  const handleConfirm = () => {
    setIsProcessing(true);
    
    // Simulate blockchain processing
    setTimeout(() => {
      onConfirm();
      setIsProcessing(false);
    }, 3000);
  };

  return (
    <div className="h-full flex flex-col" style={{ backgroundColor: '#f0f4f8' }}>
      {/* Header */}
      <div className="bg-blue-600 text-white p-4 pt-12">
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-blue-700 p-2"
            onClick={onBack}
            disabled={isProcessing}
          >
            <ArrowLeft size={20} />
          </Button>
          <h1 className="text-lg">{t.title}</h1>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-6 overflow-y-auto">
        {/* Trip QR Code */}
        <Card className="p-6 text-center bg-white">
          <h3 className="flex items-center justify-center gap-2 mb-4 text-blue-600">
            <QrCode size={24} />
            {t.tripQrCode}
          </h3>
          
          {/* Large QR Code Display */}
          <div className="w-48 h-48 mx-auto mb-4 bg-gray-100 border-2 border-dashed border-gray-300 rounded-lg flex items-center justify-center">
            <div className="text-center text-gray-500">
              <QrCode size={64} className="mx-auto mb-2" />
              <div className="text-sm">{trip.tripQrCode}</div>
            </div>
          </div>
          
          <p className="text-sm text-gray-600 mb-4">{t.presentToMandi}</p>
          
          <Badge variant="outline" className="text-blue-600 border-blue-200">
            Trip ID: {trip.id}
          </Badge>
        </Card>

        {/* Trip Summary */}
        <Card className="p-4 bg-white">
          <h3 className="flex items-center gap-2 mb-4 text-gray-800">
            <Package size={20} className="text-blue-600" />
            {t.tripSummary}
          </h3>
          
          {/* Summary Stats */}
          <div className="grid grid-cols-2 gap-4 mb-4">
            <div className="text-center p-3 rounded-lg" style={{ backgroundColor: '#cfe6ff' }}>
              <div className="text-2xl text-blue-600 mb-1">{trip.manifestEntries.length}</div>
              <div className="text-sm text-gray-600">{t.totalPickups}</div>
            </div>
            <div className="text-center p-3 rounded-lg" style={{ backgroundColor: '#e6ffe6' }}>
              <div className="text-2xl text-green-600 mb-1">{trip.totalQuantity}</div>
              <div className="text-sm text-gray-600">{t.quintals}</div>
            </div>
          </div>
          
          {/* Trip Details */}
          <div className="space-y-3 text-sm">
            <div className="flex items-center justify-between">
              <span className="text-gray-600">{t.route}:</span>
              <span className="flex items-center gap-2">
                <MapPin size={14} className="text-gray-400" />
                {trip.pickupLocation} → {trip.destination}
              </span>
            </div>
            
            <div className="flex items-center justify-between">
              <span className="text-gray-600">{t.date}:</span>
              <span className="flex items-center gap-2">
                <Calendar size={14} className="text-gray-400" />
                {new Date(trip.date).toLocaleDateString()}
              </span>
            </div>
          </div>
        </Card>

        {/* Farmer List */}
        <Card className="p-4 bg-white">
          <h3 className="flex items-center gap-2 mb-4 text-gray-800">
            <Users size={20} className="text-blue-600" />
            {t.farmers} ({trip.manifestEntries.length})
          </h3>
          
          <div className="space-y-3">
            {trip.manifestEntries.map((entry, index) => (
              <div key={entry.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center text-sm">
                    {index + 1}
                  </div>
                  <div>
                    <div className="flex items-center gap-2 mb-1">
                      <span className="text-lg">{cropIcons[entry.cropType as keyof typeof cropIcons]}</span>
                      <span className="text-sm">{entry.farmerName}</span>
                    </div>
                    <div className="text-xs text-gray-600">
                      {cropT[entry.cropType as keyof typeof cropT]}
                    </div>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-blue-600">{entry.quantity}</div>
                  <div className="text-xs text-gray-500">{t.quintals}</div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Confirm Button */}
      <div className="p-4 bg-white border-t">
        <Button
          onClick={handleConfirm}
          disabled={isProcessing}
          className="w-full h-14 bg-green-600 hover:bg-green-700 text-white text-lg gap-3"
        >
          {isProcessing ? (
            <>
              <RefreshCw size={24} className="animate-spin" />
              {t.blockchainUpdate}
            </>
          ) : (
            <>
              <CheckCircle size={24} />
              {t.confirmAndEnd}
            </>
          )}
        </Button>
        
        {isProcessing && (
          <p className="text-center text-sm text-gray-500 mt-2">
            {t.waitingForConfirmation}
          </p>
        )}
      </div>
    </div>
  );
}