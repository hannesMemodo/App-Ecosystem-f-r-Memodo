import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  Users, 
  TrendingUp, 
  DollarSign, 
  MapPin,
  Calendar,
  Phone,
  Mail,
  CheckCircle,
  Clock,
  XCircle
} from "lucide-react";
import { toast } from "sonner";

interface InstallerRequest {
  id: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  location: string;
  projectType: string;
  projectSize: string;
  budget: string;
  date: string;
  status: "Neu" | "In Bearbeitung" | "Vermittelt" | "Abgeschlossen";
  commission: number;
  category: "Privat" | "Gewerbe";
}

const mockRequests: InstallerRequest[] = [
  {
    id: "REQ-001",
    customerName: "Familie Müller",
    customerEmail: "mueller@example.com",
    customerPhone: "+49 171 1234567",
    location: "München, Bayern",
    projectType: "PV-Anlage + Speicher",
    projectSize: "8 kWp",
    budget: "€15,000 - €20,000",
    date: "18.03.2026",
    status: "Neu",
    commission: 750,
    category: "Privat",
  },
  {
    id: "REQ-002",
    customerName: "Herr Schmidt",
    customerEmail: "schmidt@example.com",
    customerPhone: "+49 172 9876543",
    location: "Berlin",
    projectType: "Wallbox Installation",
    projectSize: "11 kW",
    budget: "€1,500 - €2,000",
    date: "17.03.2026",
    status: "In Bearbeitung",
    commission: 150,
    category: "Privat",
  },
  {
    id: "REQ-003",
    customerName: "Firma Weber GmbH",
    customerEmail: "info@weber-gmbh.de",
    customerPhone: "+49 173 5551234",
    location: "Hamburg",
    projectType: "Gewerbliche PV-Anlage",
    projectSize: "50 kWp",
    budget: "€80,000+",
    date: "15.03.2026",
    status: "Vermittelt",
    commission: 4000,
    category: "Gewerbe",
  },
  {
    id: "REQ-004",
    customerName: "Familie Becker",
    customerEmail: "becker@example.com",
    customerPhone: "+49 174 7778888",
    location: "Stuttgart, Baden-Württemberg",
    projectType: "PV-Anlage",
    projectSize: "6 kWp",
    budget: "€12,000 - €15,000",
    date: "10.03.2026",
    status: "Abgeschlossen",
    commission: 600,
    category: "Privat",
  },
];

