import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ShoppingCart, Search, Tag, Zap, Package, TrendingUp, Star } from "lucide-react";
import { toast } from "sonner";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  oldPrice?: number;
  stock: number;
  availability: "Sofort verfügbar" | "2-3 Tage" | "Auf Anfrage";
  isOffer: boolean;
  manufacturer: string;
  image?: string;
  isBestseller?: boolean;
}

const mockProducts: Product[] = [
  {
    id: "P001",
    name: "Solar Panel 400W Monokristallin",
    category: "Module",
    price: 189.99,
    oldPrice: 249.99,
    stock: 150,
    availability: "Sofort verfügbar",
    isOffer: true,
    manufacturer: "SunPower",
    image: "https://placehold.co/300x200/3b82f6/ffffff?text=Solar+Panel",
    isBestseller: true,
  },
  {
    id: "P002",
    name: "Wechselrichter 5kW Hybrid",
    category: "Wechselrichter",
    price: 1299.99,
    stock: 45,
    availability: "Sofort verfügbar",
    isOffer: false,
    manufacturer: "Fronius",
    image: "https://placehold.co/300x200/8b5cf6/ffffff?text=Wechselrichter",
  },
  {
    id: "P003",
    name: "Batteriespeicher 10kWh",
    category: "Heimspeicher",
    price: 4500.00,
    oldPrice: 4999.00,
    stock: 8,
    availability: "2-3 Tage",
    isOffer: true,
    manufacturer: "Tesla",
    image: "https://placehold.co/300x200/10b981/ffffff?text=Speicher",
    isBestseller: true,
  },
  {
    id: "P004",
    name: "Wallbox 11kW mit RFID",
    category: "Ladestationen",
    price: 649.99,
    stock: 200,
    availability: "Sofort verfügbar",
    isOffer: false,
    manufacturer: "Heidelberg",
    image: "https://placehold.co/300x200/f59e0b/ffffff?text=Wallbox",
  },
  {
    id: "P005",
    name: "Montagesystem Schrägdach",
    category: "Unterkonstruktion",
    price: 299.99,
    oldPrice: 349.99,
    stock: 0,
    availability: "Auf Anfrage",
    isOffer: true,
    manufacturer: "K2 Systems",
    image: "https://placehold.co/300x200/64748b/ffffff?text=Montage",
  },
  {
    id: "P006",
    name: "Smart Meter Pro",
    category: "EMS",
    price: 189.99,
    stock: 75,
    availability: "Sofort verfügbar",
    isOffer: false,
    manufacturer: "SMA",
    image: "https://placehold.co/300x200/06b6d4/ffffff?text=Smart+Meter",
  },
  {
    id: "P007",
    name: "Solar Panel 500W Premium",
    category: "Module",
    price: 239.99,
    oldPrice: 299.99,
    stock: 95,
    availability: "Sofort verfügbar",
    isOffer: true,
    manufacturer: "LG",
    image: "https://placehold.co/300x200/3b82f6/ffffff?text=Premium+Panel",
    isBestseller: true,
  },
  {
    id: "P008",
    name: "Optimierer Set (10 Stück)",
    category: "Zubehör & Elektro",
    price: 450.00,
    stock: 32,
    availability: "Sofort verfügbar",
    isOffer: false,
    manufacturer: "SolarEdge",
    image: "https://placehold.co/300x200/ec4899/ffffff?text=Optimierer",
  },
  {
    id: "P009",
    name: "AC-Kabel 10m Profi",
    category: "Zubehör & Elektro",
    price: 89.99,
    oldPrice: 119.99,
    stock: 120,
    availability: "Sofort verfügbar",
    isOffer: true,
    manufacturer: "HellermannTyton",
    image: "https://placehold.co/300x200/f97316/ffffff?text=Kabel",
  },
  {
    id: "P010",
    name: "Wechselrichter 10kW",
    category: "Wechselrichter",
    price: 1899.99,
    stock: 12,
    availability: "2-3 Tage",
    isOffer: false,
    manufacturer: "SMA",
    image: "https://placehold.co/300x200/8b5cf6/ffffff?text=10kW+Inverter",
  },
  {
    id: "P011",
    name: "Wallbox 22kW Schnelllader",
    category: "Ladestationen",
    price: 899.99,
    oldPrice: 1099.99,
    stock: 28,
    availability: "Sofort verfügbar",
    isOffer: true,
    manufacturer: "ABB",
    image: "https://placehold.co/300x200/f59e0b/ffffff?text=22kW+Wallbox",
  },
  {
    id: "P012",
    name: "Batteriespeicher 5kWh Compact",
    category: "Heimspeicher",
    price: 2299.99,
    stock: 18,
    availability: "Sofort verfügbar",
    isOffer: false,
    manufacturer: "BYD",
    image: "https://placehold.co/300x200/10b981/ffffff?text=5kWh+Compact",
  },
];

