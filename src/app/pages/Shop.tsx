import { useState } from "react";
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../components/ui/select";
import { ShoppingCart, Search, Tag, Zap, Package } from "lucide-react";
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
}

const mockProducts: Product[] = [
  {
    id: "P001",
    name: "Solar Panel 400W Monokristallin",
    category: "Solar",
    price: 189.99,
    oldPrice: 249.99,
    stock: 150,
    availability: "Sofort verfügbar",
    isOffer: true,
    manufacturer: "SunPower",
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
  },
  {
    id: "P003",
    name: "Batteriespeicher 10kWh",
    category: "Speicher",
    price: 4500.00,
    oldPrice: 4999.00,
    stock: 8,
    availability: "2-3 Tage",
    isOffer: true,
    manufacturer: "Tesla",
  },
  {
    id: "P004",
    name: "Wallbox 11kW mit RFID",
    category: "Ladestation",
    price: 649.99,
    stock: 200,
    availability: "Sofort verfügbar",
    isOffer: false,
    manufacturer: "Heidelberg",
  },
  {
    id: "P005",
    name: "Montagesystem Schrägdach",
    category: "Montage",
    price: 299.99,
    oldPrice: 349.99,
    stock: 0,
    availability: "Auf Anfrage",
    isOffer: true,
    manufacturer: "K2 Systems",
  },
  {
    id: "P006",
    name: "Smart Meter Pro",
    category: "Monitoring",
    price: 189.99,
    stock: 75,
    availability: "Sofort verfügbar",
    isOffer: false,
    manufacturer: "SMA",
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

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Shop</h2>
        <p className="text-sm text-gray-600 mt-1">B2B-Sortiment durchsuchen</p>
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
                  >
                    {cat}
                  </Button>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant={showOnlyOffers ? "default" : "outline"}
                size="sm"
                onClick={() => setShowOnlyOffers(!showOnlyOffers)}
              >
                <Tag className="w-4 h-4 mr-2" />
                Nur Angebote
              </Button>
              <Button
                variant={showOnlyAvailable ? "default" : "outline"}
                size="sm"
                onClick={() => setShowOnlyAvailable(!showOnlyAvailable)}
              >
                <Zap className="w-4 h-4 mr-2" />
                Sofort verfügbar
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Products Grid */}
      <div className="space-y-3">
        {filteredProducts.map(product => (
          <Card key={product.id}>
            <CardContent className="p-4">
              <div className="flex justify-between items-start mb-3">
                <div className="flex gap-2">
                  <Badge variant="outline" className="text-xs">{product.category}</Badge>
                  {product.isOffer && (
                    <Badge className="bg-red-500 text-xs">Angebot</Badge>
                  )}
                </div>
              </div>
              
              <h3 className="font-semibold mb-1">{product.name}</h3>
              <p className="text-xs text-gray-600 mb-3">{product.manufacturer}</p>
              
              <div className="flex items-baseline gap-2 mb-2">
                <span className="text-xl font-bold">€{product.price.toFixed(2)}</span>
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
                      ? "text-green-600" 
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
            <p className="text-gray-600">Keine Produkte gefunden.</p>
          </CardContent>
        </Card>
      )}

      {/* Optimization Hint */}
      {!showOnlyOffers && !showOnlyAvailable && (
        <Card className="bg-gradient-to-r from-green-50 to-blue-50 border-green-200">
          <CardContent className="p-4">
            <div className="flex items-start gap-3">
              <Zap className="w-5 h-5 text-green-600 mt-0.5 shrink-0" />
              <div>
                <p className="font-medium text-green-900 text-sm">Warenkorb optimieren</p>
                <p className="text-xs text-green-700 mt-1">
                  Nutzen Sie die Filter für beste Deals und schnellere Lieferung!
                </p>
              </div>
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}