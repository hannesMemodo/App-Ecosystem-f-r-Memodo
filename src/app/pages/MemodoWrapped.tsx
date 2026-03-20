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
  Zap,
  Sun,
  Leaf,
  Flame,
  Home,
  Car,
  Trophy,
  Target,
  Sparkles,
  Lightbulb,
  ShoppingCart
} from "lucide-react";
import { toast } from "sonner";

const wrappedData = {
  year: 2025,
  userName: "Hans P. Bexxter",
  totalOrders: 247,
  totalSpent: 438750,
  totalSaved: 67200,
  topCategory: "Module",
  topManufacturer: "AIKO Solar",
  favoriteProduct: "Solar Panel 500W Premium",
  mostOrderedMonth: "März",
  avgOrderValue: 1776,
  rank: "Diamond Partner",
  percentile: 1,
  growth: 156,

  // Solar-spezifische Daten
  totalKwp: 3847,
  totalPanels: 8642,
  co2Saved: 2847000, // kg CO2
  energyGenerated: 4682000, // kWh pro Jahr
  treesEquivalent: 142350,
  homesEquivalent: 1245,
  carsOffRoad: 618,

  // Kategorien
  categories: [
    { name: "Module", orders: 142, spent: 285600, kwp: 2890 },
    { name: "Wechselrichter", orders: 48, spent: 89400, kwp: 0 },
    { name: "Heimspeicher", orders: 28, spent: 126000, kwp: 0 },
    { name: "Ladestationen", orders: 29, spent: 18850, kwp: 0 },
  ],

  // Monatliche Bestellungen
  monthlyOrders: [18, 22, 42, 28, 24, 26, 21, 15, 19, 14, 12, 6],

  // Milestones
  milestones: [
    { month: "Januar", title: "Jahresauftakt", description: "18 Bestellungen zum Start", icon: "🎉" },
    { month: "März", title: "Rekordmonat", description: "42 Bestellungen - Ihr bester Monat!", icon: "🚀" },
    { month: "Mai", title: "1000 kWp erreicht", description: "Meilenstein überschritten", icon: "⚡" },
    { month: "August", title: "100. Bestellung", description: "Jahrhundert-Bestellung!", icon: "💯" },
    { month: "November", title: "Diamond Status", description: "Top 1% erreicht", icon: "💎" },
  ],

  // Achievements
  achievements: [
    { title: "Solar Champion", description: "Über 8.600 Module bestellt", icon: "🏆", color: "from-yellow-400 to-orange-500" },
    { title: "Klimaretter", description: "2.847 Tonnen CO₂ eingespart", icon: "🌍", color: "from-green-400 to-emerald-500" },
    { title: "Mega Deal", description: "Bestellung über €50.000", icon: "💰", color: "from-blue-400 to-cyan-500" },
    { title: "Treue-Legende", description: "12 Monate durchgehend aktiv", icon: "⭐", color: "from-purple-400 to-pink-500" },
    { title: "Früher Vogel", description: "15 Bestellungen vor 9 Uhr", icon: "🌅", color: "from-orange-400 to-red-500" },
    { title: "Innovator", description: "5 neue Produktkategorien getestet", icon: "🔬", color: "from-indigo-400 to-purple-500" },
  ],

  // Fun Facts
  funFacts: [
    "Sie haben genug Solar-Panels für ein kleines Dorf bestellt! 🏘️",
    "Ihre Bestellungen wiegen zusammen etwa 187 Tonnen - so viel wie 3 Lastwagen! 🚛",
    "Die von Ihnen bestellten Panels könnten eine Fläche von 6 Fußballfeldern bedecken! ⚽",
  ],

  // Shopping Habits
  favoriteOrderTime: "Vormittags (9-12 Uhr)",
  favoriteWeekday: "Dienstag",
  biggestOrder: 52847,
  longestStreak: 8, // Wochen in Folge
  firstOrderDate: "3. Januar 2025",
  lastOrderDate: "18. Dezember 2025",
};

