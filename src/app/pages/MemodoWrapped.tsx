import { useState } from "react";
import { Card, CardContent } from "../components/ui/card";
import { Button } from "../components/ui/button";
import { Badge } from "../components/ui/badge";
import { Progress } from "../components/ui/progress";
import { motion, AnimatePresence } from "motion/react";
import { 
  ChevronRight, 
  ChevronLeft, 
  Share2, 
  Download,
  TrendingUp,
  Package,
  DollarSign,
  Award,
  Calendar,
  Zap
} from "lucide-react";

const wrappedData = {
  year: 2025,
  totalOrders: 156,
  totalSpent: 124580,
  totalSaved: 18750,
  topCategory: "Solar",
  topManufacturer: "SunPower",
  favoriteProduct: "Solar Panel 400W Monokristallin",
  mostOrderedMonth: "Juni",
  avgOrderValue: 798,
  rank: "Gold Partner",
  percentile: 5,
  growth: 45,
  categories: [
    { name: "Solar", orders: 85, spent: 67200 },
    { name: "Wechselrichter", orders: 32, spent: 28400 },
    { name: "Speicher", orders: 18, spent: 18900 },
    { name: "Ladestation", orders: 21, spent: 10080 },
  ],
  monthlyOrders: [12, 15, 18, 14, 16, 22, 18, 11, 9, 8, 7, 6],
  achievements: [
    { title: "Früher Vogel", description: "Erste Bestellung im Januar", icon: "🌅" },
    { title: "Großauftrag", description: "Bestellung über €10,000", icon: "💰" },
    { title: "Treuer Kunde", description: "12 Monate in Folge bestellt", icon: "🏆" },
    { title: "Umwelt-Champion", description: "100+ Solar Panels bestellt", icon: "🌱" },
  ],
};

