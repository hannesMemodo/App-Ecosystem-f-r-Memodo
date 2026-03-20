import { useState } from "react";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Input } from "../components/ui/input";
import { Textarea } from "../components/ui/textarea";
import { Badge } from "../components/ui/badge";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "../components/ui/tabs";
import { 
  Search, 
  MessageCircle, 
  Phone, 
  Mail, 
  FileText,
  Clock,
  CheckCircle,
  Book,
  Video,
  Download
} from "lucide-react";
import { toast } from "sonner";

interface KnowledgeBaseArticle {
  id: string;
  title: string;
  category: string;
  content: string;
  views: number;
  helpful: number;
  type: "article" | "video" | "pdf";
}

const knowledgeBase: KnowledgeBaseArticle[] = [
  {
    id: "KB-001",
    title: "Installation einer PV-Anlage: Schritt-für-Schritt Anleitung",
    category: "Solar",
    content: "Vollständige Anleitung zur fachgerechten Installation von Photovoltaikanlagen...",
    views: 1243,
    helpful: 198,
    type: "article",
  },
  {
    id: "KB-002",
    title: "Wallbox Installation und Konfiguration",
    category: "Ladestation",
    content: "Wie Sie eine Wallbox fachgerecht installieren und konfigurieren...",
    views: 876,
    helpful: 145,
    type: "video",
  },
  {
    id: "KB-003",
    title: "Dimensionierung von Batteriespeichern",
    category: "Speicher",
    content: "Berechnung der optimalen Speichergröße für verschiedene Anwendungen...",
    views: 654,
    helpful: 112,
    type: "article",
  },
  {
    id: "KB-004",
    title: "Wechselrichter Troubleshooting Guide",
    category: "Wechselrichter",
    content: "Häufige Probleme und deren Lösungen bei Wechselrichtern...",
    views: 523,
    helpful: 89,
    type: "pdf",
  },
  {
    id: "KB-005",
    title: "Sicherheitsvorschriften für PV-Installationen",
    category: "Sicherheit",
    content: "Wichtige Sicherheitsaspekte und gesetzliche Anforderungen...",
    views: 892,
    helpful: 156,
    type: "article",
  },
  {
    id: "KB-006",
    title: "Optimierung der Eigenverbrauchsquote",
    category: "Optimierung",
    content: "Tipps zur Maximierung des Eigenverbrauchs von Solarstrom...",
    views: 734,
    helpful: 121,
    type: "video",
  },
];

export default function Support() {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("Alle");
  const [supportMessage, setSupportMessage] = useState("");
  const [supportSubject, setSupportSubject] = useState("");

  const categories = ["Alle", ...new Set(knowledgeBase.map(a => a.category))];

  const filteredArticles = knowledgeBase.filter(article => {
    const matchesSearch = article.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         article.content.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = selectedCategory === "Alle" || article.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  const handleSupportSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!supportSubject || !supportMessage) {
      toast.error("Bitte füllen Sie alle Felder aus");
      return;
    }
    toast.success("Support-Anfrage wurde gesendet! Wir melden uns innerhalb von 24 Stunden.");
    setSupportSubject("");
    setSupportMessage("");
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case "video":
        return <Video className="w-4 h-4" />;
      case "pdf":
        return <Download className="w-4 h-4" />;
      default:
        return <FileText className="w-4 h-4" />;
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-2xl font-bold">Support</h2>
        <p className="text-sm text-gray-600 mt-1">Hilfe & Wissensdatenbank</p>
      </div>

      {/* Quick Contact Cards */}
      <div className="grid grid-cols-3 gap-3">
        <Card className="active:scale-95 transition-transform">
          <CardContent className="p-4 text-center">
            <div className="bg-blue-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Phone className="w-5 h-5 text-blue-600" />
            </div>
            <p className="text-xs font-medium mb-1">Telefon</p>
            <p className="text-xs text-gray-600">Mo-Fr 8-18h</p>
          </CardContent>
        </Card>

        <Card className="active:scale-95 transition-transform">
          <CardContent className="p-4 text-center">
            <div className="bg-green-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <Mail className="w-5 h-5 text-green-600" />
            </div>
            <p className="text-xs font-medium mb-1">E-Mail</p>
            <p className="text-xs text-gray-600">24h Antwort</p>
          </CardContent>
        </Card>

        <Card className="active:scale-95 transition-transform">
          <CardContent className="p-4 text-center">
            <div className="bg-purple-50 w-10 h-10 rounded-full flex items-center justify-center mx-auto mb-2">
              <MessageCircle className="w-5 h-5 text-purple-600" />
            </div>
            <p className="text-xs font-medium mb-1">Live Chat</p>
            <p className="text-xs text-gray-600">Sofort</p>
          </CardContent>
        </Card>
      </div>

      {/* Chatbot Teaser */}
      <Card className="bg-gradient-to-r from-blue-600 to-purple-600 text-white border-0">
        <CardContent className="p-4">
          <div className="flex items-start gap-3">
            <MessageCircle className="w-6 h-6 mt-1 shrink-0" />
            <div>
              <h3 className="font-bold mb-1">KI-Chatbot kommt bald!</h3>
              <p className="text-sm text-blue-100">
                Schnellere Antworten, optimierte Einkäufe und einfacher Zugriff auf Wissen.
              </p>
              <Badge className="bg-white text-blue-600 mt-2 text-xs">In Entwicklung</Badge>
            </div>
          </div>
        </CardContent>
      </Card>

      <Tabs defaultValue="knowledge" className="space-y-4">
        <TabsList className="grid grid-cols-2 w-full">
          <TabsTrigger value="knowledge">
            <Book className="w-4 h-4 mr-2" />
            Wissen
          </TabsTrigger>
          <TabsTrigger value="contact">
            <MessageCircle className="w-4 h-4 mr-2" />
            Kontakt
          </TabsTrigger>
        </TabsList>

        <TabsContent value="knowledge" className="space-y-4">
          {/* Search */}
          <div className="relative">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
            <Input
              placeholder="Wissensdatenbank durchsuchen..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="pl-10"
            />
          </div>

          {/* Categories */}
          <div className="flex gap-2 overflow-x-auto pb-2">
            {categories.map(cat => (
              <Button
                key={cat}
                variant={selectedCategory === cat ? "default" : "outline"}
                size="sm"
                onClick={() => setSelectedCategory(cat)}
                className="whitespace-nowrap text-xs"
              >
                {cat}
              </Button>
            ))}
          </div>

          {/* Knowledge Base Articles */}
          <div className="space-y-3">
            {filteredArticles.map(article => (
              <Card key={article.id} className="active:scale-95 transition-transform">
                <CardHeader className="pb-3">
                  <div className="flex items-start justify-between mb-2">
                    <Badge variant="outline" className="text-xs">{article.category}</Badge>
                    <div className="flex items-center gap-1 text-gray-600">
                      {getTypeIcon(article.type)}
                    </div>
                  </div>
                  <CardTitle className="text-base">{article.title}</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between text-xs text-gray-600">
                    <span>{article.views} Aufrufe</span>
                    <span className="flex items-center gap-1">
                      <CheckCircle className="w-3 h-3 text-green-600" />
                      {article.helpful}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          {filteredArticles.length === 0 && (
            <Card>
              <CardContent className="p-8 text-center">
                <p className="text-sm text-gray-600">Keine Artikel gefunden.</p>
              </CardContent>
            </Card>
          )}
        </TabsContent>

        <TabsContent value="contact" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Support-Anfrage</CardTitle>
              <CardDescription className="text-xs">
                Antwort innerhalb von 24 Stunden
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSupportSubmit} className="space-y-3">
                <div className="space-y-2">
                  <label className="text-sm font-medium">Betreff</label>
                  <Input
                    placeholder="Ihr Anliegen"
                    value={supportSubject}
                    onChange={(e) => setSupportSubject(e.target.value)}
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium">Nachricht</label>
                  <Textarea
                    placeholder="Beschreiben Sie Ihr Problem..."
                    value={supportMessage}
                    onChange={(e) => setSupportMessage(e.target.value)}
                    rows={5}
                  />
                </div>
                <Button type="submit" className="w-full">
                  Anfrage senden
                </Button>
              </form>
            </CardContent>
          </Card>

          {/* Contact Info */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">Kontaktinformationen</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3">
                <Phone className="w-5 h-5 text-blue-600" />
                <div>
                  <p className="font-medium text-sm">+49 800 123 4567</p>
                  <p className="text-xs text-gray-600">Mo-Fr, 8:00-18:00 Uhr</p>
                </div>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="w-5 h-5 text-green-600" />
                <div>
                  <p className="font-medium text-sm">support@memodo.de</p>
                  <p className="text-xs text-gray-600">24h Antwortzeit</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}