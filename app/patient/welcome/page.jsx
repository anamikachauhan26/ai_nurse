"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"
import { Copy, Check } from "lucide-react"

export default function Welcome() {
  const router = useRouter()
  const [patientCode, setPatientCode] = useState("")
  const [copied, setCopied] = useState(false)

  useEffect(() => {
    const code = localStorage.getItem("patientCode")
    setPatientCode(code || "")
  }, [])

  const copyCode = () => {
    navigator.clipboard.writeText(patientCode)
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4 flex items-center justify-center">
      <Card className="w-full max-w-lg p-8 shadow-lg text-center">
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

        <h1 className="text-3xl font-bold mb-4">Welcome to AI Nurse Care! 🎉</h1>
        <p className="text-lg text-muted-foreground mb-6">
          Your initial health checkup is complete. Your doctor has been notified.
        </p>

        <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-blue-300 rounded-lg p-6 mb-6">
          <p className="text-sm font-medium text-muted-foreground mb-2">Your Unique Patient Code</p>
          <div className="flex items-center justify-center gap-2">
            <code className="text-2xl font-bold font-mono bg-white px-4 py-3 rounded border-2 border-blue-400">
              {patientCode}
            </code>
            <Button size="icon" variant="outline" onClick={copyCode}>
              {copied ? <Check className="h-5 w-5 text-green-600" /> : <Copy className="h-5 w-5" />}
            </Button>
          </div>
          <p className="text-xs text-muted-foreground mt-3">
            Save this code! Use it for quick access to your health portal anytime.
          </p>
        </div>

        <div className="space-y-3 mb-6 text-left bg-green-50 border border-green-200 rounded-lg p-4">
          <p className="font-semibold text-green-900">✅ What happens next:</p>
          <ul className="text-sm text-green-800 space-y-2">
            <li>• Your doctor can now see your health data in their dashboard</li>
            <li>• You can perform daily check-ins with AI Nurse</li>
            <li>• AI will monitor your health and alert your doctor if needed</li>
            <li>• Use your Patient Code or email to log in anytime</li>
          </ul>
        </div>

        <Button onClick={() => router.push("/patient/home")} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
          Go to My Portal
        </Button>
      </Card>
    </div>
  )
}