export default function InstallerRequests() {
  const [requests, setRequests] = useState(mockRequests);
  const [searchTerm, setSearchTerm] = useState("");

  const filteredRequests = (status?: string) => {
    return requests.filter(req => {
      const matchesSearch = req.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           req.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           req.projectType.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !status || req.status === status;
      return matchesSearch && matchesStatus;
    });
  };

  const updateStatus = (id: string, newStatus: InstallerRequest["status"]) => {
    setRequests(requests.map(req => 
      req.id === id ? { ...req, status: newStatus } : req
    ));
    toast.success(`Status aktualisiert: ${newStatus}`);
  };

  const totalCommission = requests
    .filter(r => r.status === "Abgeschlossen")
    .reduce((sum, r) => sum + r.commission, 0);

  const stats = [
    {
      title: "Offene Anfragen",
      value: requests.filter(r => r.status === "Neu").length,
      icon: Clock,
      color: "text-orange-600",
      bgColor: "bg-orange-50",
    },
    {
      title: "In Bearbeitung",
      value: requests.filter(r => r.status === "In Bearbeitung").length,
      icon: Users,
      color: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      title: "Verdiente Provisionen",
      value: `€${totalCommission.toLocaleString()}`,
      icon: DollarSign,
      color: "text-green-600",
      bgColor: "bg-green-50",
    },
    {
      title: "Erfolgsquote",
      value: `${Math.round((requests.filter(r => r.status === "Abgeschlossen").length / requests.length) * 100)}%`,
      icon: TrendingUp,
      color: "text-purple-600",
      bgColor: "bg-purple-50",
    },
  ];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Neu":
        return <Badge className="bg-orange-500">Neu</Badge>;
      case "In Bearbeitung":
        return <Badge className="bg-blue-500">In Bearbeitung</Badge>;
      case "Vermittelt":
        return <Badge className="bg-purple-500">Vermittelt</Badge>;
      case "Abgeschlossen":
        return <Badge className="bg-green-500">Abgeschlossen</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const RequestCard = ({ request }: { request: InstallerRequest }) => (
    <Card>
      <CardHeader className="pb-3">
        <div className="flex justify-between items-start mb-2">
          <div>
            <CardTitle className="text-base">{request.customerName}</CardTitle>
            <CardDescription className="text-xs">{request.id}</CardDescription>
          </div>
          {getStatusBadge(request.status)}
        </div>
        <Badge variant="outline" className="text-xs w-fit">{request.category}</Badge>
      </CardHeader>
      <CardContent className="space-y-3">
        <div className="grid grid-cols-2 gap-2 text-xs">
          <div className="flex items-center gap-1">
            <MapPin className="w-3 h-3 text-gray-400" />
            <span className="truncate">{request.location}</span>
          </div>
          <div className="flex items-center gap-1">
            <Calendar className="w-3 h-3 text-gray-400" />
            <span>{request.date}</span>
          </div>
        </div>

        <div className="grid grid-cols-2 gap-2 text-xs">
          <div>
            <p className="text-gray-600">Projekt</p>
            <p className="font-medium">{request.projectType}</p>
          </div>
          <div>
            <p className="text-gray-600">Größe</p>
            <p className="font-medium">{request.projectSize}</p>
          </div>
        </div>

        <div className="pt-2 border-t flex justify-between items-center">
          <div>
            <p className="text-xs text-gray-600">Provision</p>
            <p className="text-base font-bold text-green-600">€{request.commission}</p>
          </div>
          
          {request.status === "Neu" && (
            <Button 
              size="sm" 
              onClick={() => updateStatus(request.id, "In Bearbeitung")}
            >
              Bearbeiten
            </Button>
          )}
          
          {request.status === "In Bearbeitung" && (
            <Button 
              size="sm" 
              onClick={() => updateStatus(request.id, "Vermittelt")}
            >
              Vermittelt
            </Button>
          )}
          
          {request.status === "Vermittelt" && (
            <Button 
              size="sm" 
              onClick={() => updateStatus(request.id, "Abgeschlossen")}
              className="bg-green-600 hover:bg-green-700"
            >
              <CheckCircle className="w-4 h-4 mr-1" />
              Abschließen
            </Button>
          )}
        </div>
      </CardContent>
    </Card>
  );

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Installateur-Anfragen</h2>
        <p className="text-sm text-gray-600 mt-1">Vermitteln & verdienen</p>
      </div>

      {/* Premium Service Banner */}
      <Card className="bg-gradient-to-r from-purple-600 to-blue-600 text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <DollarSign className="w-6 h-6 mt-1 shrink-0" />
            <div>
              <h3 className="font-bold mb-1">Premium Service</h3>
              <p className="text-sm text-purple-100 mb-2">
                Verdienen Sie 5-10% Provision pro Vermittlung!
              </p>
              <div className="flex gap-4 text-xs">
                <div>
                  <p className="text-purple-200">Privat</p>
                  <p className="font-bold">5%</p>
                </div>
                <div>
                  <p className="text-purple-200">Gewerbe</p>
                  <p className="font-bold">7-10%</p>
                </div>
              </div>
            </div>
          </div>
        </CardContent>
      </Card>

      {/* Stats */}
      <div className="grid grid-cols-4 gap-2">
        {stats.map((stat) => {
          const Icon = stat.icon;
          return (
            <Card key={stat.title}>
              <CardContent className="p-3 text-center">
                <div className={`${stat.bgColor} w-8 h-8 rounded-lg flex items-center justify-center mx-auto mb-2`}>
                  <Icon className={`w-4 h-4 ${stat.color}`} />
                </div>
                <p className="text-xs text-gray-600 mb-1">{stat.title}</p>
                <p className="text-sm font-bold">{stat.value}</p>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Search */}
      <Input
        placeholder="Suche..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Requests Tabs */}
      <Tabs defaultValue="all" className="space-y-3">
        <TabsList className="grid grid-cols-4 w-full">
          <TabsTrigger value="all" className="text-xs">
            Alle
          </TabsTrigger>
          <TabsTrigger value="Neu" className="text-xs">
            Neu ({requests.filter(r => r.status === "Neu").length})
          </TabsTrigger>
          <TabsTrigger value="In Bearbeitung" className="text-xs">
            Aktiv
          </TabsTrigger>
          <TabsTrigger value="Abgeschlossen" className="text-xs">
            Fertig
          </TabsTrigger>
        </TabsList>

        <TabsContent value="all" className="space-y-3">
          {filteredRequests().map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
        </TabsContent>

        <TabsContent value="Neu" className="space-y-3">
          {filteredRequests("Neu").map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
        </TabsContent>

        <TabsContent value="In Bearbeitung" className="space-y-3">
          {filteredRequests("In Bearbeitung").map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
        </TabsContent>

        <TabsContent value="Abgeschlossen" className="space-y-3">
          {filteredRequests("Abgeschlossen").map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
        </TabsContent>
      </Tabs>
    </div>
  );
}