export default function Shop() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Alle");
  const [showOnlyOffers, setShowOnlyOffers] = useState(false);
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const categories = ["Alle", ...new Set(mockProducts.map(p => p.category))];

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Alle" || product.category === selectedCategory;
    const matchesOffer = !showOnlyOffers || product.isOffer;
    const matchesAvailable = !showOnlyAvailable || product.availability === "Sofort verfügbar";

    return matchesSearch && matchesCategory && matchesOffer && matchesAvailable;
  });

  const addToCart = (product: Product) => {
    const cart = JSON.parse(localStorage.getItem("memodo_cart") || "[]");
    const existingItem = cart.find((item: any) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += 1;
    } else {
      cart.push({ ...product, quantity: 1 });
    }

    localStorage.setItem("memodo_cart", JSON.stringify(cart));
    toast.success(`${product.name} zum Warenkorb hinzugefügt`);
  };

  const offerProducts = mockProducts.filter(p => p.isOffer);
  const bestsellerProducts = mockProducts.filter(p => p.isBestseller);
  const totalSavings = offerProducts.reduce((sum, p) => {
    if (p.oldPrice) return sum + (p.oldPrice - p.price);
    return sum;
  }, 0);

  return (
    <div className="space-y-4">
      {/* Top Banner */}
      <Card className="bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-bold text-lg mb-1">Flash Sale Woche!</h3>
              <p className="text-sm text-blue-100">Bis zu €{Math.round(totalSavings)} sparen</p>
            </div>
            <Badge className="bg-white text-purple-600 font-bold">
              Jetzt sparen
            </Badge>
          </div>
        </CardContent>
      </Card>

      {/* Quick Stats */}
      <div className="grid grid-cols-3 gap-3">
        <Card>
          <CardContent className="p-4 text-center">
            <Zap className="w-8 h-8 text-green-600 mx-auto mb-2" />
            <p className="text-xs text-gray-600">Sofort verfügbar</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Tag className="w-8 h-8 text-red-600 mx-auto mb-2" />
            <p className="text-xs text-gray-600">Sale</p>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4 text-center">
            <Star className="w-8 h-8 text-yellow-600 mx-auto mb-2" />
            <p className="text-xs text-gray-600">Top Seller</p>
          </CardContent>
        </Card>
      </div>

      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Produkt suchen..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="pl-10"
        />
      </div>

      {/* Filter Toggle */}
      <Button
        variant="outline"
        className="w-full"
        onClick={() => setShowFilters(!showFilters)}
      >
        <Tag className="w-4 h-4 mr-2" />
        Filter & Kategorien
      </Button>

      {/* Filters */}
      {showFilters && (
        <Card>
          <CardContent className="p-4 space-y-3">
            <div>
              <p className="text-sm font-medium mb-2">Kategorie</p>
              <div className="flex flex-wrap gap-2">
                {categories.map(cat => (
                  <Button
                    key={cat}
                    variant={selectedCategory === cat ? "default" : "outline"}
                    size="sm"
                    onClick={() => setSelectedCategory(cat)}
                    className="text-xs"
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Products Grid */}
      <div className="space-y-3">
        {filteredProducts.map(product => (
          <Card key={product.id} className="overflow-hidden">
            {product.image && (
              <div className="relative">
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full h-32 object-cover"
                />
                <div className="absolute top-2 right-2 flex gap-1">
                  {product.isOffer && (
                    <Badge className="bg-red-500 text-xs">
                      -{Math.round(((product.oldPrice! - product.price) / product.oldPrice!) * 100)}%
                    </Badge>
                  )}
                  {product.isBestseller && (
                    <Badge className="bg-yellow-500 text-xs">
                      <Star className="w-3 h-3" />
                    </Badge>
                  )}
                </div>
              </div>
            )}
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-2">
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs">{product.category}</Badge>
                </div>
              </div>

              <h3 className="font-semibold mb-1 text-sm">{product.name}</h3>
              <p className="text-xs text-gray-600 mb-3">{product.manufacturer}</p>

              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-xl font-bold text-blue-600">€{product.price.toFixed(2)}</span>
                {product.oldPrice && (
                  <span className="text-sm text-gray-500 line-through">
                    €{product.oldPrice.toFixed(2)}
                  </span>
                )}
              </div>

              <div className="flex items-center justify-between mb-3">
                <div className="flex items-center gap-2 text-xs">
                  <Package className="w-4 h-4" />
                  <span className={
                    product.availability === "Sofort verfügbar"
                      ? "text-green-600 font-medium"
                      : product.availability === "2-3 Tage"
                      ? "text-orange-600"
                      : "text-red-600"
                  }>
                    {product.availability}
                  </span>
                </div>
                <p className="text-xs text-gray-600">
                  {product.stock > 0 ? `${product.stock} Stück` : "Nicht verfügbar"}
                </p>
              </div>

              <Button
                onClick={() => addToCart(product)}
                className="w-full"
                disabled={product.stock === 0}
                size="sm"
              >
                <ShoppingCart className="w-4 h-4 mr-2" />
                In den Warenkorb
              </Button>
            </CardContent>
          </Card>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <Card>
          <CardContent className="p-8 text-center">
            <Package className="w-12 h-12 mx-auto text-gray-300 mb-3" />
            <p className="text-gray-600">Keine Produkte gefunden.</p>
          </CardContent>
        </Card>
      )}

      {/* Bottom Hint */}
      {!showOnlyOffers && !showOnlyAvailable && filteredProducts.length > 0 && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <TrendingUp className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-green-900 text-sm">Tipp: Nutzen Sie die Filter!</p>
                <p className="text-xs text-green-700 mt-1">
                  Finden Sie schneller was Sie suchen - nach Kategorien, Angeboten oder Verfügbarkeit.
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
