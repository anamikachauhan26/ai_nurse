"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"

export default function Home() {
  const router = useRouter()
  const [userType, setUserType] = useState(null)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [isLoading, setIsLoading] = useState(false)

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    if (userRole === "patient") {
      router.push("/patient/home")
    } else if (userRole === "doctor") {
      router.push("/doctor/dashboard")
    }
  }, [router])

  const handleDemoLogin = async (demoEmail, demoPassword, role) => {
    setIsLoading(true)
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: demoEmail, password: demoPassword }),
      })

      if (response.ok) {
        const user = await response.json()

        localStorage.setItem("userRole", user.role)
        localStorage.setItem("userEmail", user.email)
        localStorage.setItem("userId", user.id)
        localStorage.setItem("userName", user.name)
        localStorage.setItem("doctorId", user.doctorId || user.id)
        localStorage.setItem("batchId", user.batchId || "")

        if (role === "doctor") {
          router.push("/doctor/dashboard")
        } else {
          router.push("/patient/home")
        }
      } else {
        alert("Demo login failed. Please try again.")
      }
    } catch (error) {
      console.error("Demo login error:", error)
      alert("Demo login error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const handlePatientLogin = async (e) => {
    e.preventDefault()
    setIsLoading(true)

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      if (response.ok) {
        const user = await response.json()

        localStorage.setItem("userRole", user.role)
        localStorage.setItem("userEmail", user.email)
        localStorage.setItem("userId", user.id)
        localStorage.setItem("userName", user.name)
        localStorage.setItem("doctorId", user.doctorId)
        localStorage.setItem("batchId", user.batchId)

        router.push("/patient/home")
      } else {
        alert("Invalid credentials")
      }
    } catch (error) {
      console.error("Login error:", error)
      alert("Login error. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-slate-50 via-white to-blue-50 p-4">
      <Card className="w-full max-w-4xl p-10 text-center shadow-xl bg-white/95 backdrop-blur-sm rounded-2xl border border-slate-200">
        <div className="mb-8 flex justify-center">
          <div className="relative w-28 h-28 drop-shadow-lg">
            <Image src="/images/ai-nurse.png" alt="AI Nurse" width={112} height={112} className="object-contain" />
          </div>
        </div>

        <h1 className="text-5xl font-bold mb-3 text-balance text-slate-800">AI Nurse Platform</h1>
        <p className="text-xl text-slate-600 mb-10 text-balance">Intelligent Healthcare Monitoring & Patient Care</p>

        <div className="grid md:grid-cols-2 gap-6 mb-10">
          <Card className="p-8 bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200 shadow-md hover:shadow-lg transition-all rounded-2xl">
            <div className="mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-3xl">👨‍⚕️</span>
              </div>
              <h2 className="text-2xl font-bold mb-2 text-blue-900">Healthcare Provider</h2>
              <p className="text-sm text-blue-700 mb-6">Monitor and manage patient care</p>
            </div>
            <div className="space-y-3">
              <Button
                onClick={() => handleDemoLogin("demo.doctor@hospital.com", "doctor123", "doctor")}
                size="lg"
                disabled={isLoading}
                className="w-full text-base h-12 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 shadow-sm font-medium"
              >
                {isLoading ? "Loading..." : "Try Demo Account"}
              </Button>
              <Button
                onClick={() => router.push("/auth/login")}
                size="lg"
                className="w-full text-base h-12 bg-blue-600 hover:bg-blue-700 shadow-sm"
              >
                Sign In
              </Button>
              <Button
                onClick={() => router.push("/auth/register")}
                size="lg"
                variant="outline"
                className="w-full text-base h-12 border-2 border-blue-600 hover:bg-blue-50 shadow-sm"
              >
                Register
              </Button>
            </div>
          </Card>

          <Card className="p-8 bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 shadow-md hover:shadow-lg transition-all rounded-2xl">
            <div className="mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-600 to-emerald-600 flex items-center justify-center mx-auto mb-4 shadow-md">
                <span className="text-3xl">👤</span>
              </div>
              <h2 className="text-2xl font-bold mb-2 text-green-900">Patient Access</h2>
              <p className="text-sm text-green-700 mb-6">Your health companion</p>
            </div>

            {!userType && (
              <div className="space-y-3">
                <Button
                  onClick={() => handleDemoLogin("rajesh.demo1@example.com", "demo123", "patient")}
                  size="lg"
                  disabled={isLoading}
                  className="w-full h-12 bg-gradient-to-r from-emerald-500 to-green-500 hover:from-emerald-600 hover:to-green-600 shadow-sm font-medium"
                >
                  {isLoading ? "Loading..." : "Try Demo Account"}
                </Button>
                <Button
                  onClick={() => setUserType("new")}
                  size="lg"
                  className="w-full h-12 bg-green-600 hover:bg-green-700 shadow-sm"
                >
                  New Patient
                </Button>
                <Button
                  onClick={() => setUserType("existing")}
                  size="lg"
                  variant="outline"
                  className="w-full h-12 border-2 border-green-600 hover:bg-green-50 shadow-sm"
                >
                  Existing Patient
                </Button>
              </div>
            )}

            {userType === "new" && (
              <div className="space-y-4">
                <div className="p-4 bg-white rounded-lg border-2 border-green-300">
                  <p className="text-sm font-medium text-green-900 mb-2">
                    Please ask your doctor for a Batch Join Link
                  </p>
                  <p className="text-xs text-green-700">
                    Your doctor will provide you with a unique link to join their care program. Open that link to
                    complete your registration.
                  </p>
                </div>
                <Button onClick={() => setUserType(null)} variant="outline" className="w-full">
                  Back
                </Button>
              </div>
            )}

            {userType === "existing" && (
              <form onSubmit={handlePatientLogin} className="space-y-4">
                <div className="space-y-2 text-left">
                  <Label htmlFor="email">Email</Label>
                  <Input
                    id="email"
                    type="email"
                    placeholder="you@example.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                  />
                </div>
                <div className="space-y-2 text-left">
                  <Label htmlFor="password">Password</Label>
                  <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    type="submit"
                    size="lg"
                    disabled={isLoading}
                    className="flex-1 bg-green-600 hover:bg-green-700"
                  >
                    {isLoading ? "Loading..." : "Login"}
                  </Button>
                  <Button type="button" onClick={() => setUserType(null)} size="lg" variant="outline">
                    Back
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </div>

        <div className="mt-10 pt-10 border-t border-slate-200">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
            <div className="text-center p-4 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mx-auto mb-3 shadow-md">
                <span className="text-2xl">🗣️</span>
              </div>
              <h3 className="font-semibold mb-1 text-base text-slate-800">Voice Interaction</h3>
              <p className="text-xs text-slate-600">Multi-language support</p>
            </div>
            <div className="text-center p-4 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mx-auto mb-3 shadow-md">
                <span className="text-2xl">📊</span>
              </div>
              <h3 className="font-semibold mb-1 text-base text-slate-800">Real-time Monitoring</h3>
              <p className="text-xs text-slate-600">Continuous health tracking</p>
            </div>
            <div className="text-center p-4 rounded-xl hover:bg-slate-50 transition-colors">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center mx-auto mb-3 shadow-md">
                <span className="text-2xl">🔔</span>
              </div>
              <h3 className="font-semibold mb-1 text-base text-slate-800">Instant Alerts</h3>
              <p className="text-xs text-slate-600">Critical condition notifications</p>
            </div>
          </div>
        </div>
      </Card>
    </div>
  )
}
