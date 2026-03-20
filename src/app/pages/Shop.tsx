import { useState } from "react";
import { useNavigate } from "react-router";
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
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Alle");
  const [selectedManufacturer, setSelectedManufacturer] = useState("Alle");
  const [showOnlyOffers, setShowOnlyOffers] = useState(false);
  const [showOnlyAvailable, setShowOnlyAvailable] = useState(false);
  const [showFilters, setShowFilters] = useState(false);

  const categories = ["Alle", ...new Set(mockProducts.map(p => p.category))];

  const manufacturers = [
    "Alle",
    "AIKO Solar",
    "Jinko",
    "Jolywood",
    "Longi",
    "Solar Fabrik",
    "Tongwei",
    "Trina"
  ];

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         product.manufacturer.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Alle" || product.category === selectedCategory;
    const matchesManufacturer = selectedManufacturer === "Alle" || product.manufacturer === selectedManufacturer;
    const matchesOffer = !showOnlyOffers || product.isOffer;
    const matchesAvailable = !showOnlyAvailable || product.availability === "Sofort verfügbar";

    return matchesSearch && matchesCategory && matchesManufacturer && matchesOffer && matchesAvailable;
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

            <div>
              <p className="text-sm font-medium mb-2">Hersteller</p>
              <Select value={selectedManufacturer} onValueChange={setSelectedManufacturer}>
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Hersteller wählen" />
                </SelectTrigger>
                <SelectContent>
                  {manufacturers.map(manufacturer => (
                    <SelectItem key={manufacturer} value={manufacturer}>
                      {manufacturer}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </CardContent>
        </Card>
      )}

      {/* Products Grid - Memodo Style: 2 columns */}
      <div className="grid grid-cols-2 gap-3">
        {filteredProducts.map(product => (
          <Card
            key={product.id}
            className="overflow-hidden bg-white border border-gray-200 hover:shadow-lg transition-shadow relative group cursor-pointer"
            onClick={() => navigate(`/product/${product.id}`)}
          >
            {/* Product Image */}
            <div className="relative bg-white p-4">
              {product.image && (
                <img
                  src={product.image}
                  alt={product.name}
                  className="w-full aspect-square object-contain"
                />
              )}
              {/* Badges */}
              <div className="absolute top-2 right-2 flex flex-col gap-1">
                {product.isOffer && (
                  <div className="bg-[#dc001d] text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                    SALE
                  </div>
                )}
                {product.isBestseller && (
                  <div className="bg-[#f59e0b] text-white text-[10px] font-bold px-2 py-1 rounded shadow-sm">
                    TOP
                  </div>
                )}
              </div>
            </div>

            {/* Product Info */}
            <CardContent className="p-3 pt-2 border-t border-gray-100">
              {/* Manufacturer */}
              <p className="text-[10px] text-gray-500 uppercase tracking-wide mb-1 font-medium">
                {product.manufacturer}
              </p>

              {/* Product Name */}
              <h3 className="text-xs font-semibold text-gray-900 mb-2 line-clamp-2 leading-snug min-h-[2.25rem]">
                {product.name}
              </h3>

              {/* Availability Status */}
              <div className="flex items-center gap-1.5 mb-2">
                <div className={`w-2 h-2 rounded-full ${
                  product.availability === "Sofort verfügbar"
                    ? "bg-green-500"
                    : product.availability === "2-3 Tage"
                    ? "bg-orange-500"
                    : "bg-red-500"
                }`} />
                <span className="text-[10px] text-gray-600">
                  {product.availability}
                </span>
              </div>

              {/* Price */}
              <div className="mb-3">
                {product.oldPrice ? (
                  <div className="space-y-0.5">
                    <div className="flex items-baseline gap-2">
                      <span className="text-base font-bold text-[#dc001d]">
                        €{product.price.toFixed(2)}
                      </span>
                      <span className="text-xs text-gray-400 line-through">
                        €{product.oldPrice.toFixed(2)}
                      </span>
                    </div>
                    <div className="text-[10px] text-green-600 font-medium">
                      Sie sparen €{(product.oldPrice - product.price).toFixed(2)}
                    </div>
                  </div>
                ) : (
                  <span className="text-base font-bold text-gray-900">
                    €{product.price.toFixed(2)}
                  </span>
                )}
              </div>

              {/* Add to Cart Button */}
              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  addToCart(product);
                }}
                className="w-full h-9 text-xs font-semibold bg-[#0066cc] hover:bg-[#0052a3] transition-colors"
                disabled={product.stock === 0}
              >
                <ShoppingCart className="w-4 h-4 mr-1.5" />
                In den Warenkorb
              </Button>

              {/* Stock Info */}
              {product.stock > 0 && product.stock < 50 && (
                <p className="text-[10px] text-orange-600 mt-1.5 text-center">
                  Nur noch {product.stock} auf Lager
                </p>
              )}
            </CardContent>
          </Card>
        ))}
      </div>

      {/* No Products Found */}
      {filteredProducts.length === 0 && (
        <div className="col-span-2 py-12 text-center">
          <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <p className="text-gray-600 text-sm mb-4">Keine Produkte gefunden</p>
          <Button
            variant="outline"
            size="sm"
            onClick={() => {
              setSearchTerm("");
              setSelectedCategory("Alle");
              setSelectedManufacturer("Alle");
            }}
          >
            Filter zurücksetzen
          </Button>
        </div>
      )}

      {/* Product Count */}
      {filteredProducts.length > 0 && (
        <div className="col-span-2 text-center py-3 text-xs text-gray-500 border-t border-gray-200">
          {filteredProducts.length} {filteredProducts.length === 1 ? "Produkt" : "Produkte"}
        </div>
      )}
    </div>
  );
}
