import React from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { 
  Truck, 
  Package, 
  IndianRupee, 
  MapPin, 
  Clock,
  ChevronRight,
  Plus,
  Wifi,
  WifiOff,
  Languages
} from "lucide-react";

interface Trip {
  id: string;
  pickupLocation: string;
  destination: string;
  date: string;
  status: "active" | "completed" | "paid";
  manifestEntries: Array<{
    id: string;
    farmerName: string;
    farmerId: string;
    cropType: string;
    quantity: number;
    unit: string;
  }>;
  totalQuantity: number;
  earnings?: number;
}

interface TransporterHomePageProps {
  activeTrip: Trip | null;
  completedTrips: Trip[];
  language: "odia" | "english";
  isOffline: boolean;
  onNavigate: (view: "home" | "start-trip" | "active-trip" | "earnings") => void;
  onLanguageToggle: () => void;
}

const translations = {
  odia: {
    title: "ପରିବହନକାରୀ ଡ୍ୟାସବୋର୍ଡ",
    startNewTrip: "ନୂତନ ଯାତ୍ରା ଆରମ୍ଭ କରନ୍ତୁ",
    activeTrip: "ସକ୍ରିୟ ଯାତ୍ରା",
    completedTrips: "ସମ୍ପନ୍ନ ଯାତ୍ରା",
    myEarnings: "ମୋର ଆୟ",
    viewAll: "ସବୁ ଦେଖନ୍ତୁ",
    pickups: "ପିକଅପ୍",
    quintals: "କ୍ୱିଣ୍ଟାଲ",
    rupees: "ଟଙ୍କା",
    paid: "ପେମେଣ୍ଟ ହୋଇଛି",
    pending: "ଅପେକ୍ଷାରେ",
    thisWeek: "ଏହି ସପ୍ତାହ",
    offline: "ଅଫଲାଇନ୍",
    online: "ଅନଲାଇନ୍"
  },
  english: {
    title: "Transporter Dashboard",
    startNewTrip: "Start New Trip",
    activeTrip: "Active Trip", 
    completedTrips: "Completed Trips",
    myEarnings: "My Earnings",
    viewAll: "View All",
    pickups: "Pickups",
    quintals: "Quintals",
    rupees: "Rupees",
    paid: "Paid",
    pending: "Pending",
    thisWeek: "This Week",
    offline: "Offline",
    online: "Online"
  }
};

