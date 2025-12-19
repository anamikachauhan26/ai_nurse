"use client"

import { useState } from "react"
import { useRouter } from "next/navigation"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"

export default function Login() {
  const router = useRouter()
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")
  const [loading, setLoading] = useState(false)

  const handleLogin = async (e) => {
    e.preventDefault()
    setLoading(true)

    console.log("[v0] Attempting login for:", email)

    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      })

      console.log("[v0] Response status:", response.status)
      console.log("[v0] Response ok:", response.ok)

      // Check if response is JSON
      const contentType = response.headers.get("content-type")
      console.log("[v0] Content type:", contentType)

      if (!contentType || !contentType.includes("application/json")) {
        const text = await response.text()
        console.error("[v0] Non-JSON response:", text)
        alert("Server error: Invalid response format")
        setLoading(false)
        return
      }

      const data = await response.json()

      if (response.ok) {
        console.log("[v0] Login successful, user data:", data)

        localStorage.setItem("userRole", data.role)
        localStorage.setItem("userEmail", data.email)
        localStorage.setItem("userId", data.id)
        localStorage.setItem("userName", data.name)

        if (data.role === "doctor") {
          console.log("[v0] Redirecting to doctor dashboard")
          router.push("/doctor/dashboard")
        } else if (data.role === "patient") {
          console.log("[v0] Redirecting to patient home")
          localStorage.setItem("doctorId", data.doctorId)
          router.push("/patient/home")
        }
      } else {
        console.log("[v0] Login failed:", data)
        alert(data.error || "Invalid credentials")
        setLoading(false)
      }
    } catch (error) {
      console.error("[v0] Login error:", error)
      alert("An error occurred during login. Please try again.")
      setLoading(false)
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Welcome Back</h1>
          <p className="text-muted-foreground">Sign in to continue</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-6">
          <div className="space-y-2">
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

          <div className="space-y-2">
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

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" size="lg" disabled={loading}>
            {loading ? "Signing in..." : "Sign In"}
          </Button>
        </form>

        <p className="text-center text-sm text-muted-foreground mt-6">
          Don't have an account?{" "}
          <Link href="/auth/register" className="text-blue-600 hover:underline font-medium">
            Create Doctor Account
          </Link>
        </p>
      </Card>
    </div>
  )
}
