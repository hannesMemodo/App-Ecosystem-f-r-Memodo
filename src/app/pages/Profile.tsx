import { Link, useNavigate } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import {
  User,
  Gift,
  HelpCircle,
  Star,
  ChevronRight,
  Settings,
  Bell,
  CreditCard,
  Package,
  LogOut
} from "lucide-react";

export default function Profile() {
  const navigate = useNavigate();
  const menuItems = [
    {
      title: "Memodo Wrapped",
      description: "Ihr Jahresrückblick 2025",
      icon: Gift,
      path: "/wrapped",
      color: "text-purple-600",
      bgColor: "bg-purple-50",
      badge: "Neu",
    },
    {
      title: "Meine Bestellungen",
      description: "Bestellübersicht und Status",
      icon: Package,
      path: "/orders",
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Produktvorschläge einreichen",
      description: "Wünsche und Ideen mitteilen",
      icon: Star,
      path: "/wishlist",
      color: "text-yellow-600",
      bgColor: "bg-yellow-50",
    },
    {
      title: "Gespeicherte Warenkörbe",
      description: "Gespeicherte Artikel ansehen",
      icon: CreditCard,
      path: "/cart",
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
  ];

  const settingsItems = [
    { title: "Kontoeinstellungen", icon: Settings },
    { title: "Benachrichtigungen", icon: Bell },
  ];

  const handleLogout = () => {
    localStorage.removeItem("memodo_auth");
    navigate("/login");
  };

  return (
    <div className="space-y-4">
      {/* User Profile Card */}
      <Card>
        <CardContent className="p-6">
          <div className="flex items-center gap-4">
            <div className="w-16 h-16 rounded-full bg-blue-100 flex items-center justify-center">
              <User className="w-8 h-8 text-blue-600" />
            </div>
            <div>
              <h2 className="text-xl font-bold">Hans P. Bexxter</h2>
              <p className="text-sm text-gray-600">Gold Partner • Top 5%</p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Main Menu */}
      <div className="space-y-3">
        {menuItems.map((item) => {
          const Icon = item.icon;
          return (
            <Link key={item.path} to={item.path}>
              <Card className="active:scale-95 transition-transform">
                <CardContent className="p-4">
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-xl ${item.bgColor} flex items-center justify-center shrink-0`}>
                      <Icon className={`w-6 h-6 ${item.color}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <h3 className="font-semibold truncate">{item.title}</h3>
                        {item.badge && (
                          <span className="text-xs bg-purple-600 text-white px-2 py-0.5 rounded-full">
                            {item.badge}
                          </span>
                        )}
                      </div>
                      <p className="text-sm text-gray-600 truncate">{item.description}</p>
                    </div>
                    <ChevronRight className="w-5 h-5 text-gray-400 shrink-0" />
                  </div>
                </CardContent>
              </Card>
            </Link>
          );
        })}
      </div>

      {/* Settings Section */}
      <div className="pt-4">
        <h3 className="text-sm font-medium text-gray-500 mb-3 px-1">Einstellungen</h3>
        <div className="space-y-2">
          {settingsItems.map((item) => {
            const Icon = item.icon;
            return (
              <Button
                key={item.title}
                variant="ghost"
                className="w-full justify-start h-auto py-3"
              >
                <Icon className="w-5 h-5 mr-3 text-gray-600" />
                <span className="text-gray-700">{item.title}</span>
              </Button>
            );
          })}
        </div>
      </div>

      {/* Logout Button */}
      <Button
        variant="outline"
        className="w-full border-red-200 text-red-600 hover:bg-red-50 hover:text-red-700"
        onClick={handleLogout}
      >
        <LogOut className="w-5 h-5 mr-2" />
        Abmelden
      </Button>
    </div>
  );
}
