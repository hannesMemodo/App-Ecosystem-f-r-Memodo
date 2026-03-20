import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Progress } from "../components/ui/progress";
import { Label } from "../components/ui/label";
import {
  Package,
  Truck,
  CheckCircle,
  Clock,
  ChevronDown,
  ChevronUp,
  XCircle,
  Filter,
  Search
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../components/ui/collapsible";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../components/ui/select";

interface Order {
  id: string;
  date: string;
  status: string;
  items: any[];
  total: number;
  trackingNumber?: string;
  estimatedDelivery?: string;
  shipDate?: string;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("alle");
  const [shipDateFilter, setShipDateFilter] = useState("alle");
  const [orderDateFilter, setOrderDateFilter] = useState("alle");
  const [showFilters, setShowFilters] = useState(false);

  useEffect(() => {
    loadOrders();
  }, []);

  const loadOrders = () => {
    const savedOrders = JSON.parse(localStorage.getItem("memodo_orders") || "[]");

    // Add some mock historical orders if empty
    if (savedOrders.length === 0) {
      const mockOrders = [
        {
          id: "ORD-2024-0098",
          date: "05.03.2026",
          status: "Zugestellt",
          items: [
            { name: "Solar Panel 400W", quantity: 10, price: 189.99 },
            { name: "Wechselrichter 5kW", quantity: 2, price: 1299.99 },
          ],
          total: 4499.88,
          trackingNumber: "DHL123456789",
          estimatedDelivery: "08.03.2026",
          shipDate: "06.03.2026",
        },
        {
          id: "ORD-2024-0097",
          date: "01.03.2026",
          status: "Versandt",
          items: [
            { name: "Wallbox 11kW", quantity: 5, price: 649.99 },
          ],
          total: 3249.95,
          trackingNumber: "DHL987654321",
          estimatedDelivery: "22.03.2026",
          shipDate: "15.03.2026",
        },
        {
          id: "ORD-2024-0096",
          date: "28.02.2026",
          status: "Storniert",
          items: [
            { name: "Batteriespeicher 10kWh", quantity: 1, price: 4999.99 },
          ],
          total: 4999.99,
        },
        {
          id: "ORD-2024-0095",
          date: "15.01.2026",
          status: "Zugestellt",
          items: [
            { name: "Solar Panel 400W", quantity: 20, price: 189.99 },
          ],
          total: 3799.80,
          trackingNumber: "DHL111222333",
          shipDate: "18.01.2026",
        },
      ];
      setOrders([...savedOrders, ...mockOrders]);
    } else {
      setOrders(savedOrders);
    }
  };

  const toggleOrder = (orderId: string) => {
    const newExpanded = new Set(expandedOrders);
    if (newExpanded.has(orderId)) {
      newExpanded.delete(orderId);
    } else {
      newExpanded.add(orderId);
    }
    setExpandedOrders(newExpanded);
  };

  const getStatusInfo = (status: string) => {
    switch (status) {
      case "In Bearbeitung":
        return { icon: Clock, color: "bg-orange-500", textColor: "text-orange-600", progress: 25 };
      case "Versandt":
        return { icon: Truck, color: "bg-blue-500", textColor: "text-blue-600", progress: 75 };
      case "Zugestellt":
        return { icon: CheckCircle, color: "bg-green-500", textColor: "text-green-600", progress: 100 };
      case "Storniert":
        return { icon: XCircle, color: "bg-red-500", textColor: "text-red-600", progress: 0 };
      default:
        return { icon: Package, color: "bg-gray-500", textColor: "text-gray-600", progress: 0 };
    }
  };

  const parseDate = (dateStr: string): Date => {
    const [day, month, year] = dateStr.split('.').map(Number);
    return new Date(year, month - 1, day);
  };

  const isDateInRange = (dateStr: string | undefined, rangeFilter: string): boolean => {
    if (!dateStr) return rangeFilter === "nicht_versendet";

    const date = parseDate(dateStr);
    const now = new Date();
    const monthsAgo = (months: number) => {
      const d = new Date();
      d.setMonth(d.getMonth() - months);
      return d;
    };

    switch (rangeFilter) {
      case "alle":
        return true;
      case "nicht_versendet":
        return false;
      case "letzter_monat":
        return date >= monthsAgo(1);
      case "letzte_6_monate":
        return date >= monthsAgo(6);
      case "letzte_12_monate":
        return date >= monthsAgo(12);
      case "letzte_24_monate":
        return date >= monthsAgo(24);
      default:
        return true;
    }
  };

  const normalizeStatus = (status: string): string => {
    if (status === "In Bearbeitung") return "offen";
    if (status === "Versandt") return "offen";
    if (status === "Zugestellt") return "abgeschlossen";
    if (status === "Storniert") return "storniert";
    return status.toLowerCase();
  };

  const filteredOrders = orders.filter(order => {
    // Search filter
    if (searchTerm) {
      const searchLower = searchTerm.toLowerCase();
      const matchesId = order.id.toLowerCase().includes(searchLower);
      const matchesItems = order.items.some(item =>
        item.name.toLowerCase().includes(searchLower)
      );
      if (!matchesId && !matchesItems) return false;
    }

    // Status filter
    if (statusFilter !== "alle") {
      const normalized = normalizeStatus(order.status);
      if (statusFilter !== normalized) return false;
    }

    // Ship date filter
    if (shipDateFilter !== "alle") {
      if (shipDateFilter === "nicht_versendet") {
        if (order.shipDate) return false;
      } else {
        if (!isDateInRange(order.shipDate, shipDateFilter)) return false;
      }
    }

    // Order date filter
    if (orderDateFilter !== "alle") {
      if (!isDateInRange(order.date, orderDateFilter)) return false;
    }

    return true;
  });

  return (
    <div className="space-y-4">
      {/* Search */}
      <div className="relative">
        <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
        <Input
          placeholder="Bestellung suchen..."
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
        <Filter className="w-4 h-4 mr-2" />
        Bestellungen filtern
      </Button>

      {/* Filter Section */}
      {showFilters && (
        <Card>
          <CardContent className="p-4 space-y-3">
            <div className="grid gap-3">
              <div className="space-y-1.5">
                <Label className="text-xs">Bestellstatus</Label>
                <Select value={statusFilter} onValueChange={setStatusFilter}>
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alle">Alle</SelectItem>
                    <SelectItem value="offen">Offen</SelectItem>
                    <SelectItem value="abgeschlossen">Abgeschlossen</SelectItem>
                    <SelectItem value="storniert">Storniert</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">Versanddatum</Label>
                <Select value={shipDateFilter} onValueChange={setShipDateFilter}>
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alle">Alle</SelectItem>
                    <SelectItem value="nicht_versendet">Noch nicht versendet</SelectItem>
                    <SelectItem value="letzter_monat">Letzter Monat</SelectItem>
                    <SelectItem value="letzte_6_monate">Letzte 6 Monate</SelectItem>
                    <SelectItem value="letzte_12_monate">Letzte 12 Monate</SelectItem>
                    <SelectItem value="letzte_24_monate">Letzte 24 Monate</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="space-y-1.5">
                <Label className="text-xs">Bestelldatum</Label>
                <Select value={orderDateFilter} onValueChange={setOrderDateFilter}>
                  <SelectTrigger className="h-9">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="alle">Alle</SelectItem>
                    <SelectItem value="letzter_monat">Letzter Monat</SelectItem>
                    <SelectItem value="letzte_6_monate">Letzte 6 Monate</SelectItem>
                    <SelectItem value="letzte_12_monate">Letzte 12 Monate</SelectItem>
                    <SelectItem value="letzte_24_monate">Letzte 24 Monate</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>

            {(statusFilter !== "alle" || shipDateFilter !== "alle" || orderDateFilter !== "alle") && (
              <Button
                variant="outline"
                size="sm"
                className="w-full mt-2"
                onClick={() => {
                  setStatusFilter("alle");
                  setShipDateFilter("alle");
                  setOrderDateFilter("alle");
                }}
              >
                Filter zurücksetzen
              </Button>
            )}
          </CardContent>
        </Card>
      )}

      {filteredOrders.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-lg font-medium text-gray-600 mb-2">Keine Bestellungen gefunden</p>
            <p className="text-sm text-gray-500">Passen Sie die Filter an</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {filteredOrders.map(order => {
            const statusInfo = getStatusInfo(order.status);
            const Icon = statusInfo.icon;
            const isExpanded = expandedOrders.has(order.id);

            return (
              <Card key={order.id}>
                <Collapsible>
                  <CardHeader className="pb-3">
                    <div className="flex items-start justify-between mb-2">
                      <div>
                        <div className="flex items-center gap-2 mb-1">
                          <CardTitle className="text-base">{order.id}</CardTitle>
                        </div>
                        <Badge className={`${statusInfo.color} text-xs`}>
                          <Icon className="w-3 h-3 mr-1" />
                          {order.status}
                        </Badge>
                      </div>
                      <div className="text-right">
                        <p className="font-bold">€{order.total.toFixed(2)}</p>
                        <p className="text-xs text-gray-600">{order.date}</p>
                      </div>
                    </div>

                    {/* Progress Bar */}
                    {order.status !== "Storniert" && (
                      <div className="mt-3">
                        <Progress value={statusInfo.progress} className="h-1.5" />
                      </div>
                    )}

                    <CollapsibleTrigger asChild>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="w-full mt-2"
                        onClick={() => toggleOrder(order.id)}
                      >
                        {isExpanded ? "Weniger anzeigen" : "Details anzeigen"}
                        {isExpanded ? (
                          <ChevronUp className="w-4 h-4 ml-2" />
                        ) : (
                          <ChevronDown className="w-4 h-4 ml-2" />
                        )}
                      </Button>
                    </CollapsibleTrigger>
                  </CardHeader>

                  <CollapsibleContent>
                    <CardContent className="pt-0 space-y-3">
                      {order.trackingNumber && order.status !== "Storniert" && (
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <p className="text-xs font-medium text-blue-900 mb-1">Sendungsverfolgung</p>
                          <p className="text-xs text-blue-700">
                            Nr: <span className="font-mono">{order.trackingNumber}</span>
                          </p>
                          {order.shipDate && (
                            <p className="text-xs text-blue-700 mt-1">
                              Versandt: {order.shipDate}
                            </p>
                          )}
                          {order.estimatedDelivery && order.status !== "Zugestellt" && (
                            <p className="text-xs text-blue-700 mt-1">
                              Voraussichtlich: {order.estimatedDelivery}
                            </p>
                          )}
                        </div>
                      )}

                      <div>
                        <p className="text-xs font-medium mb-2">Bestellte Artikel:</p>
                        <div className="space-y-2">
                          {order.items.map((item, index) => (
                            <div
                              key={index}
                              className="flex justify-between items-center p-2 bg-gray-50 rounded text-xs"
                            >
                              <div>
                                <p className="font-medium">{item.name}</p>
                                <p className="text-gray-600">Menge: {item.quantity}</p>
                              </div>
                              <p className="font-medium">€{(item.price * item.quantity).toFixed(2)}</p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </CardContent>
                  </CollapsibleContent>
                </Collapsible>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
