"use client"

import type React from "react"
import { useRef, useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Brain, Download, RefreshCw } from "lucide-react"

export default function AiDetectionComponent() {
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
      // Import OpenCV dynamically to avoid SSR issues
      const cv = await import("@techstark/opencv-js")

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

      const before = cv.imread(beforeRef.current)
      const after = cv.imread(afterRef.current)

      // resize both images to same size
      const size = new cv.Size(512, 512)
      cv.resize(before, before, size)
      cv.resize(after, after, size)

      // grayscale
      const beforeGray = new cv.Mat()
      const afterGray = new cv.Mat()
      cv.cvtColor(before, beforeGray, cv.COLOR_RGBA2GRAY)
      cv.cvtColor(after, afterGray, cv.COLOR_RGBA2GRAY)

      // abs diff
      const diff = new cv.Mat()
      cv.absdiff(beforeGray, afterGray, diff)

      // threshold
      const thresh = new cv.Mat()
      cv.threshold(diff, thresh, 40, 255, cv.THRESH_BINARY)

      // morphology to remove noise
      const kernel = cv.Mat.ones(5, 5, cv.CV_8U)
      cv.morphologyEx(thresh, thresh, cv.MORPH_OPEN, kernel)

      // create mask
      const mask = new cv.Mat.zeros(after.rows, after.cols, after.type())
      const channels = new cv.MatVector()
      cv.split(mask, channels)
      channels.set(2, thresh) // red channel
      cv.merge(channels, mask)

      // overlay
      const result = new cv.Mat()
      cv.addWeighted(after, 1, mask, 0.7, 0, result)

      // display
      cv.imshow(canvasRef.current, result)

      // save as image
      const dataUrl = canvasRef.current.toDataURL("image/png")
      setResultImg(dataUrl)

      // cleanup
      before.delete()
      after.delete()
      beforeGray.delete()
      afterGray.delete()
      diff.delete()
      thresh.delete()
      kernel.delete()
      mask.delete()
      result.delete()
      channels.delete()
    } catch (error) {
      console.error("Error processing images:", error)
    } finally {
      setIsProcessing(false)
    }
  }

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center space-x-2">
          <Brain className="h-5 w-5" />
          <span>AI Forest Detection</span>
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
                  crossOrigin="anonymous"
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
                  crossOrigin="anonymous"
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
  )
}
