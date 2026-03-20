import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Star, Plus, Trash2, Send } from "lucide-react";
import { toast } from "sonner";

interface WishlistItem {
  id: string;
  productName: string;
  manufacturer?: string;
  category: string;
  description: string;
  reason: string;
  votes: number;
  status: "Neu" | "In Prüfung" | "Geplant" | "Verfügbar";
  dateAdded: string;
}

const mockWishlist: WishlistItem[] = [
  {
    id: "W001",
    productName: "Tesla Powerwall 3",
    manufacturer: "Tesla",
    category: "Speicher",
    description: "Neueste Generation Heimspeicher mit höherer Kapazität",
    reason: "Viele Kundenanfragen für dieses Produkt",
    votes: 45,
    status: "In Prüfung",
    dateAdded: "10.03.2026",
  },
  {
    id: "W002",
    productName: "Enphase IQ8 Mikrowechselrichter",
    manufacturer: "Enphase",
    category: "Wechselrichter",
    description: "Modulare Mikrowechselrichter-Lösung",
    reason: "Bessere Alternative für komplexe Dachformen",
    votes: 32,
    status: "Geplant",
    dateAdded: "08.03.2026",
  },
  {
    id: "W003",
    productName: "Bi-direktionales Ladegerät",
    category: "Ladestation",
    description: "Wallbox mit Vehicle-to-Home Funktionalität",
    reason: "Zukunftssichere Technologie für E-Mobilität",
    votes: 28,
    status: "Neu",
    dateAdded: "05.03.2026",
  },
];

export default function Wishlist() {
  const [wishlist, setWishlist] = useState(mockWishlist);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newItem, setNewItem] = useState({
    productName: "",
    manufacturer: "",
    category: "",
    description: "",
    reason: "",
  });

  const handleSubmitWish = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!newItem.productName || !newItem.category || !newItem.description || !newItem.reason) {
      toast.error("Bitte füllen Sie alle Pflichtfelder aus");
      return;
    }

    const wish: WishlistItem = {
      id: `W${String(wishlist.length + 1).padStart(3, '0')}`,
      ...newItem,
      votes: 1,
      status: "Neu",
      dateAdded: new Date().toLocaleDateString('de-DE'),
    };

    setWishlist([wish, ...wishlist]);
    setNewItem({
      productName: "",
      manufacturer: "",
      category: "",
      description: "",
      reason: "",
    });
    setShowAddForm(false);
    toast.success("Ihr Produktwunsch wurde eingereicht!");
  };

  const voteForItem = (id: string) => {
    setWishlist(wishlist.map(item => 
      item.id === id ? { ...item, votes: item.votes + 1 } : item
    ));
    toast.success("Danke für Ihre Stimme!");
  };

  const removeItem = (id: string) => {
    setWishlist(wishlist.filter(item => item.id !== id));
    toast.success("Produktwunsch entfernt");
  };

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Neu":
        return <Badge className="bg-blue-500">Neu</Badge>;
      case "In Prüfung":
        return <Badge className="bg-orange-500">In Prüfung</Badge>;
      case "Geplant":
        return <Badge className="bg-purple-500">Geplant</Badge>;
      case "Verfügbar":
        return <Badge className="bg-green-500">Verfügbar</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-start">
        <div>
          <h2 className="text-2xl font-bold">Produktvorschläge einreichen</h2>
          <p className="text-sm text-gray-600 mt-1">Wünsche und Ideen mitteilen</p>
        </div>
        <Button size="sm" onClick={() => setShowAddForm(!showAddForm)}>
          <Plus className="w-4 h-4 mr-2" />
          Neu
        </Button>
      </div>

      {/* Info Banner */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <Star className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-blue-900 text-sm">So funktioniert's</p>
              <p className="text-xs text-blue-700 mt-1">
                Schlagen Sie Produkte vor und stimmen Sie für andere ab. Beliebte Produkte werden geprüft!
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Add New Wishlist Item Form */}
      {showAddForm && (
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Neuer Produktwunsch</CardTitle>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmitWish} className="space-y-3">
              <div className="space-y-2">
                <label className="text-sm font-medium">Produktname *</label>
                <Input
                  placeholder="z.B. Tesla Powerwall 3"
                  value={newItem.productName}
                  onChange={(e) => setNewItem({ ...newItem, productName: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Hersteller</label>
                <Input
                  placeholder="z.B. Tesla"
                  value={newItem.manufacturer}
                  onChange={(e) => setNewItem({ ...newItem, manufacturer: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Kategorie *</label>
                <Input
                  placeholder="z.B. Speicher, Solar"
                  value={newItem.category}
                  onChange={(e) => setNewItem({ ...newItem, category: e.target.value })}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Beschreibung *</label>
                <Textarea
                  placeholder="Beschreiben Sie das Produkt..."
                  value={newItem.description}
                  onChange={(e) => setNewItem({ ...newItem, description: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium">Begründung *</label>
                <Textarea
                  placeholder="Warum sollte memodo dieses Produkt führen?"
                  value={newItem.reason}
                  onChange={(e) => setNewItem({ ...newItem, reason: e.target.value })}
                  rows={3}
                />
              </div>
              <div className="flex gap-2">
                <Button type="submit" size="sm" className="flex-1">
                  <Send className="w-4 h-4 mr-2" />
                  Einreichen
                </Button>
                <Button type="button" variant="outline" size="sm" onClick={() => setShowAddForm(false)}>
                  Abbrechen
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      )}

      {/* Wishlist Items */}
      <div className="space-y-3">
        {wishlist
          .sort((a, b) => b.votes - a.votes)
          .map(item => (
            <Card key={item.id}>
              <CardHeader className="pb-3">
                <div className="flex justify-between items-start mb-2">
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-1">
                      <CardTitle className="text-base">{item.productName}</CardTitle>
                      {getStatusBadge(item.status)}
                    </div>
                    {item.manufacturer && (
                      <p className="text-xs text-gray-600">{item.manufacturer}</p>
                    )}
                  </div>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8 shrink-0"
                    onClick={() => removeItem(item.id)}
                  >
                    <Trash2 className="w-4 h-4 text-red-600" />
                  </Button>
                </div>
                <Badge variant="outline" className="text-xs w-fit">{item.category}</Badge>
              </CardHeader>
              <CardContent className="space-y-2">
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-1">Beschreibung:</p>
                  <p className="text-xs text-gray-600">{item.description}</p>
                </div>
                <div>
                  <p className="text-xs font-medium text-gray-700 mb-1">Begründung:</p>
                  <p className="text-xs text-gray-600">{item.reason}</p>
                </div>
                <div className="flex justify-between items-center pt-2 border-t">
                  <div className="text-xs text-gray-500">
                    {item.dateAdded}
                  </div>
                  <Button
                    variant="outline"
                    size="sm"
                    onClick={() => voteForItem(item.id)}
                    className="flex items-center gap-1 h-8"
                  >
                    <Star className="w-4 h-4" />
                    <span className="font-bold">{item.votes}</span>
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
      </div>

      {wishlist.length === 0 && !showAddForm && (
        <Card>
          <CardContent className="p-12 text-center">
            <Star className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-lg font-medium text-gray-600 mb-2">Keine Wünsche vorhanden</p>
            <p className="text-sm text-gray-500 mb-6">Seien Sie der Erste!</p>
            <Button onClick={() => setShowAddForm(true)} size="sm">
              <Plus className="w-4 h-4 mr-2" />
              Wunsch hinzufügen
            </Button>
          </CardContent>
        </Card>
      )}
    </div>
  );
}