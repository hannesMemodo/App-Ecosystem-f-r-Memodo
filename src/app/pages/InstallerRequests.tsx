import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Input } from "../components/ui/input";
import { Label } from "../components/ui/label";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter } from "../components/ui/dialog";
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
  XCircle,
  Euro,
  FileText,
  Image as ImageIcon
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
  status: "Neu" | "Anfrage gesendet" | "In Bearbeitung" | "Abgeschlossen";
  commission: number;
  category: "Privat" | "Gewerbe";
  photos?: string[];
  attachments?: { name: string; type: string }[];
  note?: string;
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
    photos: ["https://placehold.co/400x300/e2e8f0/64748b?text=Dachansicht", "https://placehold.co/400x300/e2e8f0/64748b?text=Seitenansicht"],
    attachments: [
      { name: "Dachplan.pdf", type: "pdf" },
      { name: "Stromrechnung_2025.pdf", type: "pdf" }
    ],
    note: "Süd-West ausgerichtetes Dach, ca. 45° Neigung. Anschluss im Keller vorhanden. Montage sollte im April erfolgen."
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
    status: "Anfrage gesendet",
    commission: 150,
    category: "Privat",
    photos: ["https://placehold.co/400x300/e2e8f0/64748b?text=Garage+Parkplatz"],
    note: "Parkplatz in Tiefgarage, Zählerschrank ist ca. 15 Meter entfernt. Bevorzugte Installationszeit: Wochenende."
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
    status: "In Bearbeitung",
    commission: 4000,
    category: "Gewerbe",
    photos: ["https://placehold.co/400x300/e2e8f0/64748b?text=Halle+Aussenansicht"],
    attachments: [{ name: "Technische_Daten.xlsx", type: "xlsx" }],
    note: "Produktionshalle mit Flachdach. Installation muss außerhalb der Betriebszeiten erfolgen. Statikprüfung bereits durchgeführt."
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
    note: "Einfamilienhaus mit Satteldach, Südausrichtung. Gerüst muss gestellt werden. Haustiere vorhanden - bitte Rücksicht nehmen."
  },
];

