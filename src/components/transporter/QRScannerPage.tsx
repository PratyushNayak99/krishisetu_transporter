import React, { useState, useEffect, useRef } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { 
  ArrowLeft, 
  QrCode, 
  Camera,
  CheckCircle,
  Flashlight,
  RotateCcw,
  X,
  AlertCircle
} from "lucide-react";

interface QRScannerPageProps {
  language: "odia" | "english";
  onScanSuccess: (qrData: {
    farmerName: string;
    farmerId: string;
    cropType: string;
    quantity: number;
    qrCode: string;
  }) => void;
  onBack: () => void;
}

const translations = {
  odia: {
    title: "QR କୋଡ୍ ସ୍କାନ୍ କରନ୍ତୁ",
    instructions: "କୃଷକଙ୍କ QR କୋଡ୍କୁ ବାକ୍ସ ମଧ୍ୟରେ ରଖନ୍ତୁ",
    scanning: "ସ୍କାନିଂ...",
    found: "QR କୋଡ୍ ମିଳିଲା!",
    processing: "ପ୍ରକ୍ରିୟାକରଣ...",
    addToManifest: "ମାନିଫେଷ୍ଟରେ ଯୋଗ କରନ୍ତୁ",
    farmer: "କୃଷକ",
    crop: "ଫସଲ",
    quantity: "ପରିମାଣ",
    quintals: "କ୍ୱିଣ୍ଟାଲ",
    torchOn: "ଟର୍ଚ ଚାଲୁ",
    torchOff: "ଟର୍ଚ ବନ୍ଦ",
    retry: "ପୁନଃ ଚେଷ୍ଟା କରନ୍ତୁ"
  },
  english: {
    title: "Scan QR Code",
    instructions: "Position farmer's QR code within the box",
    scanning: "Scanning...",
    found: "QR Code Found!",
    processing: "Processing...",
    addToManifest: "Add to Manifest",
    farmer: "Farmer",
    crop: "Crop",
    quantity: "Quantity",
    quintals: "Quintals",
    torchOn: "Torch On",
    torchOff: "Torch Off",
    retry: "Retry Scan"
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

export default function QRScannerPage({
  language,
  onScanSuccess,
  onBack
}: QRScannerPageProps) {
  const t = translations[language];
  const cropT = cropTranslations[language];
  const [isScanning, setIsScanning] = useState(true);
  const [scannedData, setScannedData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [scanProgress, setScanProgress] = useState(0);

  // Mock farmers data for demo
  const mockFarmers = [
    { name: "Ravi Kumar", id: "F001", crop: "rice", quantity: 8 },
    { name: "Sunita Devi", id: "F002", crop: "millet", quantity: 5 },
    { name: "Mohan Sahu", id: "F003", crop: "corn", quantity: 12 },
    { name: "Priya Patel", id: "F004", crop: "wheat", quantity: 7 },
    { name: "Deepak Singh", id: "F005", crop: "rice", quantity: 15 },
    { name: "Kavita Rao", id: "F006", crop: "millet", quantity: 9 }
  ];

  // Simulate QR scanning with progress
  useEffect(() => {
    if (isScanning && !scannedData) {
      const interval = setInterval(() => {
        setScanProgress(prev => {
          if (prev >= 100) {
            // Simulate successful scan
            const randomFarmer = mockFarmers[Math.floor(Math.random() * mockFarmers.length)];
            setScannedData({
              farmerName: randomFarmer.name,
              farmerId: randomFarmer.id,
              cropType: randomFarmer.crop,
              quantity: randomFarmer.quantity,
              qrCode: `QR_${randomFarmer.id}_${Date.now()}`
            });
            setIsScanning(false);
            return 100;
          }
          return prev + Math.random() * 20;
        });
      }, 200);

      return () => clearInterval(interval);
    }
  }, [isScanning, scannedData]);

  const handleAddToManifest = () => {
    if (scannedData) {
      setIsProcessing(true);
      setTimeout(() => {
        onScanSuccess(scannedData);
      }, 1000);
    }
  };

  const handleRetry = () => {
    setScannedData(null);
    setIsScanning(true);
    setScanProgress(0);
  };

  return (
    <div className="h-full bg-black flex flex-col relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-black/50 text-white p-4 pt-12">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2"
            onClick={onBack}
          >
            <ArrowLeft size={20} />
          </Button>
          
          <h1 className="text-lg">{t.title}</h1>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2"
            onClick={() => setFlashlightOn(!flashlightOn)}
          >
            <Flashlight 
              size={20} 
              className={flashlightOn ? "text-yellow-400" : "text-white"} 
            />
          </Button>
        </div>
      </div>

      {/* Camera Viewfinder */}
      <div className="flex-1 relative bg-gray-900 overflow-hidden">
        {/* Simulated camera feed background */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 via-gray-900 to-black opacity-80">
          {/* Simulated camera noise/grain effect */}
          <div className="absolute inset-0 opacity-20 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMTAwIiBoZWlnaHQ9IjEwMCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KICAgIDxkZWZzPgogICAgICAgIDxwYXR0ZXJuIGlkPSJub2lzZSIgd2lkdGg9IjIiIGhlaWdodD0iMiIgcGF0dGVyblVuaXRzPSJ1c2VyU3BhY2VPblVzZSI+CiAgICAgICAgICAgIDxyZWN0IHdpZHRoPSIxIiBoZWlnaHQ9IjEiIGZpbGw9IndoaXRlIiBvcGFjaXR5PSIwLjEiLz4KICAgICAgICA8L3BhdHRlcm4+CiAgICA8L2RlZnM+CiAgICA8cmVjdCB3aWR0aD0iMTAwJSIgaGVpZ2h0PSIxMDAlIiBmaWxsPSJ1cmwoI25vaXNlKSIvPgo8L3N2Zz4=')]"></div>
        </div>

        {/* QR Scanning Box */}
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="relative">
            {/* Scanning box with animated corners */}
            <div className="w-64 h-64 relative">
              {/* Corner brackets */}
              <div className="absolute -top-1 -left-1">
                <div className="w-8 h-8 border-t-4 border-l-4 border-green-400"></div>
              </div>
              <div className="absolute -top-1 -right-1">
                <div className="w-8 h-8 border-t-4 border-r-4 border-green-400"></div>
              </div>
              <div className="absolute -bottom-1 -left-1">
                <div className="w-8 h-8 border-b-4 border-l-4 border-green-400"></div>
              </div>
              <div className="absolute -bottom-1 -right-1">
                <div className="w-8 h-8 border-b-4 border-r-4 border-green-400"></div>
              </div>

              {/* Scanning animation */}
              {isScanning && (
                <div className="absolute inset-0 border-2 border-green-400/50 rounded-lg">
                  <div 
                    className="absolute top-0 left-0 right-0 h-1 bg-green-400 rounded-full transition-all duration-200"
                    style={{ 
                      transform: `translateY(${(scanProgress / 100) * 250}px)`,
                      boxShadow: '0 0 20px rgba(34, 197, 94, 0.8)'
                    }}
                  ></div>
                </div>
              )}

              {/* Success indicator */}
              {scannedData && (
                <div className="absolute inset-0 border-4 border-green-500 rounded-lg bg-green-500/20 flex items-center justify-center">
                  <CheckCircle size={48} className="text-green-400" />
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Instructions */}
        <div className="absolute bottom-32 left-0 right-0 text-center text-white px-4">
          <p className="text-lg mb-2">
            {scannedData ? t.found : (isScanning ? t.scanning : t.instructions)}
          </p>
          {isScanning && (
            <div className="w-48 h-2 bg-gray-700 rounded-full mx-auto">
              <div 
                className="h-full bg-green-400 rounded-full transition-all duration-200"
                style={{ width: `${scanProgress}%` }}
              ></div>
            </div>
          )}
        </div>
      </div>

      {/* Result Card */}
      {scannedData && (
        <div className="absolute bottom-0 left-0 right-0 p-4 bg-black/50">
          <Card className="p-4 bg-white">
            <div className="flex items-center gap-3 mb-4">
              <CheckCircle className="text-green-600" size={24} />
              <h3 className="text-green-800">{t.found}</h3>
            </div>
            
            <div className="space-y-3 mb-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">{t.farmer}:</span>
                <span className="text-gray-800">{scannedData.farmerName}</span>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">{t.crop}:</span>
                <div className="flex items-center gap-2">
                  <span className="text-lg">{cropIcons[scannedData.cropType as keyof typeof cropIcons]}</span>
                  <span className="text-gray-800">{cropT[scannedData.cropType as keyof typeof cropT]}</span>
                </div>
              </div>
              
              <div className="flex items-center justify-between">
                <span className="text-gray-600">{t.quantity}:</span>
                <span className="text-gray-800">{scannedData.quantity} {t.quintals}</span>
              </div>
            </div>
            
            <div className="flex gap-3">
              <Button
                onClick={handleRetry}
                variant="outline"
                className="flex-1"
              >
                <RotateCcw size={16} className="mr-2" />
                {t.retry}
              </Button>
              
              <Button
                onClick={handleAddToManifest}
                disabled={isProcessing}
                className="flex-1 bg-green-600 hover:bg-green-700"
              >
                {isProcessing ? t.processing : t.addToManifest}
              </Button>
            </div>
          </Card>
        </div>
      )}
    </div>
  );
}