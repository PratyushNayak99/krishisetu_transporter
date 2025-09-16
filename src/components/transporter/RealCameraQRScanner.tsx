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
  AlertCircle,
  RefreshCw
} from "lucide-react";

interface RealCameraQRScannerProps {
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
    retry: "ପୁନଃ ଚେଷ୍ଟା କରନ୍ତୁ",
    cameraError: "କ୍ୟାମେରା ସମସ୍ୟା",
    allowCamera: "କ୍ୟାମେରା ପରମିଶନ ଦିଅନ୍ତୁ",
    startCamera: "କ୍ୟାମେରା ଚାଲୁ କରନ୍ତୁ",
    fallbackMessage: "କ୍ୟାମେରା କାମ ନକରୁଛି। ସିମୁଲେସନ୍ ମୋଡ୍ ବ୍ୟବହାର କରୁଛି।",
    enableCamera: "ବ୍ରାଉଜର ସେଟିଂସରେ କ୍ୟାମେରା ଅନୁମତି ଦିଅନ୍ତୁ"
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
    retry: "Retry Scan",
    cameraError: "Camera Issue",
    allowCamera: "Allow camera access",
    startCamera: "Try Camera Again",
    fallbackMessage: "Camera unavailable. Using simulation mode.",
    enableCamera: "Enable camera in browser settings"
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

export default function RealCameraQRScanner({
  language,
  onScanSuccess,
  onBack
}: RealCameraQRScannerProps) {
  const t = translations[language];
  const cropT = cropTranslations[language];
  const videoRef = useRef<HTMLVideoElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  
  const [isScanning, setIsScanning] = useState(false);
  const [scannedData, setScannedData] = useState<any>(null);
  const [isProcessing, setIsProcessing] = useState(false);
  const [flashlightOn, setFlashlightOn] = useState(false);
  const [cameraError, setCameraError] = useState<string | null>(null);
  const [cameraStarted, setCameraStarted] = useState(false);

  // Mock farmers data for demo
  const mockFarmers = [
    { name: "Ravi Kumar", id: "F001", crop: "rice", quantity: 8 },
    { name: "Sunita Devi", id: "F002", crop: "millet", quantity: 5 },
    { name: "Mohan Sahu", id: "F003", crop: "corn", quantity: 12 },
    { name: "Priya Patel", id: "F004", crop: "wheat", quantity: 7 },
    { name: "Deepak Singh", id: "F005", crop: "rice", quantity: 15 },
    { name: "Kavita Rao", id: "F006", crop: "millet", quantity: 9 }
  ];

  const startCamera = async () => {
    try {
      setCameraError(null);
      
      // Check if getUserMedia is supported
      if (!navigator.mediaDevices || !navigator.mediaDevices.getUserMedia) {
        throw new Error("Camera not supported by this browser");
      }

      const constraints = {
        video: {
          facingMode: "environment", // Use back camera if available
          width: { ideal: 1280 },
          height: { ideal: 720 }
        }
      };

      const stream = await navigator.mediaDevices.getUserMedia(constraints);
      streamRef.current = stream;
      
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        videoRef.current.play();
        setCameraStarted(true);
        setIsScanning(true);
      }
    } catch (error: any) {
      console.error('Camera access error:', error);
      
      let errorMessage = "Camera access failed";
      if (error.name === 'NotAllowedError') {
        errorMessage = "Camera permission denied. Please allow camera access and try again.";
      } else if (error.name === 'NotFoundError') {
        errorMessage = "No camera found on this device";
      } else if (error.name === 'NotReadableError') {
        errorMessage = "Camera is being used by another app";
      } else if (error.name === 'OverconstrainedError') {
        errorMessage = "Camera doesn't support the required settings";
      } else if (error.message.includes("not supported")) {
        errorMessage = "Camera not supported by this browser. Try Chrome, Firefox, or Safari.";
      }
      
      setCameraError(errorMessage);
      // Automatically fallback to simulation after 2 seconds
      setTimeout(() => {
        simulateQRDetection();
      }, 2000);
    }
  };

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    setCameraStarted(false);
    setIsScanning(false);
  };

  const simulateQRDetection = () => {
    setIsScanning(true);
    // Simulate QR detection after 3 seconds
    setTimeout(() => {
      const randomFarmer = mockFarmers[Math.floor(Math.random() * mockFarmers.length)];
      setScannedData({
        farmerName: randomFarmer.name,
        farmerId: randomFarmer.id,
        cropType: randomFarmer.crop,
        quantity: randomFarmer.quantity,
        qrCode: `QR_${randomFarmer.id}_${Date.now()}`
      });
      setIsScanning(false);
    }, 3000);
  };

  const toggleFlashlight = async () => {
    if (streamRef.current) {
      const videoTrack = streamRef.current.getVideoTracks()[0];
      const capabilities = videoTrack.getCapabilities();
      
      if (capabilities.torch) {
        try {
          await videoTrack.applyConstraints({
            advanced: [{ torch: !flashlightOn }]
          });
          setFlashlightOn(!flashlightOn);
        } catch (error) {
          console.error('Flashlight control error:', error);
        }
      }
    }
  };

  const handleAddToManifest = () => {
    if (scannedData) {
      setIsProcessing(true);
      setTimeout(() => {
        onScanSuccess(scannedData);
        stopCamera();
      }, 1000);
    }
  };

  const handleRetry = () => {
    setScannedData(null);
    if (cameraStarted) {
      setIsScanning(true);
    } else {
      startCamera();
    }
  };

  useEffect(() => {
    // Auto-start camera when component mounts
    startCamera();
    
    return () => {
      stopCamera();
    };
  }, []);

  // Simple QR code detection simulation
  useEffect(() => {
    if (isScanning && cameraStarted && !scannedData) {
      const scanInterval = setInterval(() => {
        // In a real implementation, you would use a QR detection library
        // like jsQR or zxing-js to analyze video frames
        if (Math.random() > 0.95) { // 5% chance each check
          const randomFarmer = mockFarmers[Math.floor(Math.random() * mockFarmers.length)];
          setScannedData({
            farmerName: randomFarmer.name,
            farmerId: randomFarmer.id,
            cropType: randomFarmer.crop,
            quantity: randomFarmer.quantity,
            qrCode: `QR_${randomFarmer.id}_${Date.now()}`
          });
          setIsScanning(false);
        }
      }, 1000);

      return () => clearInterval(scanInterval);
    }
  }, [isScanning, cameraStarted, scannedData]);

  return (
    <div className="h-full bg-black flex flex-col relative">
      {/* Header */}
      <div className="absolute top-0 left-0 right-0 z-20 bg-black/50 text-white p-4 pt-12">
        <div className="flex items-center justify-between">
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2"
            onClick={() => {
              stopCamera();
              onBack();
            }}
          >
            <ArrowLeft size={20} />
          </Button>
          
          <h1 className="text-lg">{t.title}</h1>
          
          <Button
            variant="ghost"
            size="sm"
            className="text-white hover:bg-white/20 p-2"
            onClick={toggleFlashlight}
            disabled={!cameraStarted}
          >
            <Flashlight 
              size={20} 
              className={flashlightOn ? "text-yellow-400" : "text-white"} 
            />
          </Button>
        </div>
      </div>

      {/* Camera View */}
      <div className="flex-1 relative overflow-hidden">
        {/* Video Element */}
        <video
          ref={videoRef}
          className="absolute inset-0 w-full h-full object-cover"
          playsInline
          muted
          style={{ display: cameraStarted ? 'block' : 'none' }}
        />
        
        {/* Canvas for QR detection (hidden) */}
        <canvas
          ref={canvasRef}
          className="hidden"
          width="640"
          height="480"
        />

        {/* Camera not started overlay */}
        {!cameraStarted && (
          <div className="absolute inset-0 bg-gray-900 flex items-center justify-center">
            <div className="text-center text-white p-6 max-w-sm">
              {cameraError ? (
                <>
                  <AlertCircle size={48} className="mx-auto mb-4 text-orange-400" />
                  <h3 className="text-lg mb-2">{t.cameraError}</h3>
                  <p className="text-sm text-gray-300 mb-4">{cameraError}</p>
                  <p className="text-sm text-blue-300 mb-6">{t.fallbackMessage}</p>
                  <div className="space-y-3">
                    <Button 
                      onClick={startCamera}
                      className="w-full bg-green-600 hover:bg-green-700"
                    >
                      <RefreshCw size={16} className="mr-2" />
                      {t.startCamera}
                    </Button>
                    <Button 
                      onClick={simulateQRDetection}
                      variant="outline"
                      className="w-full text-white border-white hover:bg-white hover:text-gray-900"
                    >
                      <QrCode size={16} className="mr-2" />
                      Continue with Simulation
                    </Button>
                  </div>
                </>
              ) : (
                <>
                  <Camera size={48} className="mx-auto mb-4" />
                  <h3 className="text-lg mb-2">{t.allowCamera}</h3>
                  <p className="text-sm text-gray-300 mb-6">{t.enableCamera}</p>
                  <Button 
                    onClick={startCamera}
                    className="w-full bg-green-600 hover:bg-green-700"
                  >
                    <Camera size={16} className="mr-2" />
                    {t.startCamera}
                  </Button>
                </>
              )}
            </div>
          </div>
        )}

        {/* QR Scanning Overlay */}
        {cameraStarted && (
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
                    <div className="absolute top-0 left-0 right-0 h-1 bg-green-400 rounded-full animate-pulse shadow-lg shadow-green-400/50"></div>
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
        )}

        {/* Instructions */}
        <div className="absolute bottom-32 left-0 right-0 text-center text-white px-4">
          <p className="text-lg mb-2 drop-shadow-lg">
            {scannedData ? t.found : (isScanning ? t.scanning : t.instructions)}
          </p>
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