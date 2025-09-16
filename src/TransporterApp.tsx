import React, { useState } from "react";
import TransporterHomePage from "./components/transporter/TransporterHomePage";
import StartTripFlow from "./components/transporter/StartTripFlow";
import ActiveTripPage from "./components/transporter/ActiveTripPage";
import TripCompletionFlow from "./components/transporter/TripCompletionFlow";
import EarningsPage from "./components/transporter/EarningsPage";
import RealCameraQRScanner from "./components/transporter/RealCameraQRScanner";

export interface ManifestEntry {
  id: string;
  farmerName: string;
  farmerId: string;
  cropType: string;
  quantity: number;
  unit: string;
  qrCode: string;
  scannedAt: string;
}

export interface Trip {
  id: string;
  pickupLocation: string;
  destination: string;
  date: string;
  status: "active" | "completed" | "paid";
  manifestEntries: ManifestEntry[];
  totalQuantity: number;
  earnings?: number;
  completedAt?: string;
  tripQrCode?: string;
}

type ViewMode = "home" | "start-trip" | "active-trip" | "complete-trip" | "earnings" | "qr-scanner";

export default function TransporterApp() {
  const [currentView, setCurrentView] = useState<ViewMode>("home");
  const [activeTrip, setActiveTrip] = useState<Trip | null>(null);
  const [language, setLanguage] = useState<"odia" | "english">("odia");
  const [isOffline, setIsOffline] = useState(false);

  // Demo data for completed trips
  const [completedTrips] = useState<Trip[]>([
    {
      id: "T001",
      pickupLocation: "Khordha Villages",
      destination: "Bhubaneswar Mandi",
      date: "2024-01-20",
      status: "paid",
      manifestEntries: [
        {
          id: "M001",
          farmerName: "Ravi Kumar",
          farmerId: "F001",
          cropType: "rice",
          quantity: 8,
          unit: "quintals",
          qrCode: "QR_B001_2024",
          scannedAt: "2024-01-20T08:30:00Z"
        },
        {
          id: "M002", 
          farmerName: "Sunita Devi",
          farmerId: "F002",
          cropType: "millet",
          quantity: 5,
          unit: "quintals", 
          qrCode: "QR_B002_2024",
          scannedAt: "2024-01-20T09:15:00Z"
        }
      ],
      totalQuantity: 13,
      earnings: 1500,
      completedAt: "2024-01-20T14:30:00Z",
      tripQrCode: "TRIP_QR_T001_2024"
    },
    {
      id: "T002",
      pickupLocation: "Puri District",
      destination: "Cuttack Mandi", 
      date: "2024-01-18",
      status: "completed",
      manifestEntries: [
        {
          id: "M003",
          farmerName: "Mohan Sahu",
          farmerId: "F003", 
          cropType: "corn",
          quantity: 12,
          unit: "quintals",
          qrCode: "QR_B003_2024",
          scannedAt: "2024-01-18T07:45:00Z"
        }
      ],
      totalQuantity: 12,
      earnings: 1200,
      completedAt: "2024-01-18T13:20:00Z"
    }
  ]);

  const startNewTrip = (tripDetails: { pickupLocation: string; destination: string }) => {
    const newTrip: Trip = {
      id: `T${String(Date.now()).slice(-3)}`,
      pickupLocation: tripDetails.pickupLocation,
      destination: tripDetails.destination, 
      date: new Date().toISOString().split('T')[0],
      status: "active",
      manifestEntries: [],
      totalQuantity: 0,
      tripQrCode: `TRIP_QR_${Date.now()}`
    };
    
    setActiveTrip(newTrip);
    setCurrentView("active-trip");
  };

  const addToManifest = (entry: Omit<ManifestEntry, "id" | "scannedAt">) => {
    if (!activeTrip) return;

    const newEntry: ManifestEntry = {
      ...entry,
      id: `M${String(Date.now()).slice(-6)}`,
      scannedAt: new Date().toISOString()
    };

    const updatedTrip = {
      ...activeTrip,
      manifestEntries: [...activeTrip.manifestEntries, newEntry],
      totalQuantity: activeTrip.totalQuantity + entry.quantity
    };

    setActiveTrip(updatedTrip);
  };

  const completeTrip = () => {
    if (!activeTrip) return;
    
    const completedTrip = {
      ...activeTrip,
      status: "completed" as const,
      completedAt: new Date().toISOString(),
      earnings: activeTrip.totalQuantity * 100 // ₹100 per quintal
    };

    setActiveTrip(null);
    setCurrentView("home");
  };

  const handleNavigation = (view: ViewMode) => {
    setCurrentView(view);
  };

  const renderCurrentView = () => {
    switch (currentView) {
      case "home":
        return (
          <TransporterHomePage
            activeTrip={activeTrip}
            completedTrips={completedTrips}
            language={language}
            isOffline={isOffline}
            onNavigate={handleNavigation}
            onLanguageToggle={() => 
              setLanguage(lang => lang === "odia" ? "english" : "odia")
            }
          />
        );
      
      case "start-trip":
        return (
          <StartTripFlow
            language={language}
            onComplete={startNewTrip}
            onBack={() => setCurrentView("home")}
          />
        );
      
      case "active-trip":
        return (
          <ActiveTripPage
            trip={activeTrip}
            language={language}
            onAddToManifest={addToManifest}
            onCompleteTrip={() => setCurrentView("complete-trip")}
            onBack={() => setCurrentView("home")}
            onNavigateToQRScanner={() => setCurrentView("qr-scanner")}
          />
        );
      
      case "complete-trip":
        return (
          <TripCompletionFlow
            trip={activeTrip}
            language={language}
            onConfirm={completeTrip}
            onBack={() => setCurrentView("active-trip")}
          />
        );
      
      case "earnings":
        return (
          <EarningsPage
            trips={completedTrips}
            language={language}
            onBack={() => setCurrentView("home")}
          />
        );
      
      case "qr-scanner":
        return (
          <RealCameraQRScanner
            language={language}
            onScanSuccess={(qrData) => {
              addToManifest(qrData);
              setCurrentView("active-trip");
            }}
            onBack={() => setCurrentView("active-trip")}
          />
        );
      
      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 flex items-center justify-center p-4">
      {/* Mobile Container */}
      <div className="w-[393px] h-[852px] bg-white relative overflow-hidden rounded-[40px] shadow-2xl">
        {renderCurrentView()}
      </div>
    </div>
  );
}