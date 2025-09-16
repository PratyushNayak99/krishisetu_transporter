import React, { useState } from "react";
import { Button } from "../ui/button";
import { Card } from "../ui/card";
import { Badge } from "../ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../ui/tabs";
import { 
  ArrowLeft, 
  IndianRupee, 
  Calendar,
  MapPin,
  Package,
  TrendingUp,
  Clock,
  Filter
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
  completedAt?: string;
}

interface EarningsPageProps {
  trips: Trip[];
  language: "odia" | "english";
  onBack: () => void;
}

const translations = {
  odia: {
    title: "ମୋର ଆୟ",
    thisWeek: "ଏହି ସପ୍ତାହ",
    thisMonth: "ଏହି ମାସ",
    allTime: "ସମସ୍ତ ସମୟ",
    paid: "ପେମେଣ୍ଟ ହୋଇଛି",
    pending: "ଅପେକ୍ଷାରେ", 
    totalEarnings: "ମୋଟ ଆୟ",
    paidAmount: "ପ୍ରାପ୍ତ ଟଙ୍କା",
    pendingAmount: "ଅପେକ୍ଷିତ ଟଙ୍କା",
    trips: "ଯାତ୍ରା",
    quintals: "କ୍ୱିଣ୍ଟାଲ",
    earnings: "ଆୟ",
    completedOn: "ସମାପ୍ତ ହୋଇଛି",
    route: "ମାର୍ଗ",
    pickups: "ପିକଅପ୍",
    averagePerTrip: "ପ୍ରତି ଯାତ୍ରା ହାରାହାରି",
    perQuintal: "ପ୍ରତି କ୍ୱିଣ୍ଟାଲ"
  },
  english: {
    title: "My Earnings",
    thisWeek: "This Week",
    thisMonth: "This Month", 
    allTime: "All Time",
    paid: "Paid",
    pending: "Pending",
    totalEarnings: "Total Earnings",
    paidAmount: "Paid Amount",
    pendingAmount: "Pending Amount",
    trips: "Trips",
    quintals: "Quintals",
    earnings: "Earnings",
    completedOn: "Completed on",
    route: "Route",
    pickups: "Pickups",
    averagePerTrip: "Average per Trip",
    perQuintal: "Per Quintal"
  }
};

export default function EarningsPage({
  trips,
  language,
  onBack
}: EarningsPageProps) {
  const t = translations[language];
  const [selectedPeriod, setSelectedPeriod] = useState<"week" | "month" | "all">("week");

  // Filter trips based on selected period
  const getFilteredTrips = () => {
    const now = new Date();
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);

    return trips.filter(trip => {
      const tripDate = new Date(trip.date);
      switch (selectedPeriod) {
        case "week":
          return tripDate >= weekAgo;
        case "month":
          return tripDate >= monthAgo;
        case "all":
        default:
          return true;
      }
    });
  };

  const filteredTrips = getFilteredTrips();
  
  // Calculate earnings
  const paidTrips = filteredTrips.filter(trip => trip.status === "paid");
  const pendingTrips = filteredTrips.filter(trip => trip.status === "completed");
  
  const paidAmount = paidTrips.reduce((total, trip) => total + (trip.earnings || 0), 0);
  const pendingAmount = pendingTrips.reduce((total, trip) => total + (trip.earnings || 0), 0);
  const totalEarnings = paidAmount + pendingAmount;
  
  const totalQuantity = filteredTrips.reduce((total, trip) => total + trip.totalQuantity, 0);
  const averagePerTrip = filteredTrips.length > 0 ? Math.round(totalEarnings / filteredTrips.length) : 0;
  const perQuintal = totalQuantity > 0 ? Math.round(totalEarnings / totalQuantity) : 0;

  const formatDate = (dateString: string) => {
    return new Date(dateString).toLocaleDateString('en-IN', {
      day: 'numeric',
      month: 'short'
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
      </div>

      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {/* Period Tabs */}
        <Tabs value={selectedPeriod} onValueChange={(value) => setSelectedPeriod(value as any)}>
          <TabsList className="grid w-full grid-cols-3">
            <TabsTrigger value="week">{t.thisWeek}</TabsTrigger>
            <TabsTrigger value="month">{t.thisMonth}</TabsTrigger>
            <TabsTrigger value="all">{t.allTime}</TabsTrigger>
          </TabsList>
        </Tabs>

        {/* Earnings Summary */}
        <div className="grid grid-cols-2 gap-4">
          <Card className="p-4 text-center" style={{ backgroundColor: '#e6ffe6' }}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <IndianRupee className="text-green-600" size={20} />
              <span className="text-sm text-gray-600">{t.paidAmount}</span>
            </div>
            <div className="text-2xl text-green-600 mb-1">₹{paidAmount}</div>
            <Badge variant="outline" className="text-xs text-green-700 border-green-200">
              {t.paid}
            </Badge>
          </Card>
          
          <Card className="p-4 text-center" style={{ backgroundColor: '#fef3c7' }}>
            <div className="flex items-center justify-center gap-2 mb-2">
              <Clock className="text-yellow-600" size={20} />
              <span className="text-sm text-gray-600">{t.pendingAmount}</span>
            </div>
            <div className="text-2xl text-yellow-600 mb-1">₹{pendingAmount}</div>
            <Badge variant="outline" className="text-xs text-yellow-700 border-yellow-200">
              {t.pending}
            </Badge>
          </Card>
        </div>

        {/* Performance Metrics */}
        <Card className="p-4 bg-white">
          <h3 className="flex items-center gap-2 mb-4 text-gray-800">
            <TrendingUp size={20} className="text-green-600" />
            Performance
          </h3>
          
          <div className="grid grid-cols-3 gap-4 text-center">
            <div>
              <div className="text-xl text-green-600">{filteredTrips.length}</div>
              <div className="text-xs text-gray-600">{t.trips}</div>
            </div>
            <div>
              <div className="text-xl text-green-600">₹{averagePerTrip}</div>
              <div className="text-xs text-gray-600">{t.averagePerTrip}</div>
            </div>
            <div>
              <div className="text-xl text-green-600">₹{perQuintal}</div>
              <div className="text-xs text-gray-600">{t.perQuintal}</div>
            </div>
          </div>
        </Card>

        {/* Trip History */}
        <Card className="p-4 bg-white">
          <h3 className="flex items-center gap-2 mb-4 text-gray-800">
            <Package size={20} className="text-green-600" />
            {t.trips} ({filteredTrips.length})
          </h3>
          
          <div className="space-y-3">
            {filteredTrips.length === 0 ? (
              <div className="text-center text-gray-500 py-8">
                <Package size={32} className="mx-auto mb-2 text-gray-300" />
                <p>No trips in this period</p>
              </div>
            ) : (
              filteredTrips.map((trip) => (
                <div key={trip.id} className="p-3 bg-gray-50 rounded-lg">
                  <div className="flex items-center justify-between mb-2">
                    <div className="flex items-center gap-2">
                      <Badge 
                        variant={trip.status === "paid" ? "default" : "secondary"}
                        className="text-xs"
                      >
                        {trip.status === "paid" ? t.paid : t.pending}
                      </Badge>
                      <span className="text-sm text-gray-600">Trip {trip.id}</span>
                    </div>
                    <div className="text-right">
                      <div className="text-green-600">₹{trip.earnings}</div>
                    </div>
                  </div>
                  
                  <div className="space-y-1 text-xs text-gray-600">
                    <div className="flex items-center gap-2">
                      <MapPin size={12} />
                      <span>{trip.pickupLocation} → {trip.destination}</span>
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-4">
                        <span className="flex items-center gap-1">
                          <Package size={12} />
                          {trip.manifestEntries.length} {t.pickups}
                        </span>
                        <span>{trip.totalQuantity} {t.quintals}</span>
                      </div>
                      
                      <div className="flex items-center gap-1">
                        <Calendar size={12} />
                        {formatDate(trip.date)}
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </Card>
      </div>
    </div>
  );
}