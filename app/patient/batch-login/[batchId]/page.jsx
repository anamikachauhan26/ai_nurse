"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"

export default function BatchLogin() {
  const router = useRouter()
  const params = useParams()
  const batchId = params.batchId

  const [batchInfo, setBatchInfo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  useEffect(() => {
    const fetchBatchInfo = async () => {
      const response = await fetch(`/api/batches/${batchId}`)
      if (response.ok) {
        const data = await response.json()
        setBatchInfo(data)
      } else {
        alert("Invalid Batch ID")
        router.push("/")
      }
      setLoading(false)
    }

    fetchBatchInfo()
  }, [batchId, router])

  const handleLogin = async (e) => {
    e.preventDefault()

    if (!email || !password) {
      alert("Please enter email and password")
      return
    }

    console.log("[v0] Patient login attempt for batch:", batchId)

    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, batchId }),
    })

    if (response.ok) {
      const user = await response.json()

      if (user.batchId !== batchId) {
        alert("You are not enrolled in this batch")
        return
      }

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
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <Card className="p-12 text-center">
          <div className="text-5xl mb-4">⏳</div>
          <p className="text-muted-foreground">Loading batch information...</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4">
      <Card className="w-full max-w-md p-8 shadow-lg">
        <div className="text-center mb-8">
          <div className="mb-6 flex justify-center">
            <div className="relative w-32 h-32">
              <Image
                src="/images/ai-nurse.png"
                alt="AI Nurse"
                width={128}
                height={128}
                className="object-contain drop-shadow-xl"
              />
            </div>
          </div>
          <h1 className="text-3xl font-bold text-foreground mb-2">Patient Login</h1>
          <p className="text-muted-foreground mb-4">Batch: {batchInfo?.batchName}</p>
          <div className="inline-block px-4 py-2 bg-green-100 border border-green-300 rounded-lg">
            <code className="font-mono text-sm font-semibold text-green-700">{batchId}</code>
          </div>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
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

          <Button type="submit" className="w-full bg-green-600 hover:bg-green-700" size="lg">
            Log In to Batch
          </Button>

          <div className="text-center pt-4">
            <Button variant="link" onClick={() => router.push("/")}>
              Back to Home
            </Button>
          </div>
        </form>
      </Card>
    </div>
  )
}