export default function InstallerRequests() {
  const [requests, setRequests] = useState<InstallerRequest[]>(mockRequests);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedRequest, setSelectedRequest] = useState<InstallerRequest | null>(null);
  const [isDetailOpen, setIsDetailOpen] = useState(false);
  const [priceFrom, setPriceFrom] = useState("");
  const [priceTo, setPriceTo] = useState("");

  const filteredRequests = (status?: string) => {
    return requests.filter(req => {
      const matchesSearch = req.customerName.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           req.location.toLowerCase().includes(searchTerm.toLowerCase()) ||
                           req.projectType.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesStatus = !status || req.status === status;
      return matchesSearch && matchesStatus;
    });
  };

  const showContactDetails = selectedRequest && (selectedRequest.status === "In Bearbeitung" || selectedRequest.status === "Abgeschlossen");

  const updateStatus = (id: string, newStatus: InstallerRequest["status"]) => {
    const updatedRequests = requests.map(req =>
      req.id === id ? { ...req, status: newStatus } : req
    );
    setRequests(updatedRequests);
    toast.success(`Status aktualisiert: ${newStatus}`);
  };

  const openRequestDetails = (request: InstallerRequest) => {
    setSelectedRequest(request);
    setIsDetailOpen(true);
    setPriceFrom("");
    setPriceTo("");
  };

  const handleReject = () => {
    if (!selectedRequest) return;

    const updatedRequests = requests.filter(req => req.id !== selectedRequest.id);
    setRequests(updatedRequests);
    setIsDetailOpen(false);
    toast.success("Anfrage gelöscht");
  };

  const handleSubmitOffer = () => {
    if (!selectedRequest) return;

    if (!priceFrom || !priceTo) {
      toast.error("Bitte beide Preisfelder ausfüllen");
      return;
    }

    const from = parseFloat(priceFrom);
    const to = parseFloat(priceTo);

    if (from >= to) {
      toast.error("Der 'Von'-Preis muss kleiner als der 'Bis'-Preis sein");
      return;
    }

    updateStatus(selectedRequest.id, "Anfrage gesendet");
    setIsDetailOpen(false);
    toast.success(`Angebot eingereicht: €${from.toLocaleString()} - €${to.toLocaleString()}`);
  };


  const getStatusBadge = (status: string) => {
    switch (status) {
      case "Neu":
        return <Badge className="bg-orange-500">Neu</Badge>;
      case "Anfrage gesendet":
        return <Badge className="bg-blue-500">Anfrage gesendet</Badge>;
      case "In Bearbeitung":
        return <Badge className="bg-purple-500">In Bearbeitung</Badge>;
      case "Abgeschlossen":
        return <Badge className="bg-green-500">Abgeschlossen</Badge>;
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const RequestCard = ({ request }: { request: InstallerRequest }) => {
    const hasExtras = (request.photos && request.photos.length > 0) ||
                      (request.attachments && request.attachments.length > 0) ||
                      request.note;

    return (
      <Card
        className="cursor-pointer active:scale-[0.98] transition-transform"
        onClick={() => openRequestDetails(request)}
      >
        <CardHeader className="pb-3">
          <div className="flex justify-between items-start mb-2">
            <div>
              <CardTitle className="text-base">{request.customerName}</CardTitle>
              <CardDescription className="text-xs">{request.id}</CardDescription>
            </div>
            {getStatusBadge(request.status)}
          </div>
          <div className="flex items-center gap-2">
            <Badge variant="outline" className="text-xs w-fit">{request.category}</Badge>
            {hasExtras && (
              <div className="flex items-center gap-1 text-xs text-gray-500">
                {request.photos && request.photos.length > 0 && (
                  <div className="flex items-center gap-0.5">
                    <ImageIcon className="w-3 h-3" />
                    <span>{request.photos.length}</span>
                  </div>
                )}
                {request.attachments && request.attachments.length > 0 && (
                  <div className="flex items-center gap-0.5">
                    <FileText className="w-3 h-3" />
                    <span>{request.attachments.length}</span>
                  </div>
                )}
                {request.note && (
                  <div className="flex items-center">
                    <Mail className="w-3 h-3" />
                  </div>
                )}
              </div>
            )}
          </div>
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
        </CardContent>
      </Card>
    );
  };

  return (
    <div className="space-y-4">
      {/* Search */}
      <Input
        placeholder="Suche..."
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />

      {/* Requests Tabs */}
      <Tabs defaultValue="all" className="space-y-3">
        <TabsList className="grid grid-cols-5 w-full">
          <TabsTrigger value="Neu" className="text-xs">
            Neu ({requests.filter(r => r.status === "Neu").length})
          </TabsTrigger>
          <TabsTrigger value="all" className="text-xs">
            Alle
          </TabsTrigger>
          <TabsTrigger value="Anfrage gesendet" className="text-xs">
            Gesendet
          </TabsTrigger>
          <TabsTrigger value="In Bearbeitung" className="text-xs">
            Aktiv
          </TabsTrigger>
          <TabsTrigger value="Abgeschlossen" className="text-xs">
            Fertig
          </TabsTrigger>
        </TabsList>

        <TabsContent value="Neu" className="space-y-3">
          {filteredRequests("Neu").map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
        </TabsContent>

        <TabsContent value="all" className="space-y-3">
          {filteredRequests().map(request => (
            <RequestCard key={request.id} request={request} />
          ))}
        </TabsContent>

        <TabsContent value="Anfrage gesendet" className="space-y-3">
          {filteredRequests("Anfrage gesendet").map(request => (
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

      {/* Request Detail Dialog */}
      <Dialog open={isDetailOpen} onOpenChange={setIsDetailOpen}>
        <DialogContent className="max-w-lg max-h-[90vh] overflow-y-auto">
          <DialogHeader>
            <DialogTitle>{selectedRequest?.customerName}</DialogTitle>
          </DialogHeader>

          {selectedRequest && (
            <div className="space-y-4">
              {/* Request Info */}
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Anfrage-Nr:</span>
                  <span className="font-medium">{selectedRequest.id}</span>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Kategorie:</span>
                  <Badge variant="outline">{selectedRequest.category}</Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Status:</span>
                  {getStatusBadge(selectedRequest.status)}
                </div>
              </div>

              <div className="border-t pt-3 space-y-3">
                <div>
                  <p className="text-sm text-gray-600 mb-1">Standort</p>
                  <div className="flex items-center gap-2">
                    <MapPin className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium">{selectedRequest.location}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Datum</p>
                  <div className="flex items-center gap-2">
                    <Calendar className="w-4 h-4 text-gray-400" />
                    <span className="text-sm font-medium">{selectedRequest.date}</span>
                  </div>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Projekttyp</p>
                  <p className="text-sm font-medium">{selectedRequest.projectType}</p>
                </div>

                <div>
                  <p className="text-sm text-gray-600 mb-1">Projektgröße</p>
                  <p className="text-sm font-medium">{selectedRequest.projectSize}</p>
                </div>
              </div>

              {/* Photos */}
              {selectedRequest.photos && selectedRequest.photos.length > 0 && (
                <div className="border-t pt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <ImageIcon className="w-4 h-4 text-gray-400" />
                    <h4 className="font-semibold text-sm">Fotos ({selectedRequest.photos.length})</h4>
                  </div>
                  <div className="grid grid-cols-2 gap-2">
                    {selectedRequest.photos.map((photo, index) => (
                      <img
                        key={index}
                        src={photo}
                        alt={`Foto ${index + 1}`}
                        className="w-full h-32 object-cover rounded-lg border"
                      />
                    ))}
                  </div>
                </div>
              )}

              {/* Attachments */}
              {selectedRequest.attachments && selectedRequest.attachments.length > 0 && (
                <div className="border-t pt-3 space-y-2">
                  <div className="flex items-center gap-2">
                    <FileText className="w-4 h-4 text-gray-400" />
                    <h4 className="font-semibold text-sm">Anhänge ({selectedRequest.attachments.length})</h4>
                  </div>
                  <div className="space-y-2">
                    {selectedRequest.attachments.map((attachment, index) => (
                      <div
                        key={index}
                        className="flex items-center gap-2 p-2 bg-gray-50 rounded border text-sm"
                      >
                        <FileText className="w-4 h-4 text-gray-400" />
                        <span className="flex-1 truncate">{attachment.name}</span>
                        <Badge variant="outline" className="text-xs uppercase">
                          {attachment.type}
                        </Badge>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {/* Note */}
              {selectedRequest.note && (
                <div className="border-t pt-3 space-y-2">
                  <h4 className="font-semibold text-sm">Notiz vom Kunden</h4>
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-sm text-gray-700">{selectedRequest.note}</p>
                  </div>
                </div>
              )}

              {/* Contact Details for In Bearbeitung and Abgeschlossen */}
              {showContactDetails && (
                <div className="border-t pt-3 space-y-3">
                  <h4 className="font-semibold text-sm">Kontaktdaten</h4>
                  <div className="flex items-center gap-2">
                    <Phone className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{selectedRequest.customerPhone}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <Mail className="w-4 h-4 text-gray-400" />
                    <span className="text-sm">{selectedRequest.customerEmail}</span>
                  </div>
                </div>
              )}

              {selectedRequest.status === "Neu" && (
                <div className="border-t pt-3 space-y-3">
                  <h4 className="font-semibold text-sm">Unverbindliches Angebot abgeben</h4>
                  <p className="text-xs text-gray-600">
                    Geben Sie eine Preisspanne für dieses Projekt an
                  </p>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1.5">
                      <Label className="text-xs">Von (€)</Label>
                      <div className="relative">
                        <Euro className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          type="number"
                          placeholder="z.B. 10000"
                          value={priceFrom}
                          onChange={(e) => setPriceFrom(e.target.value)}
                          className="pl-8"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <Label className="text-xs">Bis (€)</Label>
                      <div className="relative">
                        <Euro className="absolute left-2 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
                        <Input
                          type="number"
                          placeholder="z.B. 15000"
                          value={priceTo}
                          onChange={(e) => setPriceTo(e.target.value)}
                          className="pl-8"
                        />
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}

          <DialogFooter className="flex-col gap-2 sm:flex-col">
            {selectedRequest?.status === "Neu" && (
              <>
                <Button onClick={handleSubmitOffer} className="w-full">
                  Angebot abgeben
                </Button>
                <Button
                  variant="outline"
                  onClick={handleReject}
                  className="w-full border-red-200 text-red-600 hover:bg-red-50"
                >
                  Anfrage ablehnen
                </Button>
              </>
            )}
            {selectedRequest?.status !== "Neu" && (
              <Button variant="outline" onClick={() => setIsDetailOpen(false)} className="w-full">
                Schließen
              </Button>
            )}
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  );
}