export default function MemodoWrapped() {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [direction, setDirection] = useState(0);

  const slides = [
    // Intro
    {
      id: "intro",
      content: (
        <div className="text-center space-y-6 p-6">
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ duration: 0.8, type: "spring", bounce: 0.5 }}
          >
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-br from-blue-600 via-purple-600 to-pink-600 rounded-3xl flex items-center justify-center transform rotate-12">
              <Sparkles className="w-12 h-12 text-white" />
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <h1 className="text-5xl font-black bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 bg-clip-text text-transparent mb-2">
              memodo
            </h1>
            <h2 className="text-3xl font-bold text-gray-900">Wrapped {wrappedData.year}</h2>
            <p className="text-lg text-gray-600 mt-3">{wrappedData.userName}</p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
          >
            <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-4 mt-6 border-2 border-purple-200">
              <p className="text-sm font-semibold text-purple-900">Ihr Jahr in Zahlen</p>
              <p className="text-xs text-purple-700 mt-1">Eine Reise durch 2025</p>
            </div>
          </motion.div>
        </div>
      ),
    },

    // Solar Power (kWp) - SEITE 2
    {
      id: "kwp",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ duration: 1, type: "spring" }}
          >
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mb-4">
              <Sun className="w-14 h-14 text-white" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">Sie haben verbaut</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.3 }}
          >
            <p className="text-7xl font-black bg-gradient-to-r from-yellow-500 to-orange-500 bg-clip-text text-transparent">
              {wrappedData.totalKwp.toLocaleString()}
            </p>
          </motion.div>
          <p className="text-2xl font-bold text-gray-900">kWp Solarleistung</p>
          <div className="space-y-3 mt-4">
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border border-yellow-300">
              <p className="text-sm font-semibold text-orange-900">
                ☀️ {wrappedData.totalPanels.toLocaleString()} Solar-Module
              </p>
              <p className="text-xs text-orange-700 mt-2">
                Das sind {Math.round(wrappedData.totalPanels / 365)} Module pro Tag!
              </p>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
              <p className="text-xs text-green-700 mb-1">⚡ Genug Energie für</p>
              <p className="text-2xl font-black text-green-900">{wrappedData.homesEquivalent} Haushalte</p>
            </div>
          </div>
        </div>
      ),
    },

    // Total Orders
    {
      id: "orders",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            initial={{ scale: 0, rotate: 180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 150 }}
          >
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-4">
              <Package className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">In {wrappedData.year} haben Sie</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <p className="text-7xl font-black bg-gradient-to-r from-blue-600 to-cyan-600 bg-clip-text text-transparent">
              {wrappedData.totalOrders}
            </p>
          </motion.div>
          <p className="text-xl font-bold text-gray-900">Bestellungen aufgegeben</p>
          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 mt-4 border border-blue-200">
            <p className="text-sm font-semibold text-blue-900">
              ⚡ Durchschnittlich {Math.round(wrappedData.totalOrders / 12)} pro Monat
            </p>
            <p className="text-xs text-blue-700 mt-1">
              Das ist alle {Math.floor(365 / wrappedData.totalOrders)} Tage eine Bestellung!
            </p>
          </div>
        </div>
      ),
    },

    // Total Spent & Saved
    {
      id: "spent",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            initial={{ scale: 0, rotate: -90 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring" }}
          >
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center">
              <DollarSign className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">Ihr Gesamtumsatz</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <p className="text-6xl font-black bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent">
              €{wrappedData.totalSpent.toLocaleString()}
            </p>
          </motion.div>
          <div className="space-y-3 mt-4">
            <div className="bg-green-50 rounded-xl p-4 border border-green-200">
              <p className="text-sm text-green-700">Durchschnittlicher Bestellwert</p>
              <p className="text-2xl font-bold text-green-900">€{wrappedData.avgOrderValue.toLocaleString()}</p>
            </div>
            <div className="bg-gradient-to-r from-yellow-50 to-orange-50 rounded-xl p-4 border-2 border-yellow-300">
              <p className="text-xs text-orange-700 mb-1">🎉 Sie haben gespart</p>
              <p className="text-3xl font-black text-orange-600">€{wrappedData.totalSaved.toLocaleString()}</p>
            </div>
          </div>
        </div>
      ),
    },


    // CO2 Savings
    {
      id: "co2",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            animate={{
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-24 h-24 mx-auto bg-gradient-to-br from-green-500 to-teal-500 rounded-2xl flex items-center justify-center">
              <Leaf className="w-14 h-14 text-white" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">CO₂-Einsparung pro Jahr</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <p className="text-6xl font-black bg-gradient-to-r from-green-600 to-teal-600 bg-clip-text text-transparent">
              {(wrappedData.co2Saved / 1000).toLocaleString()}
            </p>
          </motion.div>
          <p className="text-2xl font-bold text-gray-900">Tonnen CO₂</p>
          <div className="space-y-2 mt-4">
            <div className="bg-green-50 rounded-xl p-3 border border-green-200">
              <p className="text-xs text-green-700 mb-1">Das entspricht</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl">🌳</span>
                <p className="text-lg font-bold text-green-900">{wrappedData.treesEquivalent.toLocaleString()} Bäumen</p>
              </div>
            </div>
            <div className="bg-blue-50 rounded-xl p-3 border border-blue-200">
              <p className="text-xs text-blue-700 mb-1">Oder</p>
              <div className="flex items-center justify-center gap-2">
                <span className="text-3xl">🚗</span>
                <p className="text-lg font-bold text-blue-900">{wrappedData.carsOffRoad} Autos weniger</p>
              </div>
            </div>
          </div>
        </div>
      ),
    },

    // Energy Generated
    {
      id: "energy",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            animate={{
              rotate: [0, 360],
            }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
          >
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-yellow-500 to-amber-500 rounded-full flex items-center justify-center">
              <Zap className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">Erzeugte Energie pro Jahr</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <p className="text-6xl font-black bg-gradient-to-r from-yellow-600 to-amber-600 bg-clip-text text-transparent">
              {(wrappedData.energyGenerated / 1000000).toFixed(1)}
            </p>
          </motion.div>
          <p className="text-2xl font-bold text-gray-900">Millionen kWh</p>
          <div className="bg-gradient-to-r from-yellow-50 to-amber-50 rounded-xl p-4 border border-yellow-300 mt-4">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Lightbulb className="w-5 h-5 text-yellow-600" />
              <p className="text-sm font-semibold text-yellow-900">Fun Fact</p>
            </div>
            <p className="text-xs text-yellow-800">
              Das reicht, um {wrappedData.homesEquivalent.toLocaleString()} Haushalte ein ganzes Jahr lang mit Strom zu versorgen!
            </p>
          </div>
        </div>
      ),
    },

    // Top Category
    {
      id: "category",
      content: (
        <div className="text-center space-y-5 p-6">
          <ShoppingCart className="w-16 h-16 mx-auto text-purple-600" />
          <h2 className="text-lg font-semibold text-gray-700">Ihre Lieblingskategorie</h2>
          <motion.div
            initial={{ rotateY: 90 }}
            animate={{ rotateY: 0 }}
            transition={{ duration: 0.6 }}
          >
            <p className="text-5xl font-black text-purple-600">{wrappedData.topCategory}</p>
          </motion.div>
          <div className="space-y-2.5 mt-6">
            {wrappedData.categories.map((cat) => (
              <div key={cat.name} className="space-y-1.5">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{cat.name}</span>
                  <span className="text-gray-600">{cat.orders}×</span>
                </div>
                <Progress value={(cat.orders / wrappedData.totalOrders) * 100} className="h-2" />
              </div>
            ))}
          </div>
        </div>
      ),
    },

    // Top Manufacturer & Product
    {
      id: "manufacturer",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1, rotate: 360 }}
            transition={{ type: "spring" }}
          >
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center">
              <Award className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">Ihr Top-Hersteller</h2>
          <motion.div
            initial={{ x: -100, opacity: 0 }}
            animate={{ x: 0, opacity: 1 }}
            transition={{ type: "spring" }}
          >
            <p className="text-5xl font-black bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
              {wrappedData.topManufacturer}
            </p>
          </motion.div>
          <div className="bg-purple-50 rounded-xl p-5 border-2 border-purple-200 mt-6">
            <p className="text-xs text-purple-600 mb-2">🏆 Meistbestelltes Produkt</p>
            <p className="text-sm font-bold text-purple-900">{wrappedData.favoriteProduct}</p>
          </div>
        </div>
      ),
    },

    // Growth
    {
      id: "growth",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            initial={{ y: 50 }}
            animate={{ y: 0 }}
            transition={{ type: "spring" }}
          >
            <TrendingUp className="w-20 h-20 mx-auto text-blue-600" />
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">Ihr Wachstum</h2>
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: "spring", delay: 0.2 }}
          >
            <p className="text-7xl font-black text-blue-600">+{wrappedData.growth}%</p>
          </motion.div>
          <p className="text-lg text-gray-600">gegenüber 2024</p>
          <div className="space-y-3 mt-6">
            <div className="bg-blue-50 rounded-xl p-4 border border-blue-200">
              <Calendar className="w-8 h-8 mx-auto text-blue-600 mb-2" />
              <p className="text-sm text-blue-900">
                Rekordmonat: <span className="font-bold">{wrappedData.mostOrderedMonth}</span>
              </p>
              <p className="text-xs text-blue-700 mt-1">42 Bestellungen 🚀</p>
            </div>
          </div>
        </div>
      ),
    },

    // Rank/Status
    {
      id: "rank",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            initial={{ rotate: -180, scale: 0 }}
            animate={{ rotate: 0, scale: 1 }}
            transition={{ type: "spring", duration: 1 }}
          >
            <div className="w-32 h-32 mx-auto bg-gradient-to-br from-cyan-400 via-blue-500 to-purple-600 rounded-full flex items-center justify-center shadow-2xl">
              <Trophy className="w-20 h-20 text-white" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">Ihr Elite-Status</h2>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <p className="text-5xl font-black bg-gradient-to-r from-cyan-400 via-blue-500 to-purple-600 bg-clip-text text-transparent">
              {wrappedData.rank}
            </p>
          </motion.div>
          <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-2xl p-5 border-2 border-purple-300 mt-4">
            <p className="text-3xl font-black text-purple-600 mb-2">Top {wrappedData.percentile}%</p>
            <p className="text-sm text-purple-800">Sie gehören zur absoluten Elite unserer Kunden!</p>
          </div>
          <p className="text-xs text-gray-600 mt-4">💎 Exklusive Benefits & VIP-Support inklusive</p>
        </div>
      ),
    },

    // Milestones
    {
      id: "milestones",
      content: (
        <div className="space-y-4 p-6">
          <div className="text-center mb-6">
            <Target className="w-12 h-12 mx-auto text-blue-600 mb-2" />
            <h2 className="text-2xl font-bold text-gray-900">2025 Highlights</h2>
          </div>
          <div className="space-y-2.5 max-h-96 overflow-y-auto">
            {wrappedData.milestones.map((milestone, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4 border-l-4 border-blue-500">
                  <div className="flex items-start gap-3">
                    <span className="text-3xl">{milestone.icon}</span>
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-1">
                        <p className="font-bold text-sm text-gray-900">{milestone.title}</p>
                        <Badge variant="outline" className="text-xs">{milestone.month}</Badge>
                      </div>
                      <p className="text-xs text-gray-600">{milestone.description}</p>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ),
    },

    // Shopping Habits
    {
      id: "habits",
      content: (
        <div className="text-center space-y-5 p-6">
          <motion.div
            animate={{
              rotate: [0, 10, -10, 0],
            }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <div className="w-20 h-20 mx-auto bg-gradient-to-br from-pink-500 to-rose-500 rounded-2xl flex items-center justify-center">
              <Calendar className="w-10 h-10 text-white" />
            </div>
          </motion.div>
          <h2 className="text-xl font-semibold text-gray-700">Ihre Bestellgewohnheiten</h2>
          <div className="space-y-3 mt-4">
            <div className="bg-gradient-to-r from-blue-50 to-cyan-50 rounded-xl p-4 border border-blue-200">
              <p className="text-xs text-blue-700 mb-1">⏰ Lieblings-Bestellzeit</p>
              <p className="text-lg font-bold text-blue-900">{wrappedData.favoriteOrderTime}</p>
            </div>
            <div className="bg-gradient-to-r from-purple-50 to-pink-50 rounded-xl p-4 border border-purple-200">
              <p className="text-xs text-purple-700 mb-1">📅 Lieblings-Wochentag</p>
              <p className="text-lg font-bold text-purple-900">{wrappedData.favoriteWeekday}</p>
            </div>
            <div className="bg-gradient-to-r from-orange-50 to-red-50 rounded-xl p-4 border border-orange-200">
              <p className="text-xs text-orange-700 mb-1">💪 Längste Bestell-Serie</p>
              <p className="text-lg font-bold text-orange-900">{wrappedData.longestStreak} Wochen in Folge</p>
            </div>
            <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 border-2 border-green-300">
              <p className="text-xs text-green-700 mb-1">🏆 Größte Einzelbestellung</p>
              <p className="text-2xl font-black text-green-900">€{wrappedData.biggestOrder.toLocaleString()}</p>
            </div>
          </div>
        </div>
      ),
    },

    // Fun Facts
    {
      id: "funfacts",
      content: (
        <div className="space-y-5 p-6">
          <div className="text-center mb-4">
            <Sparkles className="w-12 h-12 mx-auto text-purple-600 mb-2" />
            <h2 className="text-2xl font-bold text-gray-900">Wussten Sie schon?</h2>
          </div>
          <div className="space-y-3">
            {wrappedData.funFacts.map((fact, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.2 }}
              >
                <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-5 border-2 border-purple-200">
                  <p className="text-sm font-medium text-gray-800 text-center leading-relaxed">
                    {fact}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      ),
    },

    // Achievements (Finale Slide)
    {
      id: "achievements",
      content: (
        <div className="space-y-4 p-6">
          <div className="text-center mb-4">
            <motion.div
              animate={{
                rotate: [0, 10, -10, 0],
                scale: [1, 1.1, 1],
              }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <Trophy className="w-12 h-12 mx-auto text-yellow-600 mb-2" />
            </motion.div>
            <h2 className="text-2xl font-bold text-gray-900">Ihre Erfolge</h2>
            <p className="text-xs text-gray-600 mt-1">{wrappedData.achievements.length} Achievements freigeschaltet! 🎉</p>
          </div>
          <div className="grid grid-cols-2 gap-3">
            {wrappedData.achievements.map((achievement, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className={`bg-gradient-to-br ${achievement.color} border-0 shadow-lg`}>
                  <CardContent className="p-4">
                    <div className="text-3xl mb-2 text-center">{achievement.icon}</div>
                    <h3 className="font-bold text-xs text-white text-center mb-1">{achievement.title}</h3>
                    <p className="text-[10px] text-white/90 text-center leading-tight">{achievement.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="text-center mt-4 pt-4 border-t border-gray-200"
          >
            <p className="text-sm font-semibold text-purple-900 mb-1">
              Danke für ein fantastisches Jahr 2025! 🎊
            </p>
            <p className="text-xs text-purple-700">
              Gemeinsam für eine nachhaltige Zukunft ☀️🌱
            </p>
          </motion.div>
        </div>
      ),
    },
  ];

  const nextSlide = () => {
    if (currentSlide < slides.length - 1) {
      setDirection(1);
      setCurrentSlide(currentSlide + 1);
    }
  };

  const prevSlide = () => {
    if (currentSlide > 0) {
      setDirection(-1);
      setCurrentSlide(currentSlide - 1);
    }
  };

  const variants = {
    enter: (direction: number) => ({
      x: direction > 0 ? 1000 : -1000,
      opacity: 0,
      zIndex: 0,
    }),
    center: {
      zIndex: 10,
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
    <div className="space-y-4 pb-4">
      {/* Header */}
      <div className="text-center">
        <Badge className="bg-gradient-to-r from-purple-600 to-pink-600 mb-3 text-xs shadow-lg">
          ✨ Verfügbar bis 31. Januar 2026
        </Badge>
        <h2 className="text-2xl font-black bg-gradient-to-r from-blue-600 to-purple-600 bg-clip-text text-transparent">
          Wrapped 2025
        </h2>
        <p className="text-sm text-gray-600 mt-1">Ihr persönlicher Jahresrückblick</p>
      </div>

      {/* Main Slide Area */}
      <div className="relative">
        <Card className="relative overflow-hidden shadow-xl" style={{ minHeight: '550px' }}>
          <AnimatePresence initial={false} custom={direction} mode="wait">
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
              <CardContent className="w-full h-full flex items-center justify-center">
                {slides[currentSlide].content}
              </CardContent>
            </motion.div>
          </AnimatePresence>
        </Card>

        {/* Navigation - Outside Card */}
        <div className="absolute bottom-4 left-0 right-0 flex justify-center items-center gap-3 px-4 z-50 pointer-events-auto">
          <Button
            variant="outline"
            size="icon"
            onClick={prevSlide}
            disabled={currentSlide === 0}
            className="rounded-full h-10 w-10 shadow-lg bg-white hover:bg-gray-100"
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
                    ? "w-6 bg-gradient-to-r from-blue-600 to-purple-600"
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
            className="rounded-full h-10 w-10 shadow-lg bg-white hover:bg-gray-100"
          >
            <ChevronRight className="w-5 h-5" />
          </Button>
        </div>
      </div>

      {/* Progress */}
      <div className="text-center text-xs text-gray-500">
        Slide {currentSlide + 1} von {slides.length}
      </div>

      {/* Action Buttons */}
      <div className="grid grid-cols-2 gap-3">
        <Button
          variant="outline"
          size="sm"
          onClick={() => toast.info("Teilen-Funktion in Demo nicht verfügbar")}
          className="shadow-sm"
        >
          <Share2 className="w-4 h-4 mr-2" />
          Teilen
        </Button>
        <Button
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 shadow-sm"
          size="sm"
          onClick={() => toast.success("PDF wird erstellt...")}
        >
          <Download className="w-4 h-4 mr-2" />
          PDF Download
        </Button>
      </div>
    </div>
  );
}
