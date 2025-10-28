"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Shield, User, Chrome, Eye, EyeOff } from "lucide-react"

interface AuthModalProps {
  isOpen: boolean
  onClose: () => void
  onLogin: (userType: "government" | "public", userData: any) => void
}

export default function AuthModal({ isOpen, onClose, onLogin }: AuthModalProps) {
  const [govId, setGovId] = useState("")
  const [govPassword, setGovPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [isLoading, setIsLoading] = useState(false)

  if (!isOpen) return null

  const handleGovLogin = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)

    // Mock government authentication
    setTimeout(() => {
      if (govId && govPassword) {
        onLogin("government", {
          id: govId,
          name: `Officer ${govId}`,
          department: "Forest Department",
          role: "Field Inspector",
        })
        onClose()
      }
      setIsLoading(false)
    }, 1000)
  }

  const handleGoogleLogin = () => {
    setIsLoading(true)

    // Mock Google authentication
    setTimeout(() => {
      onLogin("public", {
        id: "google_user_123",
        name: "Tribal Community Member",
        email: "user@example.com",
        provider: "google",
      })
      onClose()
      setIsLoading(false)
    }, 1000)
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="flex items-center justify-center space-x-2">
            <Shield className="h-6 w-6 text-green-600" />
            <span>TribalGuard Login</span>
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Tabs defaultValue="government" className="w-full">
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="government">Government</TabsTrigger>
              <TabsTrigger value="public">Public</TabsTrigger>
            </TabsList>

            <TabsContent value="government" className="space-y-4">
              <form onSubmit={handleGovLogin} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="govId">Government ID</Label>
                  <Input
                    id="govId"
                    type="text"
                    placeholder="Enter your government ID"
                    value={govId}
                    onChange={(e) => setGovId(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2">
                  <Label htmlFor="govPassword">Password</Label>
                  <div className="relative">
                    <Input
                      id="govPassword"
                      type={showPassword ? "text" : "password"}
                      placeholder="Enter your password"
                      value={govPassword}
                      onChange={(e) => setGovPassword(e.target.value)}
                      required
                    />
                    <Button
                      type="button"
                      variant="ghost"
                      size="sm"
                      className="absolute right-0 top-0 h-full px-3"
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? <EyeOff className="h-4 w-4" /> : <Eye className="h-4 w-4" />}
                    </Button>
                  </div>
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                  <User className="h-4 w-4 mr-2" />
                  {isLoading ? "Signing In..." : "Sign In as Officer"}
                </Button>
              </form>
            </TabsContent>

            <TabsContent value="public" className="space-y-4">
              <div className="text-center space-y-4">
                <p className="text-sm text-muted-foreground">
                  Sign in with your Google account to access public services
                </p>
                <Button onClick={handleGoogleLogin} className="w-full" disabled={isLoading}>
                  <Chrome className="h-4 w-4 mr-2" />
                  {isLoading ? "Signing In..." : "Continue with Google"}
                </Button>
              </div>
            </TabsContent>
          </Tabs>

          <div className="mt-4 text-center">
            <Button variant="ghost" onClick={onClose}>
              Cancel
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
