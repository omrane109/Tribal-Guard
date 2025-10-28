"use client"

import { useState, useRef, useEffect } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Camera, QrCode, X } from "lucide-react"

interface CameraScannerProps {
  isOpen: boolean
  onClose: () => void
  onScanResult: (result: string, type: "qr" | "face") => void
}

export default function CameraScanner({ isOpen, onClose, onScanResult }: CameraScannerProps) {
  const [isScanning, setIsScanning] = useState(false)
  const [scanType, setScanType] = useState<"qr" | "face">("qr")
  const [hasPermission, setHasPermission] = useState(false)
  const videoRef = useRef<HTMLVideoElement>(null)
  const streamRef = useRef<MediaStream | null>(null)

  useEffect(() => {
    if (isOpen && isScanning) {
      startCamera()
    }
    return () => {
      stopCamera()
    }
  }, [isOpen, isScanning])

  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: "environment" },
      })
      streamRef.current = stream
      if (videoRef.current) {
        videoRef.current.srcObject = stream
      }
      setHasPermission(true)

      // Mock scan detection after 3 seconds
      setTimeout(() => {
        if (scanType === "qr") {
          onScanResult("TL001-BAIGA-TRIBAL-AREA", "qr")
        } else {
          onScanResult("FACE_VERIFIED_USER_123", "face")
        }
        stopCamera()
        onClose()
      }, 3000)
    } catch (error) {
      console.error("Camera access denied:", error)
      setHasPermission(false)
    }
  }

  const stopCamera = () => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop())
      streamRef.current = null
    }
    setIsScanning(false)
  }

  if (!isOpen) return null

  return (
    <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="flex items-center space-x-2">
            {scanType === "qr" ? <QrCode className="h-5 w-5" /> : <Camera className="h-5 w-5" />}
            <span>{scanType === "qr" ? "QR Code Scanner" : "Face Scanner"}</span>
          </CardTitle>
          <Button variant="ghost" size="sm" onClick={onClose}>
            <X className="h-4 w-4" />
          </Button>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="flex space-x-2">
            <Button
              variant={scanType === "qr" ? "default" : "outline"}
              onClick={() => setScanType("qr")}
              className="flex-1"
            >
              <QrCode className="h-4 w-4 mr-2" />
              QR Code
            </Button>
            <Button
              variant={scanType === "face" ? "default" : "outline"}
              onClick={() => setScanType("face")}
              className="flex-1"
            >
              <Camera className="h-4 w-4 mr-2" />
              Face Scan
            </Button>
          </div>

          {isScanning ? (
            <div className="space-y-4">
              <div className="relative aspect-square bg-black rounded-lg overflow-hidden">
                <video ref={videoRef} autoPlay playsInline className="w-full h-full object-cover" />
                <div className="absolute inset-4 border-2 border-green-500 rounded-lg">
                  <div className="absolute top-0 left-0 w-6 h-6 border-t-4 border-l-4 border-green-500"></div>
                  <div className="absolute top-0 right-0 w-6 h-6 border-t-4 border-r-4 border-green-500"></div>
                  <div className="absolute bottom-0 left-0 w-6 h-6 border-b-4 border-l-4 border-green-500"></div>
                  <div className="absolute bottom-0 right-0 w-6 h-6 border-b-4 border-r-4 border-green-500"></div>
                </div>
                <div className="absolute bottom-4 left-4 right-4 text-center">
                  <p className="text-white text-sm bg-black/50 rounded px-2 py-1">
                    {scanType === "qr" ? "Position QR code in frame" : "Position face in frame"}
                  </p>
                </div>
              </div>
              <Button onClick={stopCamera} variant="outline" className="w-full bg-transparent">
                Stop Scanning
              </Button>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="text-center py-8">
                <div className="w-16 h-16 mx-auto mb-4 bg-green-100 rounded-full flex items-center justify-center">
                  {scanType === "qr" ? (
                    <QrCode className="h-8 w-8 text-green-600" />
                  ) : (
                    <Camera className="h-8 w-8 text-green-600" />
                  )}
                </div>
                <p className="text-sm text-muted-foreground">
                  {scanType === "qr"
                    ? "Scan QR codes on land documents for instant verification"
                    : "Use face recognition for secure identity verification"}
                </p>
              </div>
              <Button onClick={() => setIsScanning(true)} className="w-full">
                <Camera className="h-4 w-4 mr-2" />
                Start {scanType === "qr" ? "QR" : "Face"} Scan
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  )
}