export default function TransporterHomePage({
  activeTrip,
  completedTrips,
  language,
  isOffline,
  onNavigate,
  onLanguageToggle
}: TransporterHomePageProps) {
  const t = translations[language];
  
  // Calculate weekly earnings
  const weeklyEarnings = completedTrips
    .filter(trip => trip.status === "paid")
    .reduce((total, trip) => total + (trip.earnings || 0), 0);

  const pendingEarnings = completedTrips
    .filter(trip => trip.status === "completed")
    .reduce((total, trip) => total + (trip.earnings || 0), 0);

  return (
    <div className="h-full bg-gray-50 flex flex-col">
      {/* Header */}
      <div className="bg-green-600 text-white p-4 pt-12">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center gap-2">
            <Truck size={24} />
            <h1 className="text-lg">{t.title}</h1>
          </div>
          
          <div className="flex items-center gap-2">
            {/* Connection Status */}
            <div className="flex items-center gap-1">
              {isOffline ? <WifiOff size={16} /> : <Wifi size={16} />}
              <span className="text-xs">{isOffline ? t.offline : t.online}</span>
            </div>
            
            {/* Language Toggle */}
            <Button
              variant="ghost"
              size="sm" 
              className="text-white hover:bg-green-700 p-2"
              onClick={onLanguageToggle}
            >
              <Languages size={16} />
            </Button>
          </div>
        </div>
      </div>

      <div className="flex-1 p-4 space-y-6" style={{ backgroundColor: '#f0f4f8' }}>
        {/* Primary Action - Start New Trip */}
        <Button
          onClick={() => onNavigate("start-trip")}
          className="w-full h-16 bg-green-600 hover:bg-green-700 text-white text-lg gap-3"
          disabled={activeTrip !== null}
        >
          <Plus size={24} />
          {t.startNewTrip}
        </Button>

        {/* Active Trip Card */}
        {activeTrip && (
          <Card className="p-4" style={{ backgroundColor: '#e6ffe6', borderColor: '#22c55e' }}>
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-500 rounded-full animate-pulse"></div>
                <h3 className="text-green-800">{t.activeTrip}</h3>
              </div>
              <ChevronRight 
                className="text-green-600 cursor-pointer" 
                onClick={() => onNavigate("active-trip")}
              />
            </div>
            
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-sm">
                <MapPin size={16} className="text-green-600" />
                <span>{activeTrip.pickupLocation} → {activeTrip.destination}</span>
              </div>
              
              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center gap-4">
                  <span className="flex items-center gap-1">
                    <Package size={16} className="text-green-600" />
                    {activeTrip.manifestEntries.length} {t.pickups}
                  </span>
                  <span>{activeTrip.totalQuantity} {t.quintals}</span>
                </div>
              </div>
            </div>
          </Card>
        )}

        {/* My Earnings Summary */}
        <Card className="p-4" style={{ backgroundColor: '#cfe6ff' }}>
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2 text-gray-800">
              <IndianRupee size={20} className="text-green-600" />
              {t.myEarnings}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate("earnings")}
              className="text-green-600 hover:text-green-700"
            >
              {t.viewAll}
              <ChevronRight size={16} />
            </Button>
          </div>
          
          <div className="grid grid-cols-2 gap-4">
            <div className="text-center p-3 bg-green-50 rounded-lg">
              <div className="text-2xl text-green-600 mb-1">₹{weeklyEarnings}</div>
              <div className="text-sm text-gray-600">{t.thisWeek}</div>
              <Badge variant="outline" className="text-xs text-green-700 border-green-200 mt-1">
                {t.paid}
              </Badge>
            </div>
            
            <div className="text-center p-3 bg-yellow-50 rounded-lg">
              <div className="text-2xl text-yellow-600 mb-1">₹{pendingEarnings}</div>
              <div className="text-sm text-gray-600">{t.pending}</div>
              <Badge variant="outline" className="text-xs text-yellow-700 border-yellow-200 mt-1">
                {t.pending}
              </Badge>
            </div>
          </div>
        </Card>

        {/* Recent Completed Trips */}
        <Card className="p-4 bg-white">
          <div className="flex items-center justify-between mb-4">
            <h3 className="flex items-center gap-2 text-gray-800">
              <Clock size={20} className="text-green-600" />
              {t.completedTrips}
            </h3>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => onNavigate("earnings")}
              className="text-green-600 hover:text-green-700"
            >
              {t.viewAll}
              <ChevronRight size={16} />
            </Button>
          </div>
          
          <div className="space-y-3">
            {completedTrips.slice(0, 3).map((trip) => (
              <div key={trip.id} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                <div className="flex-1">
                  <div className="flex items-center gap-2 mb-1">
                    <MapPin size={14} className="text-gray-500" />
                    <span className="text-sm">{trip.pickupLocation} → {trip.destination}</span>
                  </div>
                  <div className="text-xs text-gray-500 flex items-center gap-3">
                    <span>{trip.manifestEntries.length} {t.pickups}</span>
                    <span>{trip.totalQuantity} {t.quintals}</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-sm text-green-600">₹{trip.earnings}</div>
                  <Badge 
                    variant={trip.status === "paid" ? "default" : "secondary"}
                    className="text-xs"
                  >
                    {trip.status === "paid" ? t.paid : t.pending}
                  </Badge>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>
    </div>
  );
}