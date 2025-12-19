"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import Image from "next/image"

const languages = [
  { code: "en-US", name: "English", flag: "🇺🇸" },
  { code: "hi-IN", name: "हिंदी", flag: "🇮🇳" },
  { code: "mr-IN", name: "मराठी", flag: "🇮🇳" },
]

export default function LanguageSelection() {
  const router = useRouter()
  const [selectedLanguage, setSelectedLanguage] = useState("en-US")
  const [showVoicePrompt, setShowVoicePrompt] = useState(false)

  useEffect(() => {
    const userRole = localStorage.getItem("userRole")
    if (userRole !== "patient") {
      router.push("/")
    }
  }, [router])

  const handleContinue = () => {
    localStorage.setItem("preferredLanguage", selectedLanguage)
    setShowVoicePrompt(true)
  }

  const handleVoiceChoice = (enabled) => {
    localStorage.setItem("voiceEnabled", enabled ? "true" : "false")
    router.push("/patient/initial-checkup")
  }

  if (showVoicePrompt) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4 flex items-center justify-center">
        <Card className="max-w-md p-8 shadow-lg">
          <div className="flex flex-col items-center mb-8">
            <div className="relative w-32 h-32 mb-4">
              <Image
                src="/images/ai-nurse.png"
                alt="AI Nurse"
                width={128}
                height={128}
                className="object-contain drop-shadow-lg"
              />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-1">AI Nurse</h1>
            <p className="text-sm text-muted-foreground text-center">
              Would you like to enable voice mode for your check-ins?
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => handleVoiceChoice(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 h-14 text-lg"
            >
              🎙️ Yes, Enable Voice
            </Button>
            <Button onClick={() => handleVoiceChoice(false)} variant="outline" className="w-full h-14 text-lg">
              📝 Continue Without Voice
            </Button>
          </div>

          <p className="text-xs text-muted-foreground text-center mt-4">
            You can change this setting anytime during check-ins
          </p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4 py-12">
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 shadow-lg">
          <div className="flex flex-col items-center mb-8">
            <div className="relative w-32 h-32 mb-4">
              <Image
                src="/images/ai-nurse.png"
                alt="AI Nurse"
                width={128}
                height={128}
                className="object-contain drop-shadow-lg"
              />
            </div>
            <h1 className="text-2xl font-bold text-foreground mb-1">Choose Your Language</h1>
            <p className="text-sm text-muted-foreground">Select your preferred language for AI Nurse</p>
          </div>

          <div className="space-y-3 mb-8">
            {languages.map((lang) => (
              <button
                key={lang.code}
                onClick={() => setSelectedLanguage(lang.code)}
                className={`w-full p-5 rounded-lg border-2 transition-all flex items-center gap-4 ${
                  selectedLanguage === lang.code ? "border-blue-500 bg-blue-50" : "border-border hover:border-blue-300"
                }`}
              >
                <span className="text-4xl">{lang.flag}</span>
                <span className="text-xl font-medium flex-1 text-left">{lang.name}</span>
                {selectedLanguage === lang.code && <span className="text-blue-600 text-xl">✓</span>}
              </button>
            ))}
          </div>

          <Button onClick={handleContinue} className="w-full bg-blue-600 hover:bg-blue-700" size="lg">
            Continue
          </Button>
        </Card>
      </div>
    </div>
  )
}
