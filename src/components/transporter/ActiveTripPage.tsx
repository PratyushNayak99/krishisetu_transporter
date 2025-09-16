import React, { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  ArrowLeft, 
  QrCode, 
  Package, 
  Scale,
  MapPin,
  Navigation,
  CheckCircle,
  Camera,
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

interface ActiveTripPageProps {
  trip: Trip | null;
  language: "odia" | "english";
  onAddToManifest: (entry: Omit<ManifestEntry, "id" | "scannedAt">) => void;
  onCompleteTrip: () => void;
  onBack: () => void;
  onNavigateToQRScanner: () => void;
}

const translations = {
  odia: {
    title: "ସକ୍ରିୟ ଯାତ୍ରା ମାନିଫେଷ୍ଟ",
    scanQrCode: "କୃଷକଙ୍କ QR କୋଡ୍ ସ୍କାନ୍ କରନ୍ତୁ",
    totalPickups: "ମୋଟ ପିକଅପ୍",
    totalWeight: "ମୋଟ ଓଜନ",
    quintals: "କ୍ୱିଣ୍ଟାଲ",
    completeTrip: "ମଣ୍ଡିରେ ଯାତ୍ରା ସମାପ୍ତ କରନ୍ତୁ",
    manifest: "ମାନିଫେଷ୍ଟ ତାଲିକା",
    farmer: "କୃଷକ",
    scannedAt: "ସ୍କାନ୍ ସମୟ",
    route: "ମାର୍ଗ",
    scanning: "ସ୍କାନିଂ...",
    rice: "ଚାଉଳ",
    millet: "ମାଣ୍ଡିଆ", 
    corn: "ମକା",
    wheat: "ଗହମ"
  },
  english: {
    title: "Active Trip Manifest",
    scanQrCode: "Scan Farmer's QR Code",
    totalPickups: "Total Pickups",
    totalWeight: "Total Weight",
    quintals: "Quintals",
    completeTrip: "Complete Trip at Mandi",
    manifest: "Manifest List",
    farmer: "Farmer",
    scannedAt: "Scanned at",
    route: "Route",
    scanning: "Scanning...",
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

export default function ActiveTripPage({
  trip,
  language,
  onAddToManifest,
  onCompleteTrip,
  onBack,
  onNavigateToQRScanner
}: ActiveTripPageProps) {
  const t = translations[language];
  const cropT = cropTranslations[language];
  const [isScanning, setIsScanning] = useState(false);

  if (!trip) {
    return (
      <div className="h-full bg-gray-50 flex items-center justify-center">
        <div className="text-center text-gray-500">
          <Package size={48} className="mx-auto mb-4" />
          <p>No active trip found</p>
          <Button onClick={onBack} className="mt-4">Go Back</Button>
        </div>
      </div>
    );
  }

  // Mock QR scanning function for demo
  const handleQRScan = () => {
    setIsScanning(true);
    
    // Simulate QR scan delay
    setTimeout(() => {
      const mockFarmers = [
        { name: "Ravi Kumar", id: "F001", crop: "rice", quantity: 8 },
        { name: "Sunita Devi", id: "F002", crop: "millet", quantity: 5 },
        { name: "Mohan Sahu", id: "F003", crop: "corn", quantity: 12 },
        { name: "Priya Patel", id: "F004", crop: "wheat", quantity: 7 }
      ];
      
      const randomFarmer = mockFarmers[Math.floor(Math.random() * mockFarmers.length)];
      
      onAddToManifest({
        farmerName: randomFarmer.name,
        farmerId: randomFarmer.id,
        cropType: randomFarmer.crop,
        quantity: randomFarmer.quantity,
        unit: "quintals",
        qrCode: `QR_${randomFarmer.id}_${Date.now()}`
      });
      
      setIsScanning(false);
    }, 2000);
  };

  const formatTime = (dateString: string) => {
    return new Date(dateString).toLocaleTimeString('en-IN', {
      hour: '2-digit',
      minute: '2-digit'
    });
  };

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
        
        {/* Route Info */}
        <div className="flex items-center justify-between text-sm mb-2">
          <div className="flex items-center gap-2">
            <MapPin size={16} />
            <span>{trip.pickupLocation}</span>
          </div>
          <div className="flex-1 border-t border-dashed border-green-300 mx-3"></div>
          <div className="flex items-center gap-2">
            <Navigation size={16} />
            <span>{trip.destination}</span>
          </div>
        </div>
      </div>

      {/* Running Totals */}
      <div className="bg-white p-4 border-b shadow-sm">
        <div className="grid grid-cols-2 gap-4">
          <div className="text-center">
            <div className="text-2xl text-green-600 mb-1">{trip.manifestEntries.length}</div>
            <div className="text-sm text-gray-600">{t.totalPickups}</div>
          </div>
          <div className="text-center">
            <div className="text-2xl text-green-600 mb-1">{trip.totalQuantity}</div>
            <div className="text-sm text-gray-600">{t.quintals}</div>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* Massive QR Scan Button */}
        <Button
          onClick={onNavigateToQRScanner}
          className="w-full h-20 bg-green-600 hover:bg-green-700 text-white text-xl gap-4"
        >
          <Camera size={32} />
          {t.scanQrCode}
        </Button>

        {/* Manifest List */}
        {trip.manifestEntries.length > 0 && (
          <Card className="p-4 bg-white">
            <h3 className="flex items-center gap-2 mb-4 text-gray-800">
              <Package size={20} className="text-green-600" />
              {t.manifest}
            </h3>
            
            <div className="space-y-3">
              {trip.manifestEntries.map((entry, index) => (
                <div 
                  key={entry.id} 
                  className="flex items-center justify-between p-3 rounded-lg"
                  style={{ backgroundColor: '#e6ffe6' }}
                >
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center text-sm">
                      {index + 1}
                    </div>
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-1">
                        <span className="text-lg">{cropIcons[entry.cropType as keyof typeof cropIcons]}</span>
                        <span className="text-sm text-gray-800">{entry.farmerName}</span>
                      </div>
                      <div className="text-xs text-gray-600">
                        {cropT[entry.cropType as keyof typeof cropT]} • {t.scannedAt} {formatTime(entry.scannedAt)}
                      </div>
                    </div>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-lg text-green-600">{entry.quantity}</div>
                    <div className="text-xs text-gray-500">{t.quintals}</div>
                  </div>
                </div>
              ))}
            </div>
          </Card>
        )}
      </div>

      {/* Complete Trip Button */}
      {trip.manifestEntries.length > 0 && (
        <div className="p-4 bg-white border-t">
          <Button
            onClick={onCompleteTrip}
            className="w-full h-14 bg-blue-600 hover:bg-blue-700 text-white text-lg gap-3"
          >
            <CheckCircle size={24} />
            {t.completeTrip}
          </Button>
        </div>
      )}
    </div>
  );
}