import { useParams, useNavigate } from "react-router";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import {
  ArrowLeft,
  ShoppingCart,
  Package,
  FileText,
  CheckCircle,
  Zap,
  Star,
  Download
} from "lucide-react";
import { toast } from "sonner";
import { useState } from "react";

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
  description?: string;
  features?: string[];
  technicalSpecs?: { label: string; value: string }[];
  downloads?: { name: string; type: string; url: string }[];
}

// Mock products data - extended version with details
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
    image: "https://placehold.co/600x600/3b82f6/ffffff?text=Solar+Panel",
    isBestseller: true,
    description: "Hochwertiges monokristallines Solarmodul mit 400W Leistung. Ideal für Wohn- und Gewerbeanlagen. Exzellente Leistung auch bei schwachem Licht und hohe Zuverlässigkeit durch erstklassige Materialien.",
    features: [
      "Hoher Wirkungsgrad von 21,8%",
      "30 Jahre Leistungsgarantie",
      "Widerstandsfähig gegen extreme Wetterbedingungen",
      "Optimale Performance bei hohen Temperaturen",
      "Zertifiziert nach IEC 61215 und IEC 61730"
    ],
    technicalSpecs: [
      { label: "Leistung", value: "400 Wp" },
      { label: "Wirkungsgrad", value: "21,8%" },
      { label: "Zelltyp", value: "Monokristallin" },
      { label: "Abmessungen", value: "1722 x 1134 x 30 mm" },
      { label: "Gewicht", value: "21,5 kg" }
    ],
    downloads: [
      { name: "Datenblatt", type: "PDF", url: "#" },
      { name: "Bedienungsanleitung", type: "PDF", url: "#" }
    ]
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
    image: "https://placehold.co/600x600/8b5cf6/ffffff?text=Wechselrichter",
    description: "Leistungsstarker Hybrid-Wechselrichter mit 5kW Leistung. Perfekt für moderne Photovoltaikanlagen mit Batteriespeicher.",
    features: [
      "Hybrid-Funktion für Batteriespeicher",
      "Integriertes WLAN und Monitoring",
      "10 Jahre Herstellergarantie"
    ],
    technicalSpecs: [
      { label: "Nennleistung AC", value: "5000 W" },
      { label: "Wirkungsgrad", value: "98,1%" },
      { label: "Schutzklasse", value: "IP65" }
    ]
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
    image: "https://placehold.co/600x600/10b981/ffffff?text=Speicher",
    isBestseller: true,
    description: "Premium Batteriespeicher mit 10kWh Kapazität. Maximale Unabhängigkeit durch intelligentes Energiemanagement.",
    features: [
      "10kWh nutzbare Kapazität",
      "Modular erweiterbar",
      "10 Jahre Produktgarantie"
    ],
    technicalSpecs: [
      { label: "Nutzbare Kapazität", value: "10 kWh" },
      { label: "Wirkungsgrad", value: "96%" }
    ]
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
    image: "https://placehold.co/600x600/f59e0b/ffffff?text=Wallbox",
    description: "Intelligente Wallbox für sicheres und komfortables Laden Ihres Elektrofahrzeugs. Mit RFID-Zugangskontrolle.",
    features: [
      "11kW Ladeleistung",
      "RFID-Zugangskontrolle",
      "Robust und wetterfest"
    ],
    technicalSpecs: [
      { label: "Ladeleistung", value: "11 kW" },
      { label: "Schutzklasse", value: "IP54" }
    ]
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
    image: "https://placehold.co/600x600/64748b/ffffff?text=Montage",
    description: "Robustes Montagesystem für Schrägdächer. Einfache und schnelle Installation."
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
    image: "https://placehold.co/600x600/06b6d4/ffffff?text=Smart+Meter",
    description: "Professionelles Energiemanagementsystem zur Optimierung Ihres Eigenverbrauchs."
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
    image: "https://placehold.co/600x600/3b82f6/ffffff?text=Premium+Panel",
    isBestseller: true,
    description: "Premium Solarmodul mit 500W Spitzenleistung. Höchste Effizienz für anspruchsvolle Anlagen."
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
    image: "https://placehold.co/600x600/ec4899/ffffff?text=Optimierer",
    description: "Leistungsoptimierer für maximalen Ertrag auch bei Teilverschattung."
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
    image: "https://placehold.co/600x600/f97316/ffffff?text=Kabel",
    description: "Professionelles AC-Kabel für sichere Verbindungen in Ihrer PV-Anlage."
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
    image: "https://placehold.co/600x600/8b5cf6/ffffff?text=10kW+Inverter",
    description: "Hochleistungs-Wechselrichter für größere Anlagen bis 10kW."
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
    image: "https://placehold.co/600x600/f59e0b/ffffff?text=22kW+Wallbox",
    description: "Premium Schnellladestation mit 22kW für maximale Ladegeschwindigkeit."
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
    image: "https://placehold.co/600x600/10b981/ffffff?text=5kWh+Compact",
    description: "Kompakter Batteriespeicher mit 5kWh Kapazität. Ideal für kleinere Haushalte."
  }
];

