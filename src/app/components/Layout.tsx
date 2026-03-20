import { Outlet, Link, useNavigate, useLocation } from "react-router";
import {
  ShoppingCart,
  Users,
  Menu,
  HelpCircle
} from "lucide-react";
import { useState, useEffect } from "react";

export default function Layout() {
  const navigate = useNavigate();
  const location = useLocation();
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [newRequestsCount, setNewRequestsCount] = useState(0);

  useEffect(() => {
    // Check if user is authenticated
    const auth = localStorage.getItem("memodo_auth");
    if (!auth) {
      navigate("/login");
    } else {
      setIsAuthenticated(true);
    }
  }, [navigate]);

  useEffect(() => {
    // Set initial count from mock data
    // Note: This won't update dynamically when requests change on the InstallerRequests page
    // For a real app, you'd use a state management solution like Context or Redux
    setNewRequestsCount(1); // Based on mockRequests having 1 "Neu" request
  }, []);

  if (!isAuthenticated) {
    return null;
  }

  const navItems = [
    { path: "/shop", icon: ShoppingCart, label: "Shop" },
    { path: "/installer-requests", icon: Users, label: "Anfragen" },
    { path: "/support", icon: HelpCircle, label: "Hilfe" },
    { path: "/profile", icon: Menu, label: "Konto" },
  ];

  return (
    <div className="min-h-screen bg-gray-50 pb-20">
      {/* Mobile Header */}
      <header className="bg-white border-b sticky top-0 z-50 shadow-sm">
        <div className="px-4 py-3">
          <h1 className="text-2xl font-bold text-blue-600">memodo</h1>
        </div>
      </header>

      {/* Main Content */}
      <main className="px-4 py-4">
        <Outlet />
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white border-t shadow-lg z-50">
        <div className="grid grid-cols-4 h-16">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            const showBadge = item.path === "/installer-requests" && newRequestsCount > 0;
            return (
              <Link
                key={item.path}
                to={item.path}
                className={`flex flex-col items-center justify-center gap-1 transition-colors ${
                  isActive
                    ? "text-blue-600"
                    : "text-gray-500"
                }`}
              >
                <div className="relative">
                  <Icon className={`w-6 h-6 ${isActive ? "fill-blue-600" : ""}`} />
                  {showBadge && (
                    <div className="absolute -top-1 -right-1 bg-red-500 text-white rounded-full w-4 h-4 flex items-center justify-center text-[10px] font-bold">
                      {newRequestsCount}
                    </div>
                  )}
                </div>
                <span className="text-xs font-medium">{item.label}</span>
              </Link>
            );
          })}
        </div>
      </nav>
    </div>
  );
}