"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import Image from "next/image"

export default function JoinBatch() {
  const router = useRouter()
  const params = useParams()
  const batchId = params.batchId

  const [batchInfo, setBatchInfo] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [name, setName] = useState("")
  const [age, setAge] = useState("")
  const [email, setEmail] = useState("")
  const [password, setPassword] = useState("")

  useEffect(() => {
    console.log("[v0] Join page loaded for batch:", batchId)

    const fetchBatchInfo = async () => {
      try {
        console.log("[v0] Fetching batch info from:", `/api/batches/${batchId}`)
        const response = await fetch(`/api/batches/${batchId}`)
        console.log("[v0] Batch fetch response status:", response.status)

        if (response.ok) {
          const data = await response.json()
          console.log("[v0] Batch info received:", data)
          setBatchInfo(data)
        } else {
          const errorData = await response.json()
          console.log("[v0] Batch fetch error:", errorData)
          setError("Invalid or expired batch link")
        }
      } catch (err) {
        console.log("[v0] Batch fetch exception:", err)
        setError("Failed to load batch information")
      } finally {
        setLoading(false)
      }
    }

    const checkExistingUser = async () => {
      const existingEmail = localStorage.getItem("userEmail")
      const existingBatchId = localStorage.getItem("batchId")

      if (existingEmail && existingBatchId === batchId) {
        console.log("[v0] User already registered in this batch, redirecting...")
        router.push("/patient/home")
        return
      }
    }

    fetchBatchInfo()
    checkExistingUser()
  }, [batchId, router])

  const handleJoin = async (e) => {
    e.preventDefault()

    if (!name || !age || !email || !password) {
      alert("Please fill all fields")
      return
    }

    console.log("[v0] Attempting to join batch:", { batchId, name, email })

    const response = await fetch("/api/batches/join", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        batchId,
        name,
        age: Number.parseInt(age),
        email,
        password,
        doctorId: batchInfo.doctorId,
      }),
    })

    if (response.ok) {
      const user = await response.json()
      console.log("[v0] Successfully joined batch, user:", user)

      localStorage.setItem("userRole", "patient")
      localStorage.setItem("userEmail", user.email)
      localStorage.setItem("userId", user.id)
      localStorage.setItem("userName", user.name)
      localStorage.setItem("doctorId", user.doctorId)
      localStorage.setItem("batchId", batchId)

      console.log("[v0] Redirecting to language selection")
      router.push("/patient/language")
    } else {
      const errorData = await response.json()
      console.log("[v0] Join failed:", errorData)
      if (errorData.error === "Email already registered") {
        alert("This email is already registered. Please use the 'Existing Patient' login on the home page.")
      } else {
        alert(errorData.error || "Failed to join batch")
      }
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

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <Card className="p-12 text-center">
          <div className="text-5xl mb-4">❌</div>
          <h2 className="text-2xl font-bold mb-2">Invalid Link</h2>
          <p className="text-muted-foreground mb-6">{error}</p>
          <Button onClick={() => router.push("/")}>Go to Home</Button>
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
          <h1 className="text-3xl font-bold text-foreground mb-2">Join Care Program</h1>
          <p className="text-muted-foreground mb-4">You're joining: {batchInfo?.batchName}</p>
          <div className="inline-block px-4 py-2 bg-blue-100 border border-blue-300 rounded-lg">
            <code className="font-mono text-sm font-semibold text-blue-700">{batchId}</code>
          </div>
        </div>

        <form onSubmit={handleJoin} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="name">Full Name *</Label>
            <Input
              id="name"
              type="text"
              placeholder="John Doe"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="age">Age *</Label>
            <Input
              id="age"
              type="number"
              placeholder="25"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              required
              min="1"
              max="120"
            />
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email *</Label>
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
            <Label htmlFor="password">Create Password *</Label>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              minLength={6}
            />
          </div>

          <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
            <p className="text-sm text-green-900">
              You'll be automatically connected to your doctor's care program. No manual linking required!
            </p>
          </div>

          <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
            Join Care Program
          </Button>
        </form>
      </Card>
    </div>
  )
}