export default function ProductDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [quantity, setQuantity] = useState(1);

  const product = mockProducts.find(p => p.id === id);

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
          <h2 className="text-xl font-bold text-gray-900 mb-2">Produkt nicht gefunden</h2>
          <Button onClick={() => navigate("/shop")}>
            Zurück zum Shop
          </Button>
        </div>
      </div>
    );
  }

  const addToCart = () => {
    const cart = JSON.parse(localStorage.getItem("memodo_cart") || "[]");
    const existingItem = cart.find((item: any) => item.id === product.id);

    if (existingItem) {
      existingItem.quantity += quantity;
    } else {
      cart.push({ ...product, quantity });
    }

    localStorage.setItem("memodo_cart", JSON.stringify(cart));
    toast.success(`${quantity}x ${product.name} zum Warenkorb hinzugefügt`);
  };

  return (
    <div className="space-y-4 pb-6">
      {/* Back Button */}
      <Button
        variant="ghost"
        size="sm"
        onClick={() => navigate("/shop")}
        className="mb-2"
      >
        <ArrowLeft className="w-4 h-4 mr-2" />
        Zurück zum Shop
      </Button>

      {/* Product Image */}
      <Card className="overflow-hidden">
        <div className="relative bg-white p-6">
          {product.image && (
            <img
              src={product.image}
              alt={product.name}
              className="w-full aspect-square object-contain"
            />
          )}
          {/* Badges */}
          <div className="absolute top-4 right-4 flex flex-col gap-2">
            {product.isOffer && (
              <Badge className="bg-[#dc001d] text-white font-bold">
                SALE -{Math.round(((product.oldPrice! - product.price) / product.oldPrice!) * 100)}%
              </Badge>
            )}
            {product.isBestseller && (
              <Badge className="bg-[#f59e0b] text-white font-bold flex items-center gap-1">
                <Star className="w-3 h-3 fill-white" />
                Bestseller
              </Badge>
            )}
          </div>
        </div>
      </Card>

      {/* Product Info */}
      <Card>
        <CardContent className="p-4 space-y-4">
          {/* Manufacturer */}
          <p className="text-xs text-gray-500 uppercase tracking-wide font-medium">
            {product.manufacturer}
          </p>

          {/* Product Name */}
          <h1 className="text-xl font-bold text-gray-900 leading-tight">
            {product.name}
          </h1>

          {/* Category */}
          <Badge variant="outline" className="text-xs">
            {product.category}
          </Badge>

          {/* Availability */}
          <div className="flex items-center gap-2 py-2 border-y border-gray-100">
            <div className={`w-2.5 h-2.5 rounded-full ${
              product.availability === "Sofort verfügbar"
                ? "bg-green-500"
                : product.availability === "2-3 Tage"
                ? "bg-orange-500"
                : "bg-red-500"
            }`} />
            <span className="text-sm font-medium text-gray-700">
              {product.availability}
            </span>
            {product.stock > 0 && product.stock < 50 && (
              <span className="text-xs text-orange-600">
                (Nur noch {product.stock} auf Lager)
              </span>
            )}
          </div>

          {/* Price */}
          <div>
            {product.oldPrice ? (
              <div className="space-y-1">
                <div className="flex items-baseline gap-3">
                  <span className="text-2xl font-bold text-[#dc001d]">
                    €{product.price.toFixed(2)}
                  </span>
                  <span className="text-base text-gray-400 line-through">
                    €{product.oldPrice.toFixed(2)}
                  </span>
                </div>
                <div className="text-sm text-green-600 font-medium">
                  Sie sparen €{(product.oldPrice - product.price).toFixed(2)} ({Math.round(((product.oldPrice - product.price) / product.oldPrice) * 100)}%)
                </div>
              </div>
            ) : (
              <span className="text-2xl font-bold text-gray-900">
                €{product.price.toFixed(2)}
              </span>
            )}
            <p className="text-xs text-gray-500 mt-1">inkl. MwSt., zzgl. Versand</p>
          </div>

          {/* Quantity and Add to Cart */}
          <div className="space-y-3 pt-2">
            <div className="flex items-center gap-3">
              <label className="text-sm font-medium text-gray-700">Menge:</label>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="h-9 w-9 p-0"
                >
                  -
                </Button>
                <span className="w-12 text-center font-medium">{quantity}</span>
                <Button
                  variant="outline"
                  size="sm"
                  onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                  className="h-9 w-9 p-0"
                  disabled={quantity >= product.stock}
                >
                  +
                </Button>
              </div>
            </div>

            <Button
              onClick={addToCart}
              className="w-full h-12 text-sm font-semibold bg-[#0066cc] hover:bg-[#0052a3]"
              disabled={product.stock === 0}
            >
              <ShoppingCart className="w-5 h-5 mr-2" />
              In den Warenkorb
            </Button>
          </div>
        </CardContent>
      </Card>

      {/* Description */}
      {product.description && (
        <Card>
          <CardContent className="p-4">
            <h2 className="font-bold text-base mb-3 text-gray-900">Produktbeschreibung</h2>
            <p className="text-sm text-gray-700 leading-relaxed">{product.description}</p>
          </CardContent>
        </Card>
      )}

      {/* Features */}
      {product.features && product.features.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h2 className="font-bold text-base mb-3 text-gray-900 flex items-center gap-2">
              <Zap className="w-5 h-5 text-blue-600" />
              Produkthighlights
            </h2>
            <ul className="space-y-2">
              {product.features.map((feature, index) => (
                <li key={index} className="flex items-start gap-2 text-sm">
                  <CheckCircle className="w-4 h-4 text-green-600 mt-0.5 shrink-0" />
                  <span className="text-gray-700">{feature}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {/* Technical Specs */}
      {product.technicalSpecs && product.technicalSpecs.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h2 className="font-bold text-base mb-3 text-gray-900">Technische Daten</h2>
            <div className="space-y-2">
              {product.technicalSpecs.map((spec, index) => (
                <div
                  key={index}
                  className="flex justify-between py-2 border-b border-gray-100 last:border-0"
                >
                  <span className="text-sm text-gray-600">{spec.label}</span>
                  <span className="text-sm font-medium text-gray-900">{spec.value}</span>
                </div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Downloads */}
      {product.downloads && product.downloads.length > 0 && (
        <Card>
          <CardContent className="p-4">
            <h2 className="font-bold text-base mb-3 text-gray-900 flex items-center gap-2">
              <FileText className="w-5 h-5 text-blue-600" />
              Downloads
            </h2>
            <div className="space-y-2">
              {product.downloads.map((download, index) => (
                <Button
                  key={index}
                  variant="outline"
                  className="w-full justify-between h-auto py-3"
                  onClick={() => toast.info("Download-Funktion in Demo nicht verfügbar")}
                >
                  <div className="flex items-center gap-3">
                    <Download className="w-4 h-4 text-blue-600" />
                    <span className="text-sm font-medium">{download.name}</span>
                  </div>
                  <Badge variant="secondary" className="text-xs">
                    {download.type}
                  </Badge>
                </Button>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </div>
  );
}
