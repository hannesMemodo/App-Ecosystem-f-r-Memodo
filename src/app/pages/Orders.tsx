import { useState, useEffect } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../components/ui/card";
import { Badge } from "../components/ui/badge";
import { Button } from "../components/ui/button";
import { Progress } from "../components/ui/progress";
import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock,
  ChevronDown,
  ChevronUp
} from "lucide-react";
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "../components/ui/collapsible";

interface Order {
  id: string;
  date: string;
  status: string;
  items: any[];
  total: number;
  trackingNumber?: string;
  estimatedDelivery?: string;
}

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [expandedOrders, setExpandedOrders] = useState<Set<string>>(new Set());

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
      default:
        return { icon: Package, color: "bg-gray-500", textColor: "text-gray-600", progress: 0 };
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Bestellungen</h2>
        <p className="text-sm text-gray-600 mt-1">Lieferstatus verfolgen</p>
      </div>

      {orders.length === 0 ? (
        <Card>
          <CardContent className="p-12 text-center">
            <Package className="w-16 h-16 mx-auto text-gray-300 mb-4" />
            <p className="text-lg font-medium text-gray-600 mb-2">Keine Bestellungen</p>
            <p className="text-sm text-gray-500">Ihre Bestellungen erscheinen hier</p>
          </CardContent>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.map(order => {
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
                    <div className="mt-3">
                      <Progress value={statusInfo.progress} className="h-1.5" />
                    </div>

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
                      {order.trackingNumber && (
                        <div className="bg-blue-50 p-3 rounded-lg">
                          <p className="text-xs font-medium text-blue-900 mb-1">Sendungsverfolgung</p>
                          <p className="text-xs text-blue-700">
                            Nr: <span className="font-mono">{order.trackingNumber}</span>
                          </p>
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