import { useState, useEffect } from "react";
import { useNavigate } from "react-router";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Badge } from "../components/ui/badge";
import { Separator } from "../components/ui/separator";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../components/ui/dialog";
import { Minus, Plus, Trash2, ShoppingBag, AlertCircle, Edit2, Package, ShoppingCart } from "lucide-react";
import { toast } from "sonner";

interface CartItem {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  quantity: number;
  availability: string;
  isOffer: boolean;
  manufacturer: string;
}

interface SavedCart {
  id: string;
  name: string;
  items: CartItem[];
  createdAt: string;
  updatedAt: string;
}

export default function Cart() {
  const navigate = useNavigate();
  const [savedCarts, setSavedCarts] = useState<SavedCart[]>([]);
  const [selectedCart, setSelectedCart] = useState<SavedCart | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [editingCartId, setEditingCartId] = useState<string | null>(null);
  const [editingName, setEditingName] = useState("");

  useEffect(() => {
    loadSavedCarts();
  }, []);

  const loadSavedCarts = () => {
    const carts = JSON.parse(localStorage.getItem("memodo_saved_carts") || "[]");
    setSavedCarts(carts);
  };

  const createNewCart = () => {
    const newCart: SavedCart = {
      id: `CART-${Date.now()}`,
      name: `Projekt ${savedCarts.length + 1}`,
      items: [],
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    const updatedCarts = [...savedCarts, newCart];
    setSavedCarts(updatedCarts);
    localStorage.setItem("memodo_saved_carts", JSON.stringify(updatedCarts));
    toast.success("Neuer Warenkorb erstellt");
  };

  const deleteCart = (cartId: string) => {
    const updatedCarts = savedCarts.filter(cart => cart.id !== cartId);
    setSavedCarts(updatedCarts);
    localStorage.setItem("memodo_saved_carts", JSON.stringify(updatedCarts));
    toast.success("Warenkorb gelöscht");

    if (selectedCart?.id === cartId) {
      setSelectedCart(null);
      setIsDetailOpen(false);
    }
  };

  const startEditingName = (cart: SavedCart) => {
    setEditingCartId(cart.id);
    setEditingName(cart.name);
  };

  const saveCartName = (cartId: string) => {
    if (!editingName.trim()) {
      toast.error("Name darf nicht leer sein");
      return;
    }

    const updatedCarts = savedCarts.map(cart =>
      cart.id === cartId
        ? { ...cart, name: editingName, updatedAt: new Date().toISOString() }
        : cart
    );

    setSavedCarts(updatedCarts);
    localStorage.setItem("memodo_saved_carts", JSON.stringify(updatedCarts));

    if (selectedCart?.id === cartId) {
      setSelectedCart({ ...selectedCart, name: editingName });
    }

    setEditingCartId(null);
    setEditingName("");
    toast.success("Name aktualisiert");
  };

  const openCartDetails = (cart: SavedCart) => {
    setSelectedCart(cart);
    setIsDetailOpen(true);
  };

  const updateQuantity = (itemId: string, delta: number) => {
    if (!selectedCart) return;

    const updatedItems = selectedCart.items.map(item => {
      if (item.id === itemId) {
        const newQuantity = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQuantity };
      }
      return item;
    });

    const updatedCart = { ...selectedCart, items: updatedItems, updatedAt: new Date().toISOString() };
    setSelectedCart(updatedCart);

    const updatedCarts = savedCarts.map(cart =>
      cart.id === selectedCart.id ? updatedCart : cart
    );
    setSavedCarts(updatedCarts);
    localStorage.setItem("memodo_saved_carts", JSON.stringify(updatedCarts));
  };

  const removeItem = (itemId: string) => {
    if (!selectedCart) return;

    const updatedItems = selectedCart.items.filter(item => item.id !== itemId);
    const updatedCart = { ...selectedCart, items: updatedItems, updatedAt: new Date().toISOString() };
    setSelectedCart(updatedCart);

    const updatedCarts = savedCarts.map(cart =>
      cart.id === selectedCart.id ? updatedCart : cart
    );
    setSavedCarts(updatedCarts);
    localStorage.setItem("memodo_saved_carts", JSON.stringify(updatedCarts));
    toast.success("Artikel entfernt");
  };

  const placeOrder = () => {
    if (!selectedCart || selectedCart.items.length === 0) {
      toast.error("Warenkorb ist leer");
      return;
    }

    const subtotal = calculateSubtotal(selectedCart.items);
    const orders = JSON.parse(localStorage.getItem("memodo_orders") || "[]");
    const newOrder = {
      id: `ORD-2024-${String(orders.length + 100).padStart(4, '0')}`,
      date: new Date().toLocaleDateString('de-DE'),
      items: selectedCart.items,
      total: subtotal + subtotal * 0.19,
      status: "In Bearbeitung",
      projectName: selectedCart.name,
    };
    orders.push(newOrder);
    localStorage.setItem("memodo_orders", JSON.stringify(orders));

    // Clear the cart items but keep the cart
    const updatedCart = { ...selectedCart, items: [], updatedAt: new Date().toISOString() };
    const updatedCarts = savedCarts.map(cart =>
      cart.id === selectedCart.id ? updatedCart : cart
    );
    setSavedCarts(updatedCarts);
    localStorage.setItem("memodo_saved_carts", JSON.stringify(updatedCarts));

    setIsDetailOpen(false);
    toast.success(`Bestellung für "${selectedCart.name}" erfolgreich aufgegeben!`);
    navigate("/orders");
  };

  const calculateSubtotal = (items: CartItem[]) => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  };

  const calculateSavings = (items: CartItem[]) => {
    return items.reduce((sum, item) => {
      if (item.oldPrice) {
        return sum + (item.oldPrice - item.price) * item.quantity;
      }
      return sum;
    }, 0);
  };

  const getCartTotal = (cart: SavedCart) => {
    const subtotal = calculateSubtotal(cart.items);
    return subtotal + subtotal * 0.19;
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-2xl font-bold">Gespeicherte Warenkörbe</h2>
          <p className="text-sm text-gray-600 mt-1">
            Verwalten Sie Ihre Projekt-Warenkörbe
          </p>
        </div>
        <Button size="sm" onClick={createNewCart}>
          <Plus className="w-4 h-4 mr-2" />
          Neu
        </Button>
      </div>

      {/* Info Banner */}
      <Card className="bg-blue-50 border-blue-200">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <ShoppingCart className="w-5 h-5 text-blue-600 mt-0.5 shrink-0" />
            <div>
              <p className="font-medium text-blue-900 text-sm">Projektbasierte Warenkörbe</p>
              <p className="text-xs text-blue-700 mt-1">
                Erstellen Sie separate Warenkörbe für verschiedene Projekte und benennen Sie diese individuell.
              </p>
            </div>
          </div>
        </CardContent>
      </Card>

      {savedCarts.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <ShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-lg font-medium text-gray-600 mb-2">Keine gespeicherten Warenkörbe</p>
            <p className="text-sm text-gray-500 mb-6">Erstellen Sie Ihren ersten Projekt-Warenkorb</p>
            <Button onClick={createNewCart}>
              <Plus className="w-4 h-4 mr-2" />
              Warenkorb erstellen
            </Button>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {savedCarts.map(cart => {
            const itemCount = cart.items.length;
            const totalItems = cart.items.reduce((sum, item) => sum + item.quantity, 0);
            const total = getCartTotal(cart);
            const isEditing = editingCartId === cart.id;

            return (
              <Card key={cart.id} className="active:scale-[0.98] transition-transform">
                <CardContent className="p-4">
                  <div className="flex items-start justify-between mb-3">
                    <div className="flex-1 min-w-0 mr-3">
                      {isEditing ? (
                        <div className="flex gap-2">
                          <Input
                            value={editingName}
                            onChange={(e) => setEditingName(e.target.value)}
                            className="h-8 text-sm"
                            autoFocus
                            onKeyDown={(e) => {
                              if (e.key === 'Enter') saveCartName(cart.id);
                              if (e.key === 'Escape') setEditingCartId(null);
                            }}
                          />
                          <Button size="sm" onClick={() => saveCartName(cart.id)} className="h-8">
                            Speichern
                          </Button>
                        </div>
                      ) : (
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-base truncate">{cart.name}</h3>
                          <Button
                            variant="ghost"
                            size="icon"
                            className="h-6 w-6 shrink-0"
                            onClick={(e) => {
                              e.stopPropagation();
                              startEditingName(cart);
                            }}
                          >
                            <Edit2 className="w-3 h-3 text-gray-500" />
                          </Button>
                        </div>
                      )}
                      <p className="text-xs text-gray-500 mt-1">
                        Erstellt: {new Date(cart.createdAt).toLocaleDateString('de-DE')}
                      </p>
                    </div>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8 shrink-0"
                      onClick={(e) => {
                        e.stopPropagation();
                        deleteCart(cart.id);
                      }}
                    >
                      <Trash2 className="w-4 h-4 text-red-600" />
                    </Button>
                  </div>

                  <div className="grid grid-cols-3 gap-3 mb-3">
                    <div className="bg-blue-50 rounded-lg p-2 text-center">
                      <p className="text-lg font-bold text-blue-600">{itemCount}</p>
                      <p className="text-xs text-gray-600">Artikel</p>
                    </div>
                    <div className="bg-purple-50 rounded-lg p-2 text-center">
                      <p className="text-lg font-bold text-purple-600">{totalItems}</p>
                      <p className="text-xs text-gray-600">Stück</p>
                    </div>
                    <div className="bg-green-50 rounded-lg p-2 text-center">
                      <p className="text-lg font-bold text-green-600">€{total.toFixed(0)}</p>
                      <p className="text-xs text-gray-600">Gesamt</p>
                    </div>
                  </div>

                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => openCartDetails(cart)}
                    disabled={itemCount === 0}
                  >
                    <Package className="w-4 h-4 mr-2" />
                    {itemCount === 0 ? "Leer" : "Details ansehen"}
                  </Button>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Cart Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedCart?.name}</DialogTitle>
          </DialogHeader>

          {selectedCart && (
            <div className="space-y-4">
              {/* Savings Banner */}
              {calculateSavings(selectedCart.items) > 0 && (
                <Card className="bg-green-50 border-green-200">
                  <CardContent className="p-3">
                    <div className="flex items-center gap-2">
                      <AlertCircle className="w-4 h-4 text-green-600 shrink-0" />
                      <p className="text-sm font-medium text-green-900">
                        Sie sparen €{calculateSavings(selectedCart.items).toFixed(2)}!
                      </p>
                    </div>
                  </CardContent>
                </Card>
              )}

              {/* Cart Items */}
              <div className="space-y-3">
                {selectedCart.items.map(item => (
                  <Card key={item.id}>
                    <CardContent className="p-3">
                      <div className="flex justify-between items-start mb-2">
                        <div className="flex-1">
                          <div className="flex items-start justify-between mb-1">
                            <h3 className="font-medium text-sm pr-2">{item.name}</h3>
                            <Button
                              variant="ghost"
                              size="icon"
                              className="h-6 w-6 shrink-0"
                              onClick={() => removeItem(item.id)}
                            >
                              <Trash2 className="w-3 h-3 text-red-600" />
                            </Button>
                          </div>
                          <p className="text-xs text-gray-600">{item.manufacturer}</p>
                        </div>
                      </div>

                      <div className="flex items-center justify-between">
                        <div>
                          <div className="flex items-baseline gap-2 mb-1">
                            <span className="font-bold text-sm">€{item.price.toFixed(2)}</span>
                            {item.oldPrice && (
                              <span className="text-xs text-gray-500 line-through">
                                €{item.oldPrice.toFixed(2)}
                              </span>
                            )}
                          </div>
                          {item.isOffer && (
                            <Badge className="bg-red-500 text-xs">Angebot</Badge>
                          )}
                        </div>

                        <div className="flex items-center gap-2">
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.id, -1)}
                          >
                            <Minus className="w-3 h-3" />
                          </Button>
                          <span className="w-6 text-center text-sm font-medium">{item.quantity}</span>
                          <Button
                            variant="outline"
                            size="icon"
                            className="h-7 w-7"
                            onClick={() => updateQuantity(item.id, 1)}
                          >
                            <Plus className="w-3 h-3" />
                          </Button>
                        </div>
                      </div>

                      <div className="text-right mt-2">
                        <p className="text-xs text-gray-600">
                          Gesamt: <span className="font-bold">€{(item.price * item.quantity).toFixed(2)}</span>
                        </p>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Order Summary */}
              <Card className="bg-gray-50">
                <CardContent className="p-4 space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Zwischensumme</span>
                    <span className="font-medium">€{calculateSubtotal(selectedCart.items).toFixed(2)}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">MwSt. (19%)</span>
                    <span className="font-medium">€{(calculateSubtotal(selectedCart.items) * 0.19).toFixed(2)}</span>
                  </div>
                  {calculateSavings(selectedCart.items) > 0 && (
                    <div className="flex justify-between text-green-600">
                      <span className="font-medium">Ersparnis</span>
                      <span className="font-bold">-€{calculateSavings(selectedCart.items).toFixed(2)}</span>
                    </div>
                  )}
                  <Separator />
                  <div className="flex justify-between text-base">
                    <span className="font-bold">Gesamtsumme</span>
                    <span className="font-bold">€{getCartTotal(selectedCart).toFixed(2)}</span>
                  </div>
                </CardContent>
              </Card>
            </div>
          )}

          <DialogFooter>
            <Button variant="outline" onClick={() => setIsDetailOpen(false)}>
              Schließen
            </Button>
            <Button onClick={placeOrder} disabled={!selectedCart || selectedCart.items.length === 0}>
              Jetzt bestellen
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}
