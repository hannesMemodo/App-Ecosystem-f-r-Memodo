import { Link } from "react-router";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { 
  ShoppingCart, 
  Package, 
  Users, 
  TrendingUp, 
  Clock,
  CheckCircle,
  AlertCircle,
  Gift,
  Zap
} from "lucide-react";

export default function Dashboard() {
  const stats = [
    {
      title: "Offene Bestellungen",
      value: "12",
      icon: Package,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Installateur-Anfragen",
      value: "8",
      icon: Users,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Produkte im Warenkorb",
      value: "5",
      icon: ShoppingCart,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "Umsatz (Monat)",
      value: "€42,350",
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const recentOrders = [
    {
      id: "ORD-2024-0123",
      date: "15.03.2026",
      status: "In Bearbeitung",
      total: "€1,250",
      icon: Clock,
      statusColor: "text-orange-600",
    },
    {
      id: "ORD-2024-0122",
      date: "12.03.2026",
      status: "Versandt",
      total: "€890",
      icon: Package,
      statusColor: "text-blue-600",
    },
    {
      id: "ORD-2024-0121",
      date: "10.03.2026",
      status: "Zugestellt",
      total: "€2,340",
      icon: CheckCircle,
      statusColor: "text-green-600",
    },
  ];

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Dashboard</h2>
        <p className="text-sm text-gray-600 mt-1">Willkommen zurück!</p>
      </div>

      {/* Memodo Wrapped Banner */}
      <Link to="/wrapped">
        <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0 active:scale-95 transition-transform">
          <CardContent className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <Gift className="w-8 h-8" />
                <div>
                  <p className="font-bold">Memodo Wrapped 2025</p>
                  <p className="text-sm text-purple-100">Ihr Jahresrückblick ist da!</p>
                </div>
              </div>
              <Badge className="bg-white text-purple-600">Neu</Badge>
            </div>
          </CardContent>
        </Card>
      </Link>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 gap-3">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-4">
                <div className={`${stat.bgColor} w-10 h-10 rounded-lg flex items-center justify-center mb-3`}>
                  <Icon className={`w-5 h-5 ${stat.color}`} />
                </div>
                <p className="text-xs text-gray-600 mb-1">{stat.title}</p>
                <p className="text-xl font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div>
        <h3 className="text-sm font-semibold mb-3">Schnellzugriff</h3>
        <div className="grid grid-cols-2 gap-3">
          <Link to="/orders">
            <Button variant="outline" className="w-full h-20 flex-col gap-2">
              <Package className="w-6 h-6" />
              <span className="text-sm">Bestellungen</span>
            </Button>
          </Link>
          <Link to="/cart">
            <Button variant="outline" className="w-full h-20 flex-col gap-2">
              <ShoppingCart className="w-6 h-6" />
              <span className="text-sm">Warenkorb</span>
            </Button>
          </Link>
        </div>
      </div>

      {/* Recent Orders */}
      <div>
        <div className="flex justify-between items-center mb-3">
          <h3 className="text-sm font-semibold">Aktuelle Bestellungen</h3>
          <Link to="/orders">
            <Button variant="ghost" size="sm">Alle ansehen</Button>
          </Link>
        </div>
        <div className="space-y-2">
          {recentOrders.map((order) => {
            const Icon = order.icon;
            return (
              <Card key={order.id}>
                <CardContent className="p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <Icon className={`w-5 h-5 ${order.statusColor}`} />
                      <div>
                        <p className="font-medium text-sm">{order.id}</p>
                        <p className="text-xs text-gray-600">{order.date}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="font-bold text-sm">{order.total}</p>
                      <p className={`text-xs ${order.statusColor}`}>{order.status}</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>

      {/* Installer Service Banner */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-blue-900 text-sm">Installateur-Vermittlung</p>
              <p className="text-xs text-blue-700 mt-1">
                Verdienen Sie Provisionen durch Kundenvermittlung.
              </p>
              <Link to="/installer-requests">
                <Button variant="outline" className="mt-3 h-8 text-xs" size="sm">
                  Mehr erfahren
                </Button>
              </Link>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Optimization Tip */}
      <Card className="bg-gradient-to-r from-green-50 to-emerald-50 border-green-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Zap className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-green-900 text-sm">Tipp: Warenkorb optimieren</p>
              <p className="text-xs text-green-700 mt-1">
                Filtern Sie im Shop nach Angeboten und sofort verfügbaren Produkten für beste Deals!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}