export default function MemodoWrapped() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides = [
    // Intro Slide
    {
      id: "intro",
      content: (
        <div className="text-center space-y-6 p-8">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ duration: 0.5, type: "spring" }}
          >
            <h1 className="text-6xl font-bold bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
              memodo
            </h1>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h2 className="text-4xl font-bold">Wrapped {wrappedData.year}</h2>
            <p className="text-xl text-gray-600 mt-4">Ihr Jahr in Zahlen</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="flex justify-center gap-2 mt-8"
          >
            {Array.from({ length: 8 }).map((_, i) => (
              <div
                key={i}
                className="w-2 h-2 rounded-full bg-gradient-to-r from-purple-600 to-blue-600"
                style={{
                  animation: `pulse 1.5s ease-in-out ${i * 0.1}s infinite`,
                }}
              />
            ))}
          </motion.div>
        </div>
      ),
    },
    // Total Orders
    {
      id: "orders",
      content: (
        <div className="text-center space-y-6 p-8">
          <Package className="w-20 h-20 mx-auto text-blue-600" />
          <h2 className="text-2xl font-medium text-gray-600">In {wrappedData.year} haben Sie</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <p className="text-7xl font-bold text-blue-600">{wrappedData.totalOrders}</p>
          </motion.div>
          <p className="text-2xl font-medium">Bestellungen aufgegeben</p>
          <p className="text-gray-600">
            Das sind durchschnittlich {Math.round(wrappedData.totalOrders / 12)} Bestellungen pro Monat!
          </p>
        </div>
      ),
    },
    // Total Spent
    {
      id: "spent",
      content: (
        <div className="text-center space-y-6 p-8">
          <DollarSign className="w-20 h-20 mx-auto text-green-600" />
          <h2 className="text-2xl font-medium text-gray-600">Ihr Gesamtumsatz</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <p className="text-6xl font-bold text-green-600">
              €{wrappedData.totalSpent.toLocaleString()}
            </p>
          </motion.div>
          <p className="text-xl text-gray-600">
            Durchschnittlicher Bestellwert: €{wrappedData.avgOrderValue}
          </p>
          <div className="bg-green-50 rounded-lg p-4 mt-4">
            <p className="text-green-900 font-medium">
              Sie haben €{wrappedData.totalSaved.toLocaleString()} gespart!
            </p>
          </div>
        </div>
      ),
    },
    // Top Category
    {
      id: "category",
      content: (
        <div className="text-center space-y-6 p-8">
          <Zap className="w-20 h-20 mx-auto text-yellow-600" />
          <h2 className="text-2xl font-medium text-gray-600">Ihre Lieblingskategorie</h2>
          <motion.div
            initial={{ rotateY: 90 }}
            animate={{ rotateY: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-6xl font-bold text-yellow-600">{wrappedData.topCategory}</p>
          </motion.div>
          <div className="space-y-3 mt-8">
            {wrappedData.categories.map((cat, index) => (
              <div key={cat.name} className="space-y-2">
                <div className="flex justify-between text-sm">
                  <span>{cat.name}</span>
                  <span className="font-medium">{cat.orders} Bestellungen</span>
                </div>
                <Progress value={(cat.orders / wrappedData.totalOrders) * 100} />
              </div>
            ))}
          </div>
        </div>
      ),
    },
    // Top Manufacturer
    {
      id: "manufacturer",
      content: (
        <div className="text-center space-y-6 p-8">
          <Award className="w-20 h-20 mx-auto text-purple-600" />
          <h2 className="text-2xl font-medium text-gray-600">Ihr bevorzugter Hersteller</h2>
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring" }}
          >
            <p className="text-6xl font-bold text-purple-600">{wrappedData.topManufacturer}</p>
          </motion.div>
          <p className="text-xl text-gray-600 mt-4">Ihr meistbestelltes Produkt:</p>
          <div className="bg-purple-50 rounded-lg p-6 max-w-md mx-auto">
            <p className="text-lg font-medium text-purple-900">{wrappedData.favoriteProduct}</p>
          </div>
        </div>
      ),
    },
    // Growth
    {
      id: "growth",
      content: (
        <div className="text-center space-y-6 p-8">
          <TrendingUp className="w-20 h-20 mx-auto text-blue-600" />
          <h2 className="text-2xl font-medium text-gray-600">Ihr Wachstum</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <p className="text-7xl font-bold text-blue-600">+{wrappedData.growth}%</p>
          </motion.div>
          <p className="text-xl text-gray-600">
            gegenüber dem Vorjahr
          </p>
          <div className="bg-blue-50 rounded-lg p-6 mt-8">
            <Calendar className="w-12 h-12 mx-auto text-blue-600 mb-4" />
            <p className="text-blue-900">
              Ihr aktivster Monat war <span className="font-bold">{wrappedData.mostOrderedMonth}</span>
            </p>
          </div>
        </div>
      ),
    },
    // Rank
    {
      id: "rank",
      content: (
        <div className="text-center space-y-6 p-8">
          <motion.div
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", stiffness: 100 }}
          >
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
              <Award className="w-20 h-20 text-white" />
            </div>
          </motion.div>
          <h2 className="text-2xl font-medium text-gray-600">Ihr Status</h2>
          <p className="text-5xl font-bold bg-gradient-to-r from-yellow-400 to-yellow-600 bg-clip-text text-transparent">
            {wrappedData.rank}
          </p>
          <p className="text-xl text-gray-600">
            Sie gehören zu den Top {wrappedData.percentile}% unserer Kunden!
          </p>
          <div className="bg-yellow-50 rounded-lg p-6 mt-8">
            <p className="text-yellow-900">
              Vielen Dank für Ihre Treue und Ihr Vertrauen in memodo!
            </p>
          </div>
        </div>
      ),
    },
    // Achievements
    {
      id: "achievements",
      content: (
        <div className="space-y-6 p-8">
          <h2 className="text-3xl font-bold text-center">Ihre Erfolge</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {wrappedData.achievements.map((achievement, index) => (
              <motion.div
                key={achievement.title}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border-2 border-blue-200">
                  <CardContent className="p-6">
                    <div className="text-4xl mb-3">{achievement.icon}</div>
                    <h3 className="font-bold text-lg mb-1">{achievement.title}</h3>
                    <p className="text-sm text-gray-600">{achievement.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    setDirection(1);
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setDirection(-1);
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
    }),
    center: {
      zIndex: 1,
      x: 0,
      opacity: 1,
    },
    exit: (direction: number) => ({
      zIndex: 0,
      x: direction < 0 ? 1000 : -1000,
      opacity: 0,
    }),
  };

  return (
    <div className="space-y-4">
      {/* Header */}
      <div className="text-center">
        <Badge className="bg-gradient-to-r from-purple-600 to-blue-600 mb-3 text-xs">
          Verfügbar bis 31. Januar 2026
        </Badge>
        <h2 className="text-2xl font-bold">Wrapped 2025</h2>
        <p className="text-sm text-gray-600 mt-1">Ihr Jahresrückblick</p>
      </div>

      {/* Main Slide Area */}
      <Card className="relative overflow-hidden" style={{ minHeight: '500px' }}>
        <AnimatePresence initial={false} custom={direction}>
          <motion.div
            key={currentSlide}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{
              x: { type: "spring", stiffness: 300, damping: 30 },
              opacity: { duration: 0.2 },
            }}
            className="absolute inset-0 flex items-center justify-center"
          >
            <CardContent className="w-full h-full flex items-center justify-center p-6">
              {slides[currentSlide].content}
            </CardContent>
          </motion.div>
        </AnimatePresence>

        {/* Navigation Buttons */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-3 px-4">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="rounded-full h-10 w-10"
          >
            <ChevronLeft className="w-5 h-5" />
          </Button>

          <div className="flex gap-1.5">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => {
                  setDirection(index > currentSlide ? 1 : -1);
                  setCurrentSlide(index);
                }}
                className={`h-1.5 rounded-full transition-all ${
                  index === currentSlide 
                    ? "w-6 bg-gradient-to-r from-purple-600 to-blue-600" 
                    : "w-1.5 bg-gray-300"
                }`}
              />
            ))}
          </div>

          <Button
            variant="outline"
            size="icon"
            onClick={nextSlide}
            disabled={currentSlide === slides.length - 1}
            className="rounded-full h-10 w-10"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </Card>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button variant="outline" size="sm">
          <Share2 className="w-4 h-4 mr-2" />
          Teilen
        </Button>
        <Button className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700" size="sm">
          <Download className="w-4 h-4 mr-2" />
          PDF Download
        </Button>
      </div>
    </div>
  );
}