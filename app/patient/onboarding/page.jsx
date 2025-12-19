"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Checkbox } from "@/components/ui/checkbox"

export default function MedicalOnboarding() {
  const router = useRouter()
  const [loading, setLoading] = useState(true)
  const [formData, setFormData] = useState({
    age: "",
    condition: "",
    medicines: "",
    baselinePain: 5,
    conditions: [],
  })

  const commonConditions = ["Diabetes", "Hypertension", "Asthma", "Heart Disease", "Arthritis"]

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    const doctorId = localStorage.getItem("doctorId")

    console.log("[v0] Onboarding accessed by:", { userRole, doctorId })

    if (userRole !== "patient" || !doctorId) {
      console.log("[v0] Invalid onboarding access, redirecting to home")
      alert("You must use a valid join link from your doctor to register as a patient")
      router.push("/")
      return
    }

    setLoading(false)
  }, [router])

  const handleSubmit = async (e) => {
    e.preventDefault()

    const userId = localStorage.getItem("userId")

    await fetch("/api/patients/medical-info", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ userId, ...formData }),
    })

    router.push("/patient/language")
  }

  const toggleCondition = (condition) => {
    setFormData((prev) => ({
      ...prev,
      conditions: prev.conditions.includes(condition)
        ? prev.conditions.filter((c) => c !== condition)
        : [...prev.conditions, condition],
    }))
  }

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <Card className="p-8">
          <p className="text-muted-foreground">Verifying registration...</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4 py-12">
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 shadow-lg">
          <div className="text-center mb-8">
            <div className="mb-4 flex justify-center">
              <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center shadow-lg">
                <span className="text-3xl">📋</span>
              </div>
            </div>
            <h1 className="text-3xl font-bold text-foreground mb-2">Medical Information</h1>
            <p className="text-muted-foreground">Help us understand your health better</p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="age">Age</Label>
              <Input
                id="age"
                type="number"
                placeholder="65"
                value={formData.age}
                onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="condition">Primary Condition</Label>
              <Input
                id="condition"
                placeholder="e.g., Post-surgery recovery"
                value={formData.condition}
                onChange={(e) => setFormData({ ...formData, condition: e.target.value })}
                required
              />
            </div>

            <div className="space-y-2">
              <Label htmlFor="medicines">Current Medicines</Label>
              <Input
                id="medicines"
                placeholder="e.g., Aspirin, Metformin"
                value={formData.medicines}
                onChange={(e) => setFormData({ ...formData, medicines: e.target.value })}
              />
            </div>

            <div className="space-y-3">
              <Label>Baseline Pain Level: {formData.baselinePain}/10</Label>
              <input
                type="range"
                min="0"
                max="10"
                value={formData.baselinePain}
                onChange={(e) => setFormData({ ...formData, baselinePain: Number.parseInt(e.target.value) })}
                className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
              />
              <div className="flex justify-between text-xs text-muted-foreground">
                <span>No Pain</span>
                <span>Severe Pain</span>
              </div>
            </div>

            <div className="space-y-3">
              <Label>Known Conditions</Label>
              <div className="space-y-2">
                {commonConditions.map((condition) => (
                  <div key={condition} className="flex items-center space-x-2">
                    <Checkbox
                      id={condition}
                      checked={formData.conditions.includes(condition)}
                      onCheckedChange={() => toggleCondition(condition)}
                    />
                    <label
                      htmlFor={condition}
                      className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                    >
                      {condition}
                    </label>
                  </div>
                ))}
              </div>
            </div>

            <Button type="submit" className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
              Continue
            </Button>
          </form>
        </Card>
      </div>
    </div>
  )
}
