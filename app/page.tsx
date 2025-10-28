"use client"

import type React from "react"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import CameraScanner from "@/components/camera-scanner"
import DocumentUpload from "@/components/document-upload"
import {
  MessageCircle,
  Send,
  Map,
  TreePine,
  Volume2,
  Languages,
  Satellite,
  Shield,
  AlertTriangle,
  Wifi,
  Bell,
  Activity,
  Database,
  Zap,
  Eye,
  CheckCircle,
  Clock,
  Download,
  BarChart3,
  TrendingUp,
  Maximize2,
  LogIn,
  Camera,
  MapPin,
  Phone,
  FileText,
  Thermometer,
  Droplets,
  WifiOff,
  Signal,
  Battery,
  Bluetooth,
  X,
  QrCode,
  Upload,
  Locate,
  RefreshCw,
  User,
  Filter,
  Globe,
  Brain,
} from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Input } from "@/components/ui/input"

// Mock components (replace with actual imports if they exist)
const AuthModal = ({ isOpen, onClose, onLogin }: any) => {
  const [activeTab, setActiveTab] = useState("public")
  const [governmentId, setGovernmentId] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)

  if (!isOpen) return null

  const handleGoogleLogin = () => {
    onLogin("public", { name: "Public User" })
    onClose()
  }

  const handleGovernmentLogin = () => {
    if (governmentId && password) {
      onLogin("government", { name: "Government Officer" })
      onClose()
    }
  }

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 overflow-hidden">
        {/* Header */}
        <div className="p-6 text-center border-b">
          <div className="flex items-center justify-center space-x-3 mb-2">
            <div className="w-8 h-8 bg-gradient-to-br from-green-600 to-blue-600 rounded-lg flex items-center justify-center">
              <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24">
                <path d="M12 2L2 7v10c0 5.55 3.84 9.74 9 11 5.16-1.26 9-5.45 9-11V7l-10-5z" />
              </svg>
            </div>
            <h2 className="text-xl font-semibold text-gray-900">TribalGuard Login</h2>
          </div>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b">
          <button
            onClick={() => setActiveTab("government")}
            className={`flex-1 py-3 px-4 text-sm font-medium ${
              activeTab === "government"
                ? "text-gray-900 border-b-2 border-green-600 bg-gray-50"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Government
          </button>
          <button
            onClick={() => setActiveTab("public")}
            className={`flex-1 py-3 px-4 text-sm font-medium ${
              activeTab === "public"
                ? "text-gray-900 border-b-2 border-green-600 bg-gray-50"
                : "text-gray-500 hover:text-gray-700"
            }`}
          >
            Public
          </button>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === "public" ? (
            <div className="space-y-4">
              <p className="text-sm text-gray-600 text-center mb-6">
                Sign in with your Google account to access public services
              </p>
              <button
                onClick={handleGoogleLogin}
                className="w-full bg-black text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-gray-800 transition-colors"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
                  <path
                    d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                    fill="#4285F4"
                  />
                  <path
                    d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                    fill="#34A853"
                  />
                  <path
                    d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                    fill="#FBBC05"
                  />
                  <path
                    d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                    fill="#EA4335"
                  />
                </svg>
                <span>Continue with Google</span>
              </button>
            </div>
          ) : (
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Government ID</label>
                <input
                  type="text"
                  value={governmentId}
                  onChange={(e) => setGovernmentId(e.target.value)}
                  placeholder="Enter your government ID"
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-900 mb-2">Password</label>
                <div className="relative">
                  <input
                    type={showPassword ? "text" : "password"}
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Enter your password"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent pr-10"
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  >
                    <Eye className="h-4 w-4 text-gray-400" />
                  </button>
                </div>
              </div>
              <button
                onClick={handleGovernmentLogin}
                className="w-full bg-black text-white py-3 px-4 rounded-lg font-medium flex items-center justify-center space-x-2 hover:bg-gray-800 transition-colors"
              >
                <User className="w-4 h-4" />
                <span>Sign In as Officer</span>
              </button>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-6 pt-0">
          <button onClick={onClose} className="w-full text-gray-600 hover:text-gray-800 font-medium">
            Cancel
          </button>
        </div>
      </div>
    </div>
  )
}

export default function TribalGuardDashboard() {
  const [activeTab, setActiveTab] = useState("overview")
  const [selectedMapLayer, setSelectedMapLayer] = useState("satellite")
  const [selectedLanguage, setSelectedLanguage] = useState("en")
  const [currentLanguage, setCurrentLanguage] = useState("en")
  const [isBluetoothConnected, setIsBluetoothConnected] = useState(false)
  const [bluetoothDevice, setBluetoothDevice] = useState<BluetoothDevice | null>(null)
  const [isVoiceActive, setIsVoiceActive] = useState(false)
  const [isListening, setIsListening] = useState(false)
  const [isSpeaking, setIsSpeaking] = useState(false)
  const [voiceInput, setVoiceInput] = useState("")
  const [chatInput, setChatInput] = useState("")
  const [input, setInput] = useState("")
  const [isLoading, setIsLoading] = useState(false)
  const [isAuthModalOpen, setIsAuthModalOpen] = useState(false)
  const [user, setUser] = useState<any>(null)
  const [sosActive, setSosActive] = useState(false)
  const [isCameraScannerOpen, setIsCameraScannerOpen] = useState(false)
  const [isDocumentUploadOpen, setIsDocumentUploadOpen] = useState(false)
  const [realTimeData, setRealTimeData] = useState({
    lastUpdate: new Date(),
    activeUsers: 1247,
    dataPoints: 15847,
    systemStatus: "operational",
    // Added new fields for overview card
    activeSensors: 27,
    alertsToday: 5,
    coverageArea: "15,000 sq km",
  })

  const languages = [
    { code: "en", name: "English", flag: "🇺🇸" },
    { code: "hi", name: "हिंदी", flag: "🇮🇳" },
    { code: "te", name: "తెలుగు", flag: "🇮🇳" },
    { code: "or", name: "ଓଡ଼ିଆ", flag: "🇮🇳" },
  ]

  interface SpeechRecognitionEvent {
    results: {
      [key: number]: {
        [key: number]: {
          transcript: string
        }
      }
    }
  }

  interface SpeechRecognition extends EventTarget {
    continuous: boolean
    interimResults: boolean
    lang: string
    start(): void
    stop(): void
    onresult: (event: SpeechRecognitionEvent) => void
    onerror: () => void
    onend: () => void
  }

  declare global {
    interface Window {
      webkitSpeechRecognition: new () => SpeechRecognition
      speechSynthesis: SpeechSynthesis
      AudioContext: typeof AudioContext
      webkitAudioContext: typeof AudioContext
    }
  }

  interface Message {
    id: string
    role: "user" | "assistant"
    content: string
    timestamp: Date
  }

  const recognitionRef = useRef<SpeechRecognition | null>(null)
  const synthRef = useRef<SpeechSynthesis | null>(null)

  const [messages, setMessages] = useState<Message[]>([
    {
      id: "1",
      role: "assistant",
      content:
        "Hello! I'm your AI assistant for tribal land protection and forest rights. I can help you with real-time monitoring, land documentation, environmental analysis, and traditional knowledge preservation. What would you like to know about today?",
      timestamp: new Date(),
    },
  ])

  const [chatMessagesState, setChatMessagesState] = useState<
    Array<{ sender: string; content: string; timestamp: string }>
  >([
    {
      sender: "assistant",
      content: "Hello! I'm your AI assistant for tribal land protection and forest rights. How can I help you today?",
      timestamp: "10:00 AM",
    },
  ])

  const [activeAlerts, setActiveAlerts] = useState(15)
  const [iotDevices, setIotDevices] = useState([
    {
      id: "MOT007-TRIPURI",
      type: "motion_sensor",
      location: "Santhal Tribal Village",
      battery: 85,
      status: "online",
      lastSeen: "2 min ago",
      value: "Motion Detected",
    },
    {
      id: "AIR006-TRIPURI",
      type: "air_quality",
      location: "Kondh Tribal Area",
      battery: 88,
      status: "online",
      lastSeen: "1 min ago",
      value: "AQI: 42 Good",
    },
    {
      id: "AUD003-GOND",
      type: "acoustic_sensor",
      location: "Gond Tribal Village",
      battery: 91,
      status: "online",
      lastSeen: "30 sec ago",
      value: "Sound Level: 35dB",
    },
    {
      id: "CAM005-KONDH",
      type: "camera",
      location: "Bhil Tribal Region",
      battery: 45,
      status: "online",
      lastSeen: "1 min ago",
      value: "Recording Active",
    },
    {
      id: "CAM001-BAIGA",
      type: "camera",
      location: "Baiga Tribal Area",
      battery: 85,
      status: "online",
      lastSeen: "45 sec ago",
      value: "No Activity",
    },
    {
      id: "SOS001-EMERGENCY",
      type: "sos_button",
      location: "Remote Forest Area",
      battery: 92,
      status: "standby",
      lastSeen: "5 min ago",
      value: "Ready",
    },
  ])

  const [satelliteFeeds, setSatelliteFeeds] = useState([
    { name: "Bhuvan ISRO", count: 5, color: "bg-orange-500" },
    { name: "Google Earth", count: 4, color: "bg-blue-500" },
    { name: "Sentinel-2", count: 4, color: "bg-green-500" },
    { name: "Landsat-8", count: 1, color: "bg-purple-500" },
    { name: "PlanetScope", count: 1, color: "bg-pink-500" },
  ])

  const [alertStats, setAlertStats] = useState({
    critical: 4,
    high: 3,
    investigating: 0,
    resolved: 1,
  })

  const monitoringPoints = [
    // Protected Areas (Green) - Major Tribal Reserves
    {
      id: 1,
      lat: 22.7196,
      lng: 80.9581,
      type: "protected",
      name: "Baiga Tribal Reserve, Dindori MP",
      status: "active",
    },
    {
      id: 2,
      lat: 20.9517,
      lng: 84.0985,
      type: "protected",
      name: "Kondh Hills Protected Area, Kalahandi Odisha",
      status: "active",
    },
    {
      id: 3,
      lat: 23.8315,
      lng: 91.2868,
      type: "protected",
      name: "Tripuri Autonomous District",
      status: "active",
    },
    {
      id: 4,
      lat: 20.1809,
      lng: 80.7982,
      type: "protected",
      name: "Gadchiroli Forest Reserve",
      status: "active",
    },

    // Monitored Zones (Yellow/Orange) - Active Tribal Settlements
    {
      id: 5,
      lat: 22.9734,
      lng: 80.1569,
      type: "monitored",
      name: "Gond Tribal Villages, Mandla MP",
      status: "monitoring",
    },
    {
      id: 6,
      lat: 17.9689,
      lng: 80.2941,
      type: "monitored",
      name: "Lambada Tanda, Warangal Telangana",
      status: "monitoring",
    },
    {
      id: 7,
      lat: 21.927,
      lng: 86.8083,
      type: "monitored",
      name: "Santhal Settlement, Mayurbhanj Odisha",
      status: "monitoring",
    },
    {
      id: 8,
      lat: 23.9408,
      lng: 91.9882,
      type: "monitored",
      name: "Reang Community, North Tripura",
      status: "monitoring",
    },
    {
      id: 9,
      lat: 20.15,
      lng: 80.7077,
      type: "monitored",
      name: "Madia Gond Villages, Gadchiroli",
      status: "monitoring",
    },

    // Alert Areas (Red) - Risk Zones in Tribal Areas
    {
      id: 10,
      lat: 23.3441,
      lng: 81.5615,
      type: "alert",
      name: "Deforestation Alert, Shahdol MP",
      status: "alert",
    },
    {
      id: 11,
      lat: 17.9689,
      lng: 79.1867,
      type: "alert",
      name: "Land Rights Issue, Adilabad Telangana",
      status: "alert",
    },
    {
      id: 12,
      lat: 21.5222,
      lng: 85.8261,
      type: "alert",
      name: "Mining Threat, Keonjhar Odisha",
      status: "alert",
    },

    // IoT Sensors (Blue) - Technology Infrastructure
    {
      id: 13,
      lat: 23.1815,
      lng: 79.9864,
      type: "sensor",
      name: "Forest Monitor, Jabalpur MP",
      status: "online",
    },
    {
      id: 14,
      lat: 19.9615,
      lng: 79.7186,
      type: "sensor",
      name: "Environmental Sensor, Chandrapur Telangana Border",
      status: "online",
    },
    {
      id: 15,
      lat: 20.27,
      lng: 85.84,
      type: "sensor",
      name: "Wildlife Monitor, Simlipal Odisha",
      status: "online",
    },
    {
      id: 16,
      lat: 19.8736,
      lng: 79.9961,
      type: "sensor",
      name: "Displacement Risk Monitor, Gadchiroli",
      status: "offline",
    },
  ]

  const riskZones = [
    {
      id: 1,
      lat: 23.2599,
      lng: 77.4126,
      intensity: 0.8,
      radius: 50,
      type: "deforestation",
      threat: "Illegal Logging",
      riskLevel: "Critical",
      probability: 85,
      area: "50 sq km",
    },
    {
      id: 2,
      lat: 17.385,
      lng: 78.4867,
      intensity: 0.9,
      radius: 40,
      type: "encroachment",
      threat: "Agricultural Expansion",
      riskLevel: "Critical",
      probability: 92,
      area: "40 sq km",
    },
    {
      id: 3,
      lat: 22.9734,
      lng: 78.6569,
      intensity: 0.7,
      radius: 35,
      type: "wildlife_threat",
      threat: "Poaching Activity",
      riskLevel: "High",
      probability: 78,
      area: "35 sq km",
    },
    {
      id: 4,
      lat: 20.2961,
      lng: 85.8245,
      intensity: 0.6,
      radius: 45,
      type: "water_scarcity",
      threat: "Drought Conditions",
      riskLevel: "High",
      probability: 65,
      area: "45 sq km",
    },
    {
      id: 5,
      lat: 24.634,
      lng: 93.9063,
      intensity: 0.5,
      radius: 30,
      type: "border_security",
      threat: "Illegal Infiltration",
      riskLevel: "Medium",
      probability: 55,
      area: "30 sq km",
    },
  ]

  const [riskZonesData, setRiskZonesData] = useState(riskZones) // Use state for riskZones

  // Mock data for IoT sensors and alerts
  const iotSensors = [
    {
      id: "MOT007-TRIPURI",
      name: "Motion Sensor",
      location: "Santhal Tribal Village",
      battery: 85,
      status: "Online",
      lastUpdate: "2 min ago",
      temperature: 25,
      humidity: 60,
      motion: true,
    },
    {
      id: "AIR006-TRIPURI",
      name: "Air Quality",
      location: "Kondh Tribal Area",
      battery: 88,
      status: "Online",
      lastUpdate: "1 min ago",
      temperature: 28,
      humidity: 65,
      motion: false,
    },
    {
      id: "AUD003-GOND",
      name: "Acoustic Sensor",
      location: "Gond Tribal Village",
      battery: 91,
      status: "Online",
      lastUpdate: "30 sec ago",
      temperature: 26,
      humidity: 62,
      motion: false,
    },
    {
      id: "CAM005-KONDH",
      name: "Camera",
      location: "Bhil Tribal Region",
      battery: 45,
      status: "Online",
      lastUpdate: "1 min ago",
      temperature: 27,
      humidity: 63,
      motion: true,
    },
    {
      id: "CAM001-BAIGA",
      name: "Camera",
      location: "Baiga Tribal Area",
      battery: 85,
      status: "Offline",
      lastUpdate: "5 min ago",
      temperature: 24,
      humidity: 58,
      motion: false,
    },
    {
      id: "SOS001-EMERGENCY",
      name: "SOS Button",
      location: "Remote Forest Area",
      battery: 92,
      status: "Online",
      lastUpdate: "5 min ago",
      temperature: 22,
      humidity: 55,
      motion: false,
    },
  ]

  const alerts = [
    {
      id: 1,
      title: "Motion Detected",
      description: "Unusual activity detected near the protected forest boundary.",
      location: "Baiga Forest Reserve",
      timestamp: "2 min ago",
      severity: "High",
    },
    {
      id: 2,
      title: "Air Quality Alert",
      description: "Particulate matter levels are elevated.",
      location: "Gond Village",
      timestamp: "15 min ago",
      severity: "Medium",
    },
    {
      id: 3,
      title: "Boundary Breach",
      description: "Unauthorized entry detected in Sector 7.",
      location: "Santhal Lands",
      timestamp: "1 hour ago",
      severity: "Critical",
    },
    {
      id: 4,
      title: "Camera Offline",
      description: "Camera unit at checkpoint 3 is not responding.",
      location: "Kondh Area",
      timestamp: "2 hours ago",
      severity: "Low",
    },
    {
      id: 5,
      title: "Deforestation Activity",
      description: "Satellite imagery indicates potential illegal logging.",
      location: "Kondh Sacred Grove",
      timestamp: "3 hours ago",
      severity: "High",
    },
  ]

  // Mock chat messages for the AI Assistant tab
  const chatMessages = [
    {
      sender: "assistant",
      content: "Hello! I'm your AI assistant for tribal land protection and forest rights. How can I help you today?",
      timestamp: "10:00 AM",
    },
    { sender: "user", content: "Tell me about the Forest Rights Act.", timestamp: "10:01 AM" },
    {
      sender: "assistant",
      content:
        "The Forest Rights Act (FRA) 2006 recognizes the rights of forest-dwelling tribal communities and other traditional forest dwellers to forest resources. It aims to empower these communities by granting them rights over forest land and resources. Would you like to know about specific provisions like Individual Forest Rights (IFR) or Community Forest Rights (CFR)?",
      timestamp: "10:02 AM",
    },
  ]

  const speakMessage = (text: string, language = "en") => {
    if ("speechSynthesis" in window) {
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language === "hi" ? "hi-IN" : language === "te" ? "te-IN" : language === "or" ? "or-IN" : "en-US"
      utterance.rate = 0.8
      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)
      window.speechSynthesis.speak(utterance)
    }
  }

  const startVoiceRecognition = () => {
    if ("webkitSpeechRecognition" in window) {
      const recognition = new window.webkitSpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang =
        currentLanguage === "hi"
          ? "hi-IN"
          : currentLanguage === "te"
            ? "te-IN"
            : currentLanguage === "or"
              ? "or-IN"
              : "en-US"

      recognition.onstart = () => {
        setIsListening(true)
        setVoiceInput("")
      }

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript
        setChatInput(transcript)
        handleSendMessage()
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current = recognition
      recognition.start()
    }
  }

  const connectBluetooth = async () => {
    try {
      if ("bluetooth" in navigator) {
        const device = await (navigator as any).bluetooth.requestDevice({
          filters: [
            { services: ["battery_service"] },
            { services: ["device_information"] },
            { namePrefix: "TribalGuard" },
            { namePrefix: "IoT" },
            { namePrefix: "Sensor" },
          ],
          optionalServices: ["battery_service", "device_information", "environmental_sensing", "generic_access"],
        })

        setBluetoothDevice(device)
        setIsBluetoothConnected(true)

        // Connect to GATT server
        const server = await device.gatt.connect()
        console.log("[v0] Bluetooth device connected:", device.name)

        // Set up disconnect handler
        device.addEventListener("gattserverdisconnected", () => {
          console.log("[v0] Bluetooth device disconnected")
          setIsBluetoothConnected(false)
          setBluetoothDevice(null)
        })

        // Simulate reading device characteristics
        setTimeout(() => {
          console.log("[v0] Reading device characteristics...")
        }, 1000)
      } else {
        alert("Bluetooth is not supported in this browser. Please use Chrome, Edge, or Opera.")
      }
    } catch (error) {
      console.error("[v0] Bluetooth connection failed:", error)
      alert("Failed to connect to Bluetooth device. Make sure the device is in pairing mode.")
    }
  }

  // Mock AI responses for different queries
  const getAIResponse = (input: string): string => {
    const lowerInput = input.toLowerCase()

    // Natural responses based on context
    if (lowerInput.includes("forest") || lowerInput.includes("वन") || lowerInput.includes("అడవి")) {
      return "Forest rights are fundamental to tribal communities. The Forest Rights Act 2006 recognizes individual and community rights over forest resources. Would you like specific information about claiming these rights?"
    }

    if (lowerInput.includes("land") || lowerInput.includes("भूमि") || lowerInput.includes("భూమి")) {
      return "Land documentation is crucial for protecting tribal rights. I can help you understand the process of land titling, survey settlements, and legal documentation required for land claims."
    }

    if (lowerInput.includes("alert") || lowerInput.includes("चेतावनी") || lowerInput.includes("హెచ్చరిక")) {
      return "I'm monitoring 15 active alerts across tribal areas. The most critical ones involve boundary breaches and deforestation activities. Would you like details on any specific alert?"
    }

    if (lowerInput.includes("sensor") || lowerInput.includes("सेंसर") || lowerInput.includes("సెన్సార్")) {
      return "Our IoT network includes 6 active sensors monitoring motion, air quality, and acoustic patterns. All sensors are currently online with battery levels above 45%. Any specific sensor data you need?"
    }

    return "I'm here to help with tribal land protection, forest rights, environmental monitoring, and traditional knowledge preservation. What specific information do you need?"
  }

  const handleSendMessage = () => {
    if (chatInput.trim()) {
      const newMessage = {
        sender: "user",
        content: chatInput,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      }
      setChatMessagesState([...chatMessagesState, newMessage])
      setChatInput("")

      // Simulate AI response
      setTimeout(() => {
        const aiResponse = {
          sender: "assistant",
          content: getAIResponse(chatInput),
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        }
        setChatMessagesState((prev) => [...prev, aiResponse])
      }, 1000)
    }
  }

  const handleScanResult = (result: string, type: "qr" | "face") => {
    console.log(`Scan result (${type}):`, result)
    // Handle scan result here
  }

  const handleDocumentUpload = (files: File[], metadata: any) => {
    console.log("Documents uploaded:", files, metadata)
    // Handle document upload here
  }

  const triggerSOS = () => {
    setSosActive(true)

    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)()

      // Create multiple beeps for better alert
      const createBeep = (frequency: number, duration: number, delay: number) => {
        setTimeout(() => {
          const oscillator = audioContext.createOscillator()
          const gainNode = audioContext.createGain()

          oscillator.connect(gainNode)
          gainNode.connect(audioContext.destination)

          oscillator.frequency.value = frequency
          oscillator.type = "sine"
          gainNode.gain.setValueAtTime(0.5, audioContext.currentTime)
          gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + duration)

          oscillator.start(audioContext.currentTime)
          oscillator.stop(audioContext.currentTime + duration)
        }, delay)
      }

      // Create urgent beeping pattern
      createBeep(800, 0.2, 0) // First beep
      createBeep(1000, 0.2, 300) // Second beep
      createBeep(800, 0.2, 600) // Third beep
      createBeep(1000, 0.3, 900) // Final longer beep
    } catch (error) {
      console.log("[v0] AudioContext not supported, using fallback alert")
      // Fallback for browsers that don't support AudioContext
      alert("🚨 SOS ACTIVATED! Emergency alert triggered.")
    }

    // Auto-reset after 10 seconds
    setTimeout(() => setSosActive(false), 10000)
  }

  const handleLogin = (userType: "government" | "public", userData: any) => {
    setUser({ ...userData, type: userType })
    setIsAuthModalOpen(false)
  }

  // Initialize speech recognition
  useEffect(() => {
    if (typeof window !== "undefined" && "webkitSpeechRecognition" in window) {
      const recognition = new window.webkitSpeechRecognition()
      recognition.continuous = false
      recognition.interimResults = false
      recognition.lang = selectedLanguage === "en" ? "en-US" : `${selectedLanguage}-IN`

      recognition.onresult = (event: SpeechRecognitionEvent) => {
        const transcript = event.results[0][0].transcript
        setVoiceInput(transcript)
        setIsListening(false)
      }

      recognition.onerror = () => {
        setIsListening(false)
      }

      recognition.onend = () => {
        setIsListening(false)
      }

      recognitionRef.current = recognition
    }

    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      synthRef.current = window.speechSynthesis
    }
  }, [selectedLanguage])

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    if (!input.trim() || isLoading) return

    const userMessage: Message = {
      id: Date.now().toString(),
      role: "user",
      content: input,
      timestamp: new Date(),
    }

    setMessages((prev) => [...prev, userMessage])
    setInput("")
    setIsLoading(true)

    try {
      // Simulate natural AI response
      await new Promise((resolve) => setTimeout(resolve, 1000 + Math.random() * 2000))

      const responses = [
        "Based on the latest satellite data, I can see that your area shows healthy forest coverage. The vegetation index is at 0.78, which indicates good forest health. Would you like me to analyze any specific concerns?",
        "I understand you're asking about forest rights documentation. Under the Forest Rights Act (FRA) 2006, tribal communities have specific rights to forest land. Let me guide you through the documentation process step by step.",
        "The current environmental monitoring shows normal parameters in your region. Air quality is good (AQI: 42), and there are no immediate threats detected by our IoT sensors. Is there a specific area you'd like me to focus on?",
        "I can help you with land title verification. Our blockchain registry shows your land records are up to date. Would you like me to generate a QR code for easy verification or check for any pending documentation?",
        "The tribal welfare schemes currently available include PM-JANMAN, Forest Rights Act benefits, and various state-specific programs. Which specific scheme would you like detailed information about?",
      ]

      const randomResponse = responses[Math.floor(Math.random() * responses.length)]

      const assistantMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: randomResponse,
        timestamp: new Date(),
      }

      setMessages((prev) => [...prev, assistantMessage])
    } catch (error) {
      console.error("Chat error:", error)
      const errorMessage: Message = {
        id: (Date.now() + 1).toString(),
        role: "assistant",
        content: "I apologize, but I'm having trouble processing your request right now. Please try again in a moment.",
        timestamp: new Date(),
      }
      setMessages((prev) => [...prev, errorMessage])
    } finally {
      setIsLoading(false)
    }
  }

  const startListening = () => {
    if (recognitionRef.current) {
      setIsListening(true)
      recognitionRef.current.start()
    }
  }

  const stopListening = () => {
    if (recognitionRef.current) {
      recognitionRef.current.stop()
      setIsListening(false)
    }
  }

  const speakText = (text: string) => {
    if (synthRef.current) {
      synthRef.current.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = selectedLanguage === "en" ? "en-US" : `${selectedLanguage}-IN`
      utterance.rate = 0.9
      utterance.pitch = 1

      utterance.onstart = () => setIsSpeaking(true)
      utterance.onend = () => setIsSpeaking(false)

      synthRef.current.speak(utterance)
    }
  }

  const stopSpeaking = () => {
    if (synthRef.current) {
      synthRef.current.cancel()
      setIsSpeaking(false)
    }
  }

  const handleVoiceSubmit = () => {
    if (voiceInput.trim()) {
      setInput(voiceInput)
      setVoiceInput("")
      // Trigger form submission
      setTimeout(() => {
        const form = document.querySelector("form")
        if (form) {
          form.dispatchEvent(new Event("submit", { bubbles: true, cancelable: true }))
        }
      }, 100)
    }
  }

  useEffect(() => {
    if (voiceInput) {
      handleVoiceSubmit()
    }
  }, [voiceInput])

  useEffect(() => {
    const interval = setInterval(() => {
      setRealTimeData((prev) => ({
        ...prev,
        lastUpdate: new Date(),
        activeUsers: prev.activeUsers + Math.floor(Math.random() * 10) - 5,
        dataPoints: prev.dataPoints + Math.floor(Math.random() * 50),
      }))

      // Update IoT device statuses randomly
      setIotDevices((prev) =>
        prev.map((device) => ({
          ...device,
          battery: Math.max(10, device.battery + Math.floor(Math.random() * 6) - 3),
          status: Math.random() > 0.3 ? "online" : "offline",
          lastSeen: `${Math.floor(Math.random() * 5)} min ago`, // Update lastSeen
          value:
            device.type === "motion_sensor"
              ? Math.random() > 0.5
                ? "Motion Detected"
                : "No Motion"
              : device.type === "air_quality"
                ? `AQI: ${Math.floor(Math.random() * 50) + 10}`
                : device.type === "acoustic_sensor"
                  ? `Sound Level: ${Math.floor(Math.random() * 40)}dB`
                  : device.type === "camera"
                    ? Math.random() > 0.5
                      ? "Recording Active"
                      : "No Activity"
                    : device.type === "sos_button"
                      ? "Ready"
                      : "",
        })),
      )
    }, 5000)

    return () => clearInterval(interval)
  }, [])

  const [beforeImg, setBeforeImg] = useState<string | null>(null)
  const [afterImg, setAfterImg] = useState<string | null>(null)
  const [resultImg, setResultImg] = useState<string | null>(null)
  const [isProcessing, setIsProcessing] = useState(false)

  const beforeRef = useRef<HTMLImageElement>(null)
  const afterRef = useRef<HTMLImageElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)

  const handleFileUpload = (
    e: React.ChangeEvent<HTMLInputElement>,
    setImg: React.Dispatch<React.SetStateAction<string | null>>,
  ) => {
    if (e.target.files && e.target.files[0]) {
      const url = URL.createObjectURL(e.target.files[0])
      setImg(url)
    }
  }

  const runDetection = async () => {
    if (!beforeRef.current || !afterRef.current || !canvasRef.current) return

    setIsProcessing(true)

    try {
      // Wait for images to load before processing
      await new Promise((resolve) => {
        if (beforeRef.current?.complete && afterRef.current?.complete) {
          resolve(void 0)
        } else {
          const checkLoaded = () => {
            if (beforeRef.current?.complete && afterRef.current?.complete) {
              resolve(void 0)
            } else {
              setTimeout(checkLoaded, 100)
            }
          }
          checkLoaded()
        }
      })

      console.log("[v0] Images loaded, starting processing")

      // Use Canvas API for basic image processing instead of OpenCV
      const canvas = canvasRef.current
      const ctx = canvas.getContext("2d")
      if (!ctx) return

      // Set canvas size
      canvas.width = 512
      canvas.height = 512

      // Draw the "after" image as base
      ctx.drawImage(afterRef.current, 0, 0, 512, 512)

      // Get image data for processing
      const afterImageData = ctx.getImageData(0, 0, 512, 512)

      // Draw the "before" image to get its data
      ctx.drawImage(beforeRef.current, 0, 0, 512, 512)
      const beforeImageData = ctx.getImageData(0, 0, 512, 512)

      // Simple difference detection using Canvas API
      const resultData = ctx.createImageData(512, 512)
      const afterData = afterImageData.data
      const beforeData = beforeImageData.data
      const resultPixels = resultData.data

      for (let i = 0; i < afterData.length; i += 4) {
        // Calculate grayscale difference
        const beforeGray = (beforeData[i] + beforeData[i + 1] + beforeData[i + 2]) / 3
        const afterGray = (afterData[i] + afterData[i + 1] + afterData[i + 2]) / 3
        const diff = Math.abs(afterGray - beforeGray)

        // Copy original "after" image
        resultPixels[i] = afterData[i] // R
        resultPixels[i + 1] = afterData[i + 1] // G
        resultPixels[i + 2] = afterData[i + 2] // B
        resultPixels[i + 3] = afterData[i + 3] // A

        // Highlight significant differences in red
        if (diff > 40) {
          resultPixels[i] = Math.min(255, afterData[i] + 100) // Add red
          resultPixels[i + 1] = Math.max(0, afterData[i + 1] - 50) // Reduce green
          resultPixels[i + 2] = Math.max(0, afterData[i + 2] - 50) // Reduce blue
        }
      }

      // Draw the result
      ctx.putImageData(resultData, 0, 0)

      // Save as image
      const dataUrl = canvas.toDataURL("image/png")
      setResultImg(dataUrl)

      console.log("[v0] Processing completed successfully")
    } catch (error) {
      console.error("Error processing images:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 via-blue-50 to-emerald-50 dark:from-green-950 dark:via-blue-950 dark:to-emerald-950">
      <header className="bg-white/90 dark:bg-gray-900/90 backdrop-blur-md border-b border-green-200 dark:border-green-800 shadow-lg">
        <div className="container mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 flex items-center justify-center">
                  <img
                    src="https://hebbkx1anhila5yf.public.blob.vercel-storage.com/design-mode-images/WhatsApp%20Image%202025-09-20%20at%2016.24.59_7a961412.jpg%281%29-QdMVHAvhjz15hLnvBn4QPEJgrdInWr.jpeg"
                    alt="TribalGuard Logo"
                    className="w-10 h-10 object-contain"
                  />
                </div>
                <div>
                  <h1 className="text-2xl font-bold bg-gradient-to-r from-green-700 to-blue-700 bg-clip-text text-transparent">
                    TribalGuard
                  </h1>
                  <p className="text-sm text-green-600 dark:text-green-400">Digital Ecosystem for Land Protection</p>
                </div>
              </div>

              <div className="hidden md:flex items-center space-x-4 ml-8">
                <div className="flex items-center space-x-2 bg-green-100 dark:bg-green-900 px-3 py-1 rounded-full">
                  <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                  <span className="text-xs font-medium text-green-700 dark:text-green-300">
                    Live • {realTimeData.activeUsers} users
                  </span>
                </div>
                <div className="flex items-center space-x-2 bg-red-100 dark:bg-red-900 px-3 py-1 rounded-full">
                  <Bell className="h-3 w-3 text-red-600" />
                  <span className="text-xs font-medium text-red-700 dark:text-red-300">
                    {activeAlerts} Active Alerts
                  </span>
                </div>
                <div className="flex items-center space-x-2 bg-blue-100 dark:bg-blue-900 px-3 py-1 rounded-full">
                  <Volume2 className="h-3 w-3 text-blue-600" />
                  <span className="text-xs font-medium text-blue-700 dark:text-blue-300">Voice Active</span>
                </div>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              <Button
                variant={sosActive ? "destructive" : "outline"}
                size="sm"
                onClick={triggerSOS}
                className={`${sosActive ? "animate-pulse" : ""} border-red-500 text-red-600 hover:bg-red-50`}
              >
                <Phone className="h-4 w-4 mr-2" />
                {sosActive ? "SOS ACTIVE" : "SOS"}
              </Button>

              {/* Language Selector */}
              <div className="flex items-center space-x-2">
                <Languages className="h-5 w-5 text-green-600" />
                <select
                  value={selectedLanguage}
                  onChange={(e) => setSelectedLanguage(e.target.value)}
                  className="bg-white dark:bg-gray-800 border border-green-300 dark:border-green-700 rounded-md px-3 py-1 text-sm"
                >
                  {languages.map((lang) => (
                    <option key={lang.code} value={lang.code}>
                      {lang.flag} {lang.name}
                    </option>
                  ))}
                </select>
              </div>

              {user ? (
                <div className="flex items-center space-x-2">
                  <Badge variant={user.type === "government" ? "default" : "secondary"}>
                    {user.type === "government" ? "Officer" : "Public"}
                  </Badge>
                  <span className="text-sm font-medium">{user.name}</span>
                </div>
              ) : (
                <Button
                  variant="outline"
                  className="bg-green-600 text-white border-green-600 hover:bg-green-700"
                  onClick={() => setIsAuthModalOpen(true)}
                >
                  <LogIn className="h-4 w-4 mr-2" />
                  Login
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 py-8">
        <Tabs defaultValue="overview" className="w-full">
          <TabsList className="grid w-full grid-cols-9 mb-8 bg-white/50 dark:bg-gray-900/50 backdrop-blur-sm">
            <TabsTrigger value="overview" className="flex items-center space-x-2">
              <BarChart3 className="h-4 w-4" />
              <span className="hidden sm:inline">Overview</span>
            </TabsTrigger>
            <TabsTrigger value="satellite" className="flex items-center space-x-2">
              <Satellite className="h-4 w-4" />
              <span className="hidden sm:inline">Satellite</span>
            </TabsTrigger>
            <TabsTrigger value="registry" className="flex items-center space-x-2">
              <Database className="h-4 w-4" />
              <span className="hidden sm:inline">Registry</span>
            </TabsTrigger>
            <TabsTrigger value="gis" className="flex items-center space-x-2">
              <Map className="h-4 w-4" />
              <span className="hidden sm:inline">GIS Map</span>
            </TabsTrigger>
            <TabsTrigger value="iot" className="flex items-center space-x-2">
              <Wifi className="h-4 w-4" />
              <span className="hidden sm:inline">IoT</span>
            </TabsTrigger>
            <TabsTrigger value="alerts" className="flex items-center space-x-2">
              <AlertTriangle className="h-4 w-4" />
              <span className="hidden sm:inline">Alerts</span>
            </TabsTrigger>
            <TabsTrigger value="risk" className="flex items-center space-x-2">
              <MapPin className="h-4 w-4" />
              <span className="hidden sm:inline">Risk Zones</span>
            </TabsTrigger>
            <TabsTrigger value="ai-detection" className="flex items-center space-x-2">
              <Brain className="h-4 w-4" />
              <span className="hidden sm:inline">AI Detection</span>
            </TabsTrigger>
            <TabsTrigger value="chat" className="flex items-center space-x-2">
              <MessageCircle className="h-4 w-4" />
              <span className="hidden sm:inline">AI Chat</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent value="overview">
            <div className="space-y-6">
              {/* Key Metrics */}
              <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                <Card className="bg-gradient-to-br from-green-50 to-green-100 dark:from-green-900 dark:to-green-800 border-green-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-green-600 dark:text-green-400">Protected Tribal Lands</p>
                        <p className="text-3xl font-bold text-green-800 dark:text-green-200">2,847</p>
                        <p className="text-xs text-green-600 dark:text-green-400">acres</p>
                      </div>
                      <div className="relative">
                        <Shield className="h-12 w-12 text-green-600 opacity-20" />
                        <TrendingUp className="h-6 w-6 text-green-600 absolute top-3 left-3" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs text-green-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +12% from last month
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900 dark:to-blue-800 border-blue-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-blue-600 dark:text-blue-400">Active IoT Beacons</p>
                        <p className="text-3xl font-bold text-blue-800 dark:text-blue-200">27</p>
                        <p className="text-xs text-blue-600 dark:text-blue-400">sensors</p>
                      </div>
                      <div className="relative">
                        <Activity className="h-12 w-12 text-blue-600 opacity-20" />
                        <Zap className="h-6 w-6 text-blue-600 absolute top-3 left-3" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs text-blue-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +5% from last month
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-emerald-50 to-emerald-100 dark:from-emerald-900 dark:to-emerald-800 border-emerald-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-emerald-600 dark:text-emerald-400">Forest Coverage</p>
                        <p className="text-3xl font-bold text-emerald-800 dark:text-emerald-200">89.3%</p>
                        <p className="text-xs text-emerald-600 dark:text-emerald-400">preserved</p>
                      </div>
                      <div className="relative">
                        <TreePine className="h-12 w-12 text-emerald-600 opacity-20" />
                        <Eye className="h-6 w-6 text-emerald-600 absolute top-3 left-3" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs text-emerald-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +2.1% from last month
                    </div>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-purple-50 to-purple-100 dark:from-purple-900 dark:to-purple-800 border-purple-200">
                  <CardContent className="p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm font-medium text-purple-600 dark:text-purple-400">Verified Land Claims</p>
                        <p className="text-3xl font-bold text-purple-800 dark:text-purple-200">1,234</p>
                        <p className="text-xs text-purple-600 dark:text-emerald-400">records</p>
                      </div>
                      <div className="relative">
                        <Database className="h-12 w-12 text-purple-600 opacity-20" />
                        <CheckCircle className="h-6 w-6 text-purple-600 absolute top-3 left-3" />
                      </div>
                    </div>
                    <div className="mt-4 flex items-center text-xs text-purple-600">
                      <TrendingUp className="h-3 w-3 mr-1" />
                      +18% from last month
                    </div>
                  </CardContent>
                </Card>
              </div>

              {/* Alert Status Overview */}
              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <AlertTriangle className="h-5 w-5" />
                    <span>Alert Status Overview</span>
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <AlertTriangle className="h-8 w-8 text-red-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-red-600">{alertStats.critical}</p>
                      <p className="text-sm text-red-600">Critical</p>
                    </div>
                    <div className="text-center p-4 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                      <AlertTriangle className="h-8 w-8 text-orange-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-orange-600">{alertStats.high}</p>
                      <p className="text-sm text-orange-600">High</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <Clock className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-blue-600">{alertStats.investigating}</p>
                      <p className="text-sm text-blue-600">Investigating</p>
                    </div>
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <CheckCircle className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-green-600">{alertStats.resolved}</p>
                      <p className="text-sm text-green-600">Resolved</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Satellite className="h-5 w-5" />
                    <span>Latest Satellite Images</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">Recent captures from tribal areas across India</p>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                    {[
                      { name: "Baiga Tribal Area", location: "Madhya Pradesh", time: "2 hours ago", status: "Normal" },
                      { name: "Kondh Region", location: "Odisha", time: "4 hours ago", status: "Alert" },
                      { name: "Tripuri Villages", location: "Tripura", time: "6 hours ago", status: "Normal" },
                      { name: "Gond Territory", location: "Telangana", time: "8 hours ago", status: "Monitoring" },
                    ].map((area, index) => (
                      <div key={index} className="relative group cursor-pointer">
                        <div className="aspect-square bg-gradient-to-br from-green-200 via-blue-200 to-brown-200 rounded-lg overflow-hidden">
                          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/10 transition-colors"></div>
                          <div className="absolute top-2 right-2">
                            <Badge
                              variant={
                                area.status === "Alert"
                                  ? "destructive"
                                  : area.status === "Monitoring"
                                    ? "default"
                                    : "secondary"
                              }
                              className="text-xs"
                            >
                              {area.status}
                            </Badge>
                          </div>
                          <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-3">
                            <h4 className="text-white font-medium text-sm">{area.name}</h4>
                            <p className="text-white/80 text-xs">{area.location}</p>
                            <p className="text-white/60 text-xs">{area.time}</p>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </CardContent>
              </Card>

              <Card>
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Map className="h-5 w-5" />
                    <span>Real-time Satellite & GIS Monitoring</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Live data from Bhuvan ISRO, Google Earth, and IoT sensors
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="relative bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                    <div className="relative h-96 rounded-lg overflow-hidden">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7781084.946285!2d75.34471!3d20.593684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e1!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus"
                        className="w-full h-full border-0"
                        title="Tribal Areas Monitoring Map"
                        loading="lazy"
                        allowFullScreen
                      />

                      {/* Monitoring Points Overlay */}
                      <div className="absolute inset-0 pointer-events-none">
                        {monitoringPoints.map((point) => (
                          <div
                            key={point.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto group"
                            style={{
                              left: `${((point.lng - 68.7) / (97.25 - 68.7)) * 100}%`,
                              top: `${((28.2 - point.lat) / (28.2 - 8.4)) * 100}%`,
                            }}
                          >
                            <div
                              className={`w-4 h-4 rounded-full border-2 border-white shadow-lg animate-pulse cursor-pointer ${
                                point.type === "protected"
                                  ? "bg-green-500"
                                  : point.type === "monitored"
                                    ? "bg-yellow-500"
                                    : point.type === "alert"
                                      ? "bg-red-500"
                                      : "bg-blue-500"
                              }`}
                              title={point.name}
                            />
                            {point.type === "alert" && (
                              <div className="absolute -inset-2 bg-red-500/20 rounded-full animate-ping" />
                            )}
                            {/* Tooltip */}
                            <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                              {point.name}
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Risk Heatmap Gradient Overlay */}
                      <div className="absolute inset-0 pointer-events-none">
                        {riskZonesData.map((zone) => (
                          <div
                            key={zone.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2"
                            style={{
                              left: `${((zone.lng - 68.7) / (97.25 - 68.7)) * 100}%`,
                              top: `${((28.2 - zone.lat) / (28.2 - 8.4)) * 100}%`,
                              width: `${zone.radius}px`,
                              height: `${zone.radius}px`,
                            }}
                          >
                            <div
                              className={`w-full h-full rounded-full ${
                                zone.intensity > 0.7
                                  ? "bg-red-500/30"
                                  : zone.intensity > 0.5
                                    ? "bg-yellow-500/25"
                                    : "bg-orange-500/20"
                              }`}
                              style={{
                                background: `radial-gradient(circle, ${
                                  zone.intensity > 0.7
                                    ? "rgba(239, 68, 68, 0.4)"
                                    : zone.intensity > 0.5
                                      ? "rgba(245, 158, 11, 0.3)"
                                      : "rgba(249, 115, 22, 0.2)"
                                } 0%, transparent 70%)`,
                              }}
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Button className="absolute bottom-4 right-4" size="sm">
                <Maximize2 className="h-4 w-4 mr-2" />
                Full Screen
              </Button>
            </div>
          </TabsContent>

          <TabsContent value="satellite" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Satellite className="h-5 w-5" />
                  <span>Google Earth Satellite View</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Real-time Google Earth integration with 3D satellite imagery
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  <div className="bg-gray-50 dark:bg-gray-900 rounded-lg p-4">
                    <div className="flex items-center justify-between mb-4">
                      <h3 className="text-lg font-semibold">Google Earth Live View - Tribal Monitoring</h3>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant={selectedMapLayer === "satellite" ? "default" : "outline"}
                          onClick={() => setSelectedMapLayer("satellite")}
                        >
                          <Satellite className="h-4 w-4 mr-1" />
                          3D Earth
                        </Button>
                        <Button
                          size="sm"
                          variant={selectedMapLayer === "map" ? "default" : "outline"}
                          onClick={() => setSelectedMapLayer("map")}
                        >
                          <Globe className="h-4 w-4 mr-1" />
                          Satellite
                        </Button>
                      </div>
                    </div>

                    <div className="relative h-96 rounded-lg overflow-hidden">
                      <iframe
                        src={
                          selectedMapLayer === "satellite"
                            ? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7781084.946285!2d75.34471!3d20.593684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e1!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus"
                            : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7781084.946285!2d75.34471!3d20.593684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus"
                        }
                        className="w-full h-full border-0"
                        title={`Google Maps ${selectedMapLayer === "satellite" ? "Satellite" : "Terrain"} View - Indian Tribal Areas`}
                        loading="lazy"
                        allowFullScreen
                      />

                      <div className="absolute inset-0 pointer-events-none">
                        {monitoringPoints.map((point) => (
                          <div
                            key={point.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto group"
                            style={{
                              left: `${((point.lng - 68.7) / (97.25 - 68.7)) * 100}%`,
                              top: `${((28.2 - point.lat) / (28.2 - 8.4)) * 100}%`,
                            }}
                          >
                            <div
                              className={`w-5 h-5 rounded-full border-2 border-white shadow-lg animate-pulse cursor-pointer ${
                                point.type === "protected"
                                  ? "bg-green-500"
                                  : point.type === "monitored"
                                    ? "bg-yellow-500"
                                    : point.type === "alert"
                                      ? "bg-red-500"
                                      : "bg-blue-500"
                              }`}
                              title={point.name}
                            />
                            {point.type === "alert" && (
                              <div className="absolute -inset-3 bg-red-500/20 rounded-full animate-ping" />
                            )}
                          </div>
                        ))}
                      </div>

                      {/* Enhanced Risk Heatmap for Satellite View */}
                      <div className="absolute inset-0 pointer-events-none">
                        {riskZonesData.map((zone) => (
                          <div
                            key={zone.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2"
                            style={{
                              left: `${((zone.lng - 68.7) / (97.25 - 68.7)) * 100}%`,
                              top: `${((28.2 - zone.lat) / (28.2 - 8.4)) * 100}%`,
                              width: `${zone.radius * 1.2}px`,
                              height: `${zone.radius * 1.2}px`,
                            }}
                          >
                            <div
                              className="w-full h-full rounded-full"
                              style={{
                                background: `radial-gradient(circle, ${
                                  zone.intensity > 0.7
                                    ? "rgba(239, 68, 68, 0.5)"
                                    : zone.intensity > 0.5
                                      ? "rgba(245, 158, 11, 0.4)"
                                      : "rgba(249, 115, 22, 0.3)"
                                } 0%, transparent 70%)`,
                              }}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Live indicators */}
                      <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg p-3">
                        <div className="flex items-center space-x-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                          <span className="text-sm font-medium">
                            Live • Google Maps {selectedMapLayer === "satellite" ? "Satellite" : "Terrain"}
                          </span>
                        </div>
                        <div className="text-xs text-muted-foreground mt-1">
                          Monitoring: Madhya Pradesh • Odisha • Tripura • Telangana • Jharkhand
                        </div>
                      </div>

                      <Button className="absolute bottom-4 right-4" size="sm">
                        <Maximize2 className="h-4 w-4 mr-2" />
                        Full Screen
                      </Button>
                    </div>
                  </div>

                  {/* Enhanced Tribal Area Satellite Feed Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-6">
                    {[
                      {
                        name: "Baiga Tribal Area",
                        location: "Madhya Pradesh",
                        source: "SENTINEL-2",
                        resolution: "10.0m",
                        vegetation: 0.315,
                        water: 1,
                        cloud: 8,
                        confidence: 83,
                        status: "LIVE",
                        lastUpdate: "14/09/2025, 01:49:41",
                        coordinates: "22.5°N, 80.5°E",
                      },
                      {
                        name: "Gond Tribal Village",
                        location: "Madhya Pradesh",
                        source: "BHUVAN",
                        resolution: "5.80m",
                        vegetation: 0.409,
                        water: 2,
                        cloud: 13,
                        confidence: 88,
                        status: "LIVE",
                        lastUpdate: "14/09/2025, 00:49:41",
                        coordinates: "21.8°N, 79.2°E",
                      },
                      {
                        name: "Kondh Tribal Area",
                        location: "Odisha",
                        source: "LANDSAT-8",
                        resolution: "30.0m",
                        vegetation: 0.542,
                        water: 3,
                        cloud: 22,
                        confidence: 76,
                        status: "LIVE",
                        lastUpdate: "14/09/2025, 02:15:33",
                        coordinates: "20.2°N, 84.1°E",
                      },
                      {
                        name: "Tripuri Villages",
                        location: "Tripura",
                        source: "PLANETSCOPE",
                        resolution: "3.0m",
                        vegetation: 0.689,
                        water: 2,
                        cloud: 15,
                        confidence: 91,
                        status: "LIVE",
                        lastUpdate: "14/09/2025, 01:22:18",
                        coordinates: "23.8°N, 91.3°E",
                      },
                      {
                        name: "Gond Territory",
                        location: "Telangana",
                        source: "SENTINEL-1",
                        resolution: "10.0m",
                        vegetation: 0.423,
                        water: 1,
                        cloud: 18,
                        confidence: 89,
                        status: "LIVE",
                        lastUpdate: "14/09/2025, 00:33:27",
                        coordinates: "18.5°N, 79.8°E",
                      },
                      {
                        name: "Bhil Tribal Region",
                        location: "Madhya Pradesh",
                        source: "GOOGLE_EARTH",
                        resolution: "15.0m",
                        vegetation: 0.289,
                        water: 0,
                        cloud: 5,
                        confidence: 94,
                        status: "LIVE",
                        lastUpdate: "14/09/2025, 03:15:12",
                        coordinates: "22.8°N, 74.6°E",
                      },
                    ].map((area, index) => (
                      <Card
                        key={index}
                        className="bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-800 dark:to-gray-900"
                      >
                        <CardContent className="p-4">
                          <div className="flex items-center justify-between mb-3">
                            <Badge className="bg-gray-700 text-white text-xs">{area.source}</Badge>
                            <Badge className="bg-green-500 text-white text-xs animate-pulse">{area.status}</Badge>
                          </div>

                          {/* Satellite Image Placeholder */}
                          <div className="w-full h-32 bg-gradient-to-br from-green-200 via-blue-200 to-brown-200 rounded-lg mb-3 relative overflow-hidden">
                            <div className="absolute inset-0 bg-black/10"></div>
                            <div className="absolute bottom-2 right-2 bg-white/80 px-2 py-1 rounded text-xs">
                              {area.resolution} resolution
                            </div>
                            <div className="absolute top-2 left-2 bg-white/80 px-2 py-1 rounded text-xs">
                              {area.coordinates}
                            </div>
                          </div>

                          <h3 className="font-semibold text-sm">{area.name}</h3>
                          <p className="text-xs text-muted-foreground mb-3">{area.location}</p>

                          <div className="space-y-1 text-xs mb-4">
                            <div className="flex justify-between">
                              <span>Vegetation Index:</span>
                              <span className="text-green-600 font-medium">{area.vegetation}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Water Bodies:</span>
                              <span className="text-blue-600 font-medium">{area.water}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Cloud Coverage:</span>
                              <span>{area.cloud}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span>AI Confidence:</span>
                              <span className="font-medium">{area.confidence}%</span>
                            </div>
                          </div>

                          <div className="flex space-x-1 mb-3">
                            <Button
                              size="sm"
                              className="flex-1 text-xs"
                              onClick={() => console.log(`[v0] Analyzing ${area.name};`)}
                            >
                              <Eye className="h-3 w-3 mr-1" />
                              Analyze
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs bg-transparent"
                              onClick={() => console.log(`[v0] Downloading ${area.name} data`)}
                            >
                              <Download className="h-3 w-3" />
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="text-xs bg-transparent"
                              onClick={() => console.log(`[v0] Locating ${area.name};`)}
                            >
                              <Locate className="h-3 w-3" />
                            </Button>
                          </div>

                          <p className="text-xs text-muted-foreground">Captured: {area.lastUpdate}</p>
                        </CardContent>
                      </Card>
                    ))}
                  </div>

                  {/* Live Data Sources */}
                  <Card>
                    <CardHeader>
                      <CardTitle className="text-lg">Live Satellite Data Sources</CardTitle>
                      <p className="text-sm text-muted-foreground">
                        Real-time imagery from multiple satellite platforms
                      </p>
                    </CardHeader>
                    <CardContent>
                      <div className="flex flex-wrap gap-4">
                        {satelliteFeeds.map((feed, index) => (
                          <div
                            key={index}
                            className="flex items-center space-x-3 bg-gray-50 dark:bg-gray-800 p-4 rounded-lg cursor-pointer hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
                            onClick={() => console.log(`[v0] Selected ${feed.name} feed`)}
                          >
                            <div className={`w-12 h-12 ${feed.color} rounded-lg flex items-center justify-center`}>
                              <Satellite className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <p className="font-semibold text-lg">{feed.count}</p>
                              <p className="text-sm text-muted-foreground">{feed.name}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="registry">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Blockchain Land Registry</h2>
                  <p className="text-muted-foreground">Secure, tamper-proof tribal land ownership verification</p>
                </div>
                <div className="flex space-x-2">
                  <Button onClick={() => setIsCameraScannerOpen(true)}>
                    <Camera className="h-4 w-4 mr-2" />
                    Face Scan
                  </Button>
                  <Button onClick={() => setIsCameraScannerOpen(true)}>
                    <QrCode className="h-4 w-4 mr-2" />
                    QR Scan
                  </Button>
                  <Button onClick={() => setIsDocumentUploadOpen(true)}>
                    <Upload className="h-4 w-4 mr-2" />
                    Upload
                  </Button>
                </div>
              </div>

              <Tabs defaultValue="verify" className="w-full">
                <TabsList className="grid w-full grid-cols-4">
                  <TabsTrigger value="verify">Verify Ownership</TabsTrigger>
                  <TabsTrigger value="documents">My Documents</TabsTrigger>
                  <TabsTrigger value="history">Ownership History</TabsTrigger>
                  <TabsTrigger value="risk">Future Risk Zones</TabsTrigger>
                </TabsList>

                <TabsContent value="verify" className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Verify Land Ownership</CardTitle>
                      </CardHeader>
                      <CardContent className="space-y-4">
                        <div className="space-y-2">
                          <label className="text-sm font-medium">QR Code or Land ID</label>
                          <div className="flex space-x-2">
                            <Input placeholder="Enter Land ID (e.g., TL001)" className="flex-1" />
                            <Button size="icon" onClick={() => setIsCameraScannerOpen(true)}>
                              <QrCode className="h-4 w-4" />
                            </Button>
                          </div>
                        </div>
                        <Button className="w-full bg-green-600 hover:bg-green-700">
                          <Shield className="h-4 w-4 mr-2" />
                          Verify Ownership
                        </Button>
                        <Button
                          variant="outline"
                          className="w-full bg-transparent"
                          onClick={() => setIsCameraScannerOpen(true)}
                        >
                          <Camera className="h-4 w-4 mr-2" />
                          Face Scan Verification
                        </Button>
                      </CardContent>
                    </Card>

                    <Card>
                      <CardHeader>
                        <CardTitle>Verification Results</CardTitle>
                      </CardHeader>
                      <CardContent>
                        <div className="text-center py-8">
                          <User className="h-16 w-16 mx-auto mb-4 text-gray-400" />
                          <p className="text-muted-foreground">Enter land ID or scan QR code to verify ownership</p>
                        </div>
                      </CardContent>
                    </Card>
                  </div>

                  <Card>
                    <CardHeader>
                      <CardTitle>Generate QR Code</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <div className="text-center py-8">
                        <div className="w-32 h-32 mx-auto mb-4 bg-gray-200 rounded-lg flex items-center justify-center">
                          <QrCode className="h-16 w-16 text-gray-400" />
                        </div>
                        <p className="text-sm text-muted-foreground mb-4">Generate QR code for verified land records</p>
                        <Button>
                          <QrCode className="h-4 w-4 mr-2" />
                          Generate QR
                        </Button>
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="documents" className="space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-lg font-semibold">My Documents</h3>
                    <Button onClick={() => setIsDocumentUploadOpen(true)}>
                      <Upload className="h-4 w-4 mr-2" />
                      Upload Document
                    </Button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[
                      { name: "Land Title Deed", type: "PDF", date: "2024-01-15", status: "verified" },
                      { name: "FRA Certificate", type: "PDF", date: "2024-02-20", status: "verified" },
                      { name: "Identity Proof", type: "JPG", date: "2024-03-10", status: "pending" },
                      { name: "Cultivation Proof", type: "PDF", date: "2024-03-25", status: "verified" },
                    ].map((doc, index) => (
                      <Card key={index}>
                        <CardContent className="p-4">
                          <div className="flex items-start justify-between mb-2">
                            <FileText className="h-8 w-8 text-blue-600" />
                            <Badge variant={doc.status === "verified" ? "default" : "secondary"}>{doc.status}</Badge>
                          </div>
                          <h4 className="font-medium text-sm mb-1">{doc.name}</h4>
                          <p className="text-xs text-muted-foreground mb-2">
                            {doc.type} • {doc.date}
                          </p>
                          <div className="flex space-x-1">
                            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                              <Eye className="h-3 w-3 mr-1" />
                              View
                            </Button>
                            <Button size="sm" variant="outline" className="flex-1 bg-transparent">
                              <Download className="h-3 w-3 mr-1" />
                              Download
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    ))}
                  </div>
                </TabsContent>

                <TabsContent value="history" className="space-y-6">
                  <Card>
                    <CardHeader>
                      <CardTitle>Ownership History</CardTitle>
                      <p className="text-sm text-muted-foreground">Complete blockchain-verified ownership timeline</p>
                    </CardHeader>
                    <CardContent>
                      <div className="space-y-4">
                        {[
                          {
                            date: "2024-03-15",
                            event: "Land Title Verified",
                            owner: "Ramesh Kumar",
                            status: "current",
                          },
                          {
                            date: "2023-08-20",
                            event: "FRA Certificate Issued",
                            owner: "Ramesh Kumar",
                            status: "verified",
                          },
                          {
                            date: "2022-12-10",
                            event: "Initial Land Claim",
                            owner: "Ramesh Kumar",
                            status: "verified",
                          },
                          {
                            date: "2020-05-15",
                            event: "Traditional Ownership",
                            owner: "Kumar Family",
                            status: "historical",
                          },
                        ].map((entry, index) => (
                          <div key={index} className="flex items-center space-x-4 p-3 border rounded-lg">
                            <div
                              className={`w-3 h-3 rounded-full ${entry.status === "current" ? "bg-green-500" : entry.status === "verified" ? "bg-blue-500" : "bg-gray-400"}`}
                            ></div>
                            <div className="flex-1">
                              <div className="flex items-center justify-between">
                                <h4 className="font-medium">{entry.event}</h4>
                                <span className="text-sm text-muted-foreground">{entry.date}</span>
                              </div>
                              <p className="text-sm text-muted-foreground">Owner: {entry.owner}</p>
                            </div>
                            <Badge variant={entry.status === "current" ? "default" : "secondary"}>{entry.status}</Badge>
                          </div>
                        ))}
                      </div>
                    </CardContent>
                  </Card>
                </TabsContent>

                <TabsContent value="risk" className="space-y-6">
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                    <Card>
                      <CardHeader>
                        <CardTitle>Future Risk Zone Analysis</CardTitle>
                        <p className="text-sm text-muted-foreground">
                          AI-powered prediction of potential land disputes and environmental risks
                        </p>
                      </CardHeader>
                      <CardContent>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                          <div className="space-y-4">
                            <h4 className="font-semibold">Risk Factors</h4>
                            {[
                              { factor: "Deforestation Risk", level: "Medium", percentage: 35 },
                              { factor: "Land Dispute Probability", level: "Low", percentage: 15 },
                              { factor: "Climate Change Impact", level: "High", percentage: 75 },
                              { factor: "Mining Activity Risk", level: "Low", percentage: 20 },
                            ].map((risk, index) => (
                              <div key={index} className="space-y-2">
                                <div className="flex justify-between">
                                  <span className="text-sm font-medium">{risk.factor}</span>
                                  <Badge
                                    variant={
                                      risk.level === "High"
                                        ? "destructive"
                                        : risk.level === "Medium"
                                          ? "default"
                                          : "secondary"
                                    }
                                  >
                                    {risk.level}
                                  </Badge>
                                </div>
                                <div className="w-full bg-gray-200 rounded-full h-2">
                                  <div
                                    className={`h-2 rounded-full ${risk.level === "High" ? "bg-red-500" : risk.level === "Medium" ? "bg-yellow-500" : "bg-green-500"}`}
                                    style={{ width: `${risk.percentage}%` }}
                                  ></div>
                                </div>
                              </div>
                            ))}
                          </div>

                          <div className="space-y-4">
                            <h4 className="font-semibold">Recommended Actions</h4>
                            <div className="space-y-2">
                              <div className="p-3 bg-blue-50 rounded-lg">
                                <h5 className="font-medium text-blue-800">Enhanced Monitoring</h5>
                                <p className="text-sm text-blue-600">Increase satellite surveillance frequency</p>
                              </div>
                              <div className="p-3 bg-green-50 rounded-lg">
                                <h5 className="font-medium text-green-800">Community Engagement</h5>
                                <p className="text-sm text-green-600">Strengthen local forest committees</p>
                              </div>
                              <div className="p-3 bg-yellow-50 rounded-lg">
                                <h5 className="font-medium text-yellow-800">Documentation Update</h5>
                                <p className="text-sm text-yellow-600">Refresh land boundary surveys</p>
                              </div>
                            </div>
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  </div>
                </TabsContent>
              </Tabs>
            </div>
          </TabsContent>

          <TabsContent value="gis">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Globe className="h-5 w-5" />
                  <span>Interactive Google Earth GIS</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Google Earth integration with 3D terrain and satellite imagery for tribal areas
                </p>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="relative aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                    <iframe
                      src={
                        selectedMapLayer === "satellite"
                          ? "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15562169.892570!2d68.69142!3d20.593684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e1!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus"
                          : "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d15562169.892570!2d68.69142!3d20.593684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e0!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus"
                      }
                      className="w-full h-full border-0"
                      title={`Google Maps GIS ${selectedMapLayer === "satellite" ? "Satellite" : "Terrain"} View - Tribal Areas`}
                      loading="lazy"
                      allowFullScreen
                    />

                    <div className="absolute inset-0 pointer-events-none">
                      {monitoringPoints.map((point) => (
                        <div
                          key={point.id}
                          className="absolute transform -translate-x-1/2 -translate-y-1/2 pointer-events-auto group"
                          style={{
                            left: `${((point.lng - 68.7) / (97.25 - 68.7)) * 100}%`,
                            top: `${((28.2 - point.lat) / (28.2 - 8.4)) * 100}%`,
                          }}
                        >
                          <div
                            className={`w-4 h-4 rounded-full border-2 border-white shadow-lg animate-pulse cursor-pointer ${
                              point.type === "protected"
                                ? "bg-green-500"
                                : point.type === "monitored"
                                  ? "bg-yellow-500"
                                  : point.type === "alert"
                                    ? "bg-red-500"
                                    : "bg-blue-500"
                            }`}
                          />
                          {point.type === "alert" && (
                            <div className="absolute -inset-2 bg-red-500/20 rounded-full animate-ping" />
                          )}
                          {/* Tooltip */}
                          <div className="absolute bottom-6 left-1/2 transform -translate-x-1/2 bg-black/80 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                            {point.name}
                          </div>
                        </div>
                      ))}
                    </div>

                    {/* Risk Heatmap Gradient */}
                    <div className="absolute inset-0 pointer-events-none">
                      {riskZonesData.map((zone) => (
                        <div
                          key={zone.id}
                          className="absolute transform -translate-x-1/2 -translate-y-1/2"
                          style={{
                            left: `${((zone.lng - 68.7) / (97.25 - 68.7)) * 100}%`,
                            top: `${((28.2 - zone.lat) / (28.2 - 8.4)) * 100}%`,
                            width: `${zone.radius}px`,
                            height: `${zone.radius}px`,
                          }}
                        >
                          <div
                            className="w-full h-full rounded-full"
                            style={{
                              background: `radial-gradient(circle, ${
                                zone.intensity > 0.7
                                  ? "rgba(239, 68, 68, 0.4)"
                                  : zone.intensity > 0.5
                                    ? "rgba(245, 158, 11, 0.3)"
                                    : "rgba(249, 115, 22, 0.25)"
                              } 0%, transparent 70%)`,
                            }}
                          />
                        </div>
                      ))}
                    </div>

                    {/* Map Controls */}
                    <div className="absolute top-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg p-3">
                      <div className="flex items-center space-x-2 mb-2">
                        <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                        <span className="text-sm font-medium">
                          Live • Google Maps GIS {selectedMapLayer === "satellite" ? "Satellite" : "Terrain"}
                        </span>
                      </div>
                      <div className="flex space-x-2">
                        <Button
                          size="sm"
                          variant={selectedMapLayer === "satellite" ? "default" : "outline"}
                          onClick={() => setSelectedMapLayer("satellite")}
                        >
                          <Globe className="h-4 w-4 mr-1" />
                          Satellite
                        </Button>
                        <Button
                          size="sm"
                          variant={selectedMapLayer === "map" ? "default" : "outline"}
                          onClick={() => setSelectedMapLayer("map")}
                        >
                          <Satellite className="h-4 w-4 mr-1" />
                          Terrain
                        </Button>
                      </div>
                      <div className="text-xs text-muted-foreground mt-2">
                        Focus: Central & Eastern India Tribal Regions
                      </div>
                    </div>

                    {/* Legend */}
                    <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg px-3 py-2">
                      <h4 className="text-sm font-medium mb-2">Monitoring Points</h4>
                      <div className="space-y-1 text-xs">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                          <span>Protected Areas ({monitoringPoints.filter((p) => p.type === "protected").length})</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                          <span>Monitored Zones ({monitoringPoints.filter((p) => p.type === "monitored").length})</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                          <span>Alert Areas ({monitoringPoints.filter((p) => p.type === "alert").length})</span>
                        </div>
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-blue-500 rounded-full"></div>
                          <span>IoT Sensors ({monitoringPoints.filter((p) => p.type === "sensor").length})</span>
                        </div>
                      </div>
                    </div>

                    <Button className="absolute bottom-4 right-4" size="sm">
                      <Maximize2 className="h-4 w-4 mr-2" />
                      Full Screen
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="risk">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Risk Zone Analysis</h2>
                  <p className="text-muted-foreground">AI-powered predictive analysis for tribal land protection</p>
                </div>
                <div className="flex space-x-2">
                  <Button size="sm" variant="outline">
                    <Download className="h-4 w-4 mr-2" />
                    Export Analysis
                  </Button>
                  <Button size="sm" variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Refresh Analysis
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                <Card>
                  <CardHeader>
                    <CardTitle>High-Risk Areas</CardTitle>
                    <p className="text-sm text-muted-foreground">Areas requiring immediate attention</p>
                  </CardHeader>
                  <CardContent>
                    <div className="space-y-4">
                      {riskZones.map((zone) => (
                        <div key={zone.id} className="border rounded-lg p-4">
                          <div className="flex items-center justify-between mb-2">
                            <h4 className="font-semibold">{zone.name}</h4>
                            <Badge
                              variant={
                                zone.riskLevel === "Critical"
                                  ? "destructive"
                                  : zone.riskLevel === "High"
                                    ? "default"
                                    : zone.riskLevel === "Medium"
                                      ? "secondary"
                                      : "outline"
                              }
                            >
                              {zone.riskLevel}
                            </Badge>
                          </div>
                          <div className="space-y-2 text-sm">
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Threat:</span>
                              <span>{zone.threat}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Probability:</span>
                              <span className="font-medium">{zone.probability}%</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-muted-foreground">Area:</span>
                              <span>{zone.area}</span>
                            </div>
                          </div>
                          <div className="mt-3">
                            <div className="w-full bg-gray-200 rounded-full h-2">
                              <div
                                className={`h-2 rounded-full ${zone.probability > 70 ? "bg-red-500" : zone.probability > 40 ? "bg-yellow-500" : "bg-green-500"}`}
                                style={{ width: `${zone.probability}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </CardContent>
                </Card>

                <Card>
                  <CardHeader>
                    <CardTitle>Risk Heat Map on Google Earth</CardTitle>
                    <p className="text-sm text-muted-foreground">Interactive visualization of risk zones</p>
                  </CardHeader>
                  <CardContent>
                    <div className="relative aspect-square bg-gray-100 dark:bg-gray-800 rounded-lg overflow-hidden">
                      <iframe
                        src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d7781084.946285!2d75.34471!3d20.593684!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x30635ff06b92b791%3A0xd78c4fa1854213a6!2sIndia!5e1!3m2!1sen!2sus!4v1640995200000!5m2!1sen!2sus"
                        className="w-full h-full border-0"
                        title="Google Maps Satellite - Tribal Risk Monitoring"
                        loading="lazy"
                        allowFullScreen
                      />

                      <div className="absolute inset-0 pointer-events-none">
                        {riskZonesData.map((zone) => (
                          <div
                            key={zone.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2"
                            style={{
                              left: `${((zone.lng - 68.7) / (97.25 - 68.7)) * 100}%`,
                              top: `${((28.2 - zone.lat) / (28.2 - 8.4)) * 100}%`,
                              width: `${zone.radius * 1.5}px`,
                              height: `${zone.radius * 1.5}px`,
                            }}
                          >
                            <div
                              className="w-full h-full rounded-full animate-pulse"
                              style={{
                                background: `radial-gradient(circle, ${
                                  zone.intensity > 0.7
                                    ? "rgba(239, 68, 68, 0.6)"
                                    : zone.intensity > 0.5
                                      ? "rgba(245, 158, 11, 0.5)"
                                      : "rgba(34, 197, 94, 0.3)"
                                } 0%, ${
                                  zone.intensity > 0.7
                                    ? "rgba(239, 68, 68, 0.2)"
                                    : zone.intensity > 0.5
                                      ? "rgba(245, 158, 11, 0.2)"
                                      : "rgba(34, 197, 94, 0.1)"
                                } 50%, transparent 70%)`,
                              }}
                            />
                          </div>
                        ))}
                      </div>

                      {/* Monitoring points on heatmap */}
                      <div className="absolute inset-0 pointer-events-none">
                        {monitoringPoints.map((point) => (
                          <div
                            key={point.id}
                            className="absolute transform -translate-x-1/2 -translate-y-1/2"
                            style={{
                              left: `${((point.lng - 68.7) / (97.25 - 68.7)) * 100}%`,
                              top: `${((28.2 - point.lat) / (28.2 - 8.4)) * 100}%`,
                            }}
                          >
                            <div
                              className={`w-3 h-3 rounded-full border border-white shadow-lg ${
                                point.type === "protected"
                                  ? "bg-green-500"
                                  : point.type === "monitored"
                                    ? "bg-yellow-500"
                                    : point.type === "alert"
                                      ? "bg-red-500 animate-ping"
                                      : "bg-blue-500"
                              }`}
                            />
                          </div>
                        ))}
                      </div>

                      <div className="absolute top-4 right-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg p-3">
                        <h4 className="text-sm font-medium mb-2">Risk Levels</h4>
                        <div className="space-y-1 text-xs">
                          <div className="flex items-center justify-between space-x-2">
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
                              <span>Critical</span>
                            </div>
                            <span className="font-medium">
                              {riskZonesData.filter((z) => z.intensity > 0.7).length} zones
                            </span>
                          </div>
                          <div className="flex items-center justify-between space-x-2">
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                              <span>High</span>
                            </div>
                            <span className="font-medium">
                              {riskZonesData.filter((z) => z.intensity > 0.5 && z.intensity <= 0.7).length} zones
                            </span>
                          </div>
                          <div className="flex items-center space-x-2">
                            <div className="flex items-center space-x-2">
                              <div className="w-3 h-3 bg-green-500 rounded-full"></div>
                              <span>Low</span>
                            </div>
                            <span className="font-medium">
                              {riskZonesData.filter((z) => z.intensity <= 0.5).length} zones
                            </span>
                          </div>
                        </div>
                      </div>
                      <div className="absolute bottom-4 left-4 bg-white/90 dark:bg-gray-900/90 backdrop-blur-sm rounded-lg px-3 py-2">
                        <p className="text-xs text-muted-foreground">
                          Monitoring {monitoringPoints.length} points across {riskZonesData.length} risk zones
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              </div>

              <Card>
                <CardHeader>
                  <CardTitle>Risk Mitigation Recommendations</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div className="space-y-3">
                      <h4 className="font-semibold text-red-600">Immediate Actions Required</h4>
                      <div className="space-y-2">
                        <div className="p-3 bg-red-50 dark:bg-red-900/20 rounded-lg">
                          <h5 className="font-medium text-red-800 dark:text-red-200">Deploy Emergency Response Team</h5>
                          <p className="text-sm text-red-600 dark:text-red-300">
                            Critical areas need immediate intervention
                          </p>
                        </div>
                        <div className="p-3 bg-orange-50 dark:bg-orange-900/20 rounded-lg">
                          <h5 className="font-medium text-orange-800 dark:text-orange-200">Increase Surveillance</h5>
                          <p className="text-sm text-orange-600 dark:text-orange-300">
                            Enhanced monitoring for high-risk zones
                          </p>
                        </div>
                      </div>
                    </div>

                    <div className="space-y-3">
                      <h4 className="font-semibold text-blue-600">Preventive Measures</h4>
                      <div className="space-y-2">
                        <div className="p-3 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                          <h5 className="font-medium text-blue-800 dark:text-blue-200">Community Engagement</h5>
                          <p className="text-sm text-blue-600 dark:text-blue-300">Strengthen local forest committees</p>
                        </div>
                        <div className="p-3 bg-green-50 dark:bg-green-900/20 rounded-lg">
                          <h5 className="font-medium text-green-800 dark:text-green-200">Documentation Update</h5>
                          <p className="text-sm text-green-600 dark:text-green-300">Refresh land boundary surveys</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="iot">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">IoT Sensor Network</h2>
                  <p className="text-muted-foreground">Real-time monitoring system inspired by Blynk architecture</p>
                </div>
                <div className="flex items-center space-x-2">
                  <Badge variant="secondary" className="bg-green-100 text-green-700">
                    {iotSensors.filter((s) => s.status === "Online").length} Online
                  </Badge>
                  <Button size="sm" variant="outline">
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Sync All
                  </Button>
                </div>
              </div>

              <Card className="bg-gradient-to-br from-blue-50 to-indigo-100 dark:from-blue-900/20 dark:to-indigo-800/20 border-blue-200">
                <CardHeader>
                  <CardTitle className="flex items-center space-x-2">
                    <Bluetooth className="h-5 w-5 text-blue-600" />
                    <span>Bluetooth Device Connection</span>
                  </CardTitle>
                  <p className="text-sm text-muted-foreground">
                    Connect to IoT hardware modules for real-time data transmission
                  </p>
                </CardHeader>
                <CardContent>
                  <div className="space-y-4">
                    {/* Connection Status */}
                    <div className="flex items-center justify-between p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                      <div className="flex items-center space-x-3">
                        <div
                          className={`w-3 h-3 rounded-full ${isBluetoothConnected ? "bg-green-500 animate-pulse" : "bg-gray-400"}`}
                        ></div>
                        <div>
                          <p className="font-medium">{isBluetoothConnected ? "Connected" : "Disconnected"}</p>
                          <p className="text-sm text-muted-foreground">
                            {bluetoothDevice ? bluetoothDevice.name || "Unknown Device" : "No device connected"}
                          </p>
                        </div>
                      </div>
                      <Button
                        onClick={connectBluetooth}
                        disabled={isBluetoothConnected}
                        className={isBluetoothConnected ? "bg-green-500 hover:bg-green-600" : ""}
                      >
                        <Bluetooth className="h-4 w-4 mr-2" />
                        {isBluetoothConnected ? "Connected" : "Connect Device"}
                      </Button>
                    </div>

                    {/* Device Information */}
                    {isBluetoothConnected && bluetoothDevice && (
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                          <h4 className="font-medium mb-2">Device Info</h4>
                          <div className="space-y-1 text-sm">
                            <div className="flex justify-between">
                              <span>Name:</span>
                              <span className="font-medium">{bluetoothDevice.name || "Unknown"}</span>
                            </div>
                            <div className="flex justify-between">
                              <span>ID:</span>
                              <span className="font-medium text-xs">{bluetoothDevice.id.slice(0, 8)}...</span>
                            </div>
                            <div className="flex justify-between">
                              <span>Status:</span>
                              <Badge variant="secondary" className="bg-green-100 text-green-700">
                                Connected
                              </Badge>
                            </div>
                          </div>
                        </div>
                        <div className="p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                          <h4 className="font-medium mb-2">Data Stream</h4>
                          <div className="space-y-2">
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Data Rate:</span>
                              <span className="text-sm font-medium text-green-600">1.2 KB/s</span>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Signal Strength:</span>
                              <div className="flex items-center space-x-1">
                                <div className="w-2 h-4 bg-green-500 rounded-sm"></div>
                                <div className="w-2 h-4 bg-green-500 rounded-sm"></div>
                                <div className="w-2 h-4 bg-green-500 rounded-sm"></div>
                                <div className="w-2 h-4 bg-gray-300 rounded-sm"></div>
                              </div>
                            </div>
                            <div className="flex items-center justify-between">
                              <span className="text-sm">Last Sync:</span>
                              <span className="text-sm font-medium">2 sec ago</span>
                            </div>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Bluetooth Controls */}
                    <div className="flex space-x-2">
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={!isBluetoothConnected}
                        onClick={() => {
                          console.log("[v0] Sending test command to Bluetooth device")
                          alert("Test command sent to connected device!")
                        }}
                      >
                        <Send className="h-4 w-4 mr-2" />
                        Send Test Command
                      </Button>
                      <Button
                        variant="outline"
                        size="sm"
                        disabled={!isBluetoothConnected}
                        onClick={() => {
                          console.log("[v0] Reading sensor data from Bluetooth device")
                          alert("Reading sensor data from connected device...")
                        }}
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Read Sensors
                      </Button>
                      {isBluetoothConnected && (
                        <Button
                          variant="destructive"
                          size="sm"
                          onClick={() => {
                            setIsBluetoothConnected(false)
                            setBluetoothDevice(null)
                            console.log("[v0] Bluetooth device disconnected")
                          }}
                        >
                          <X className="h-4 w-4 mr-2" />
                          Disconnect
                        </Button>
                      )}
                    </div>

                    {/* Hardware Module Types */}
                    <div className="border-t pt-4">
                      <h4 className="font-medium mb-3">Supported Hardware Modules</h4>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-2">
                        <div className="text-center p-2 bg-white/30 dark:bg-gray-800/30 rounded">
                          <Thermometer className="h-6 w-6 mx-auto mb-1 text-orange-500" />
                          <p className="text-xs">Temperature</p>
                        </div>
                        <div className="text-center p-2 bg-white/30 dark:bg-gray-800/30 rounded">
                          <Droplets className="h-6 w-6 mx-auto mb-1 text-blue-500" />
                          <p className="text-xs">Humidity</p>
                        </div>
                        <div className="text-center p-2 bg-white/30 dark:bg-gray-800/30 rounded">
                          <Activity className="h-6 w-6 mx-auto mb-1 text-purple-500" />
                          <p className="text-xs">Motion</p>
                        </div>
                        <div className="text-center p-2 bg-white/30 dark:bg-gray-800/30 rounded">
                          <Camera className="h-6 w-6 mx-auto mb-1 text-green-500" />
                          <p className="text-xs">Camera</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {iotSensors.map((sensor) => (
                  <Card
                    key={sensor.id}
                    className="bg-gradient-to-br from-blue-50 to-blue-100 dark:from-blue-900/20 dark:to-blue-800/20"
                  >
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center space-x-2">
                          <div
                            className={`w-3 h-3 rounded-full ${sensor.status === "Online" ? "bg-green-500 animate-pulse" : "bg-red-500"}`}
                          ></div>
                          <h3 className="font-semibold">{sensor.name}</h3>
                        </div>
                        <Badge variant={sensor.status === "Online" ? "secondary" : "destructive"}>
                          {sensor.status}
                        </Badge>
                      </div>

                      <div className="space-y-4">
                        {/* Battery Level */}
                        <div>
                          <div className="flex justify-between text-sm mb-1">
                            <span>Battery</span>
                            <span className="font-medium">{sensor.battery}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-2">
                            <div
                              className={`h-2 rounded-full ${sensor.battery > 50 ? "bg-green-500" : sensor.battery > 20 ? "bg-yellow-500" : "bg-red-500"}`}
                              style={{ width: `${sensor.battery}%` }}
                            ></div>
                          </div>
                        </div>

                        {/* Sensor Readings */}
                        <div className="grid grid-cols-2 gap-4">
                          <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <Thermometer className="h-6 w-6 mx-auto mb-1 text-orange-500" />
                            <p className="text-lg font-bold">{sensor.temperature}°C</p>
                            <p className="text-xs text-muted-foreground">Temperature</p>
                          </div>
                          <div className="text-center p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                            <Droplets className="h-6 w-6 mx-auto mb-1 text-blue-500" />
                            <p className="text-lg font-bold">{sensor.humidity}%</p>
                            <p className="text-xs text-muted-foreground">Humidity</p>
                          </div>
                        </div>

                        {/* Motion Detection */}
                        <div className="flex items-center justify-between p-3 bg-white/50 dark:bg-gray-800/50 rounded-lg">
                          <div className="flex items-center space-x-2">
                            <Activity className="h-5 w-5 text-purple-500" />
                            <span className="text-sm">Motion</span>
                          </div>
                          <Badge variant={sensor.motion ? "destructive" : "secondary"}>
                            {sensor.motion ? "Detected" : "Clear"}
                          </Badge>
                        </div>

                        {/* SOS Button */}
                        <Button
                          className="w-full bg-red-500 hover:bg-red-600 text-white"
                          onClick={() => {
                            console.log(`[v0] SOS Alert triggered from ${sensor.name}`)
                            // Simulate SOS alert
                            alert(
                              `🚨 SOS ALERT from ${sensor.name}\nLocation: ${sensor.location}\nTime: ${new Date().toLocaleString()}`,
                            )
                          }}
                        >
                          <AlertTriangle className="h-4 w-4 mr-2" />
                          Emergency SOS
                        </Button>

                        <div className="text-xs text-muted-foreground text-center">
                          Last update: {sensor.lastUpdate}
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ))}
              </div>

              {/* Network Status */}
              <Card>
                <CardHeader>
                  <CardTitle>Network Status</CardTitle>
                </CardHeader>
                <CardContent>
                  <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
                    <div className="text-center p-4 bg-green-50 dark:bg-green-900/20 rounded-lg">
                      <Wifi className="h-8 w-8 text-green-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-green-600">
                        {iotSensors.filter((s) => s.status === "Online").length}
                      </p>
                      <p className="text-sm text-green-600">Online Sensors</p>
                    </div>
                    <div className="text-center p-4 bg-red-50 dark:bg-red-900/20 rounded-lg">
                      <WifiOff className="h-8 w-8 text-red-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-red-600">
                        {iotSensors.filter((s) => s.status === "Offline").length}
                      </p>
                      <p className="text-sm text-red-600">Offline Sensors</p>
                    </div>
                    <div className="text-center p-4 bg-blue-50 dark:bg-blue-900/20 rounded-lg">
                      <Signal className="h-8 w-8 text-blue-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-blue-600">98%</p>
                      <p className="text-sm text-blue-600">Network Uptime</p>
                    </div>
                    <div className="text-center p-4 bg-yellow-50 dark:bg-yellow-900/20 rounded-lg">
                      <Battery className="h-8 w-8 text-yellow-500 mx-auto mb-2" />
                      <p className="text-2xl font-bold text-yellow-600">
                        {Math.round(iotSensors.reduce((sum, s) => sum + s.battery, 0) / iotSensors.length)}%
                      </p>
                      <p className="text-sm text-yellow-600">Avg Battery</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </TabsContent>

          <TabsContent value="alerts">
            <div className="space-y-6">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="text-2xl font-bold">Real-time Alerts</h2>
                  <p className="text-muted-foreground">Emergency response and monitoring system</p>
                </div>
                <div className="flex space-x-2">
                  <Button variant="outline" size="sm">
                    <Filter className="h-4 w-4 mr-2" />
                    Filter
                  </Button>
                  <Button size="sm">
                    <Bell className="h-4 w-4 mr-2" />
                    Mark All Read
                  </Button>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                <div className="lg:col-span-2 space-y-4">
                  {alerts.map((alert) => (
                    <Card
                      key={alert.id}
                      className={`border-l-4 ${
                        alert.severity === "Critical"
                          ? "border-l-red-500 bg-red-50 dark:bg-red-900/10"
                          : alert.severity === "High"
                            ? "border-l-orange-500 bg-orange-50 dark:bg-orange-900/10"
                            : alert.severity === "Medium"
                              ? "border-l-yellow-500 bg-yellow-50 dark:bg-yellow-900/10"
                              : "border-l-blue-500 bg-blue-50 dark:bg-blue-900/10"
                      }`}
                    >
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div className="flex-1">
                            <div className="flex items-center space-x-2 mb-2">
                              <AlertTriangle
                                className={`h-5 w-5 ${
                                  alert.severity === "Critical"
                                    ? "text-red-500"
                                    : alert.severity === "High"
                                      ? "text-orange-500"
                                      : alert.severity === "Medium"
                                        ? "text-yellow-500"
                                        : "text-blue-500"
                                }`}
                              />
                              <h3 className="font-semibold">{alert.title}</h3>
                              <Badge
                                variant={
                                  alert.severity === "Critical"
                                    ? "destructive"
                                    : alert.severity === "High"
                                      ? "default"
                                      : alert.severity === "Medium"
                                        ? "secondary"
                                        : "outline"
                                }
                              >
                                {alert.severity}
                              </Badge>
                            </div>
                            <p className="text-sm text-muted-foreground mb-2">{alert.description}</p>
                            <div className="flex items-center space-x-4 text-xs text-muted-foreground">
                              <span className="flex items-center space-x-1">
                                <MapPin className="h-3 w-3" />
                                <span>{alert.location}</span>
                              </span>
                              <span className="flex items-center space-x-1">
                                <Clock className="h-3 w-3" />
                                <span>{alert.timestamp}</span>
                              </span>
                            </div>
                          </div>
                          <div className="flex space-x-2">
                            <Button size="sm" variant="outline">
                              <Eye className="h-4 w-4" />
                            </Button>
                            {alert.severity === "Critical" && (
                              <Button
                                size="sm"
                                className="bg-red-500 hover:bg-red-600 text-white"
                                onClick={() => console.log(`[v0] Emergency response dispatched for ${alert.title}`)}
                              >
                                <Zap className="h-4 w-4 mr-1" />
                                Respond
                              </Button>
                            )}
                          </div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>

                <div className="space-y-6">
                  {/* Emergency SOS Panel */}
                  <Card className="bg-gradient-to-br from-red-50 to-red-100 dark:from-red-900/20 dark:to-red-800/20 border-red-200">
                    <CardHeader>
                      <CardTitle className="text-red-700 dark:text-red-300">Emergency SOS</CardTitle>
                    </CardHeader>
                    <CardContent>
                      <Button
                        className="w-full bg-red-500 hover:bg-red-600 text-white mb-4"
                        size="lg"
                        onClick={() => {
                          console.log("[v0] Emergency SOS activated")
                          alert(
                            "🚨 EMERGENCY SOS ACTIVATED\n\nEmergency services have been notified.\nResponse team dispatched to your location.",
                          )
                        }}
                      >
                        <AlertTriangle className="h-6 w-6 mr-2" />
                        EMERGENCY SOS
                      </Button>
                      <div className="space-y-2 text-sm">
                        <div className="flex justify-between">
                          <span>Response Time:</span>
                          <span className="font-medium">~15 minutes</span>
                        </div>
                        <div className="flex justify-between">
                          <span>Nearest Team:</span>
                          <span className="font-medium">Forest Station Alpha</span>
                        </div>
                        <div className="flex justify-between">
                          <span>GPS Status:</span>
                          <span className="text-green-600 font-medium">Active</span>
                        </div>
                      </div>
                    </CardContent>
                  </Card>

                  {/* Quick Actions */}
                  <Card>
                    <CardHeader>
                      <CardTitle>Quick Actions</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-3">
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Camera className="h-4 w-4 mr-2" />
                        Report Incident
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <Phone className="h-4 w-4 mr-2" />
                        Contact Ranger
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <MapPin className="h-4 w-4 mr-2" />
                        Share Location
                      </Button>
                      <Button variant="outline" className="w-full justify-start bg-transparent">
                        <FileText className="h-4 w-4 mr-2" />
                        Generate Report
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </div>
            </div>
          </TabsContent>

          <TabsContent value="chat">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <MessageCircle className="h-5 w-5" />
                  <span>TribalGuard AI Assistant</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Natural conversation with AI for land protection insights and assistance
                </p>
              </CardHeader>
              <CardContent>
                <div className="flex flex-col h-96">
                  <ScrollArea className="flex-1 p-4 border rounded-lg mb-4">
                    <div className="space-y-4">
                      {chatMessagesState.map((message, index) => (
                        <div
                          key={index}
                          className={`flex ${message.sender === "user" ? "justify-end" : "justify-start"}`}
                        >
                          <div
                            className={`max-w-xs lg:max-w-md px-4 py-2 rounded-lg ${
                              message.sender === "user"
                                ? "bg-blue-500 text-white"
                                : "bg-gray-100 dark:bg-gray-800 text-gray-900 dark:text-gray-100"
                            }`}
                          >
                            <p className="text-sm">{message.content}</p>
                            <p className="text-xs opacity-70 mt-1">{message.timestamp}</p>
                          </div>
                        </div>
                      ))}
                    </div>
                  </ScrollArea>
                  <div className="flex space-x-2">
                    <Input
                      placeholder="Ask about land protection, alerts, or sensor data..."
                      value={chatInput}
                      onChange={(e) => setChatInput(e.target.value)}
                      onKeyPress={(e) => {
                        if (e.key === "Enter") {
                          handleSendMessage()
                        }
                      }}
                      className="flex-1"
                    />
                    <Button onClick={handleSendMessage}>
                      <Send className="h-4 w-4" />
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </TabsContent>

          <TabsContent value="ai-detection" className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center space-x-2">
                  <Brain className="h-5 w-5" />
                  <span>Satellite AI Detection</span>
                </CardTitle>
                <p className="text-sm text-muted-foreground">
                  Upload before/after satellite images. AI will highlight deforestation in red.
                </p>
              </CardHeader>
              <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">Before Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setBeforeImg)}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                      />
                      {beforeImg && (
                        <img
                          ref={beforeRef}
                          src={beforeImg || "/placeholder.svg"}
                          alt="Before"
                          className="mt-4 w-full max-w-sm border rounded-lg shadow-sm"
                        />
                      )}
                    </div>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium mb-2">After Image</label>
                      <input
                        type="file"
                        accept="image/*"
                        onChange={(e) => handleFileUpload(e, setAfterImg)}
                        className="block w-full text-sm text-gray-500 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0 file:text-sm file:font-semibold file:bg-green-50 file:text-green-700 hover:file:bg-green-100"
                      />
                      {afterImg && (
                        <img
                          ref={afterRef}
                          src={afterImg || "/placeholder.svg"}
                          alt="After"
                          className="mt-4 w-full max-w-sm border rounded-lg shadow-sm"
                        />
                      )}
                    </div>
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button
                    onClick={runDetection}
                    disabled={!beforeImg || !afterImg || isProcessing}
                    className="px-8 py-3 bg-green-600 hover:bg-green-700 text-white"
                  >
                    {isProcessing ? (
                      <>
                        <RefreshCw className="h-4 w-4 mr-2 animate-spin" />
                        Processing...
                      </>
                    ) : (
                      <>
                        <Brain className="h-4 w-4 mr-2" />
                        Run AI Detection
                      </>
                    )}
                  </Button>
                </div>

                <div className="space-y-4">
                  <h3 className="text-lg font-semibold">Detection Results</h3>
                  <div className="flex justify-center">
                    <canvas
                      ref={canvasRef}
                      className="border rounded-lg shadow-sm max-w-full h-auto"
                      width={512}
                      height={512}
                    />
                  </div>
                  {resultImg && (
                    <div className="flex justify-center">
                      <a
                        href={resultImg}
                        download="deforestation_result.png"
                        className="inline-flex items-center px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg"
                      >
                        <Download className="h-4 w-4 mr-2" />
                        Download Result
                      </a>
                    </div>
                  )}
                </div>
              </CardContent>
            </Card>
          </TabsContent>
        </Tabs>
      </main>

      <AuthModal isOpen={isAuthModalOpen} onClose={() => setIsAuthModalOpen(false)} onLogin={handleLogin} />

      <CameraScanner
        isOpen={isCameraScannerOpen}
        onClose={() => setIsCameraScannerOpen(false)}
        onScanResult={handleScanResult}
      />

      <DocumentUpload
        isOpen={isDocumentUploadOpen}
        onClose={() => setIsDocumentUploadOpen(false)}
        onUpload={handleDocumentUpload}
      />
    </div>
  )
}
