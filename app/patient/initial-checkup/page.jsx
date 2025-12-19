"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"
import { Input } from "@/components/ui/input"

const questionsTranslations = {
  "en-US": [
    {
      id: 1,
      question: "What is your primary health condition?",
      type: "text",
      audioText: "What is your primary health condition?",
    },
    {
      id: 2,
      question: "List your current medications",
      type: "text",
      audioText: "Please list your current medications",
    },
    { id: 3, question: "Do you have a fever today?", type: "yesno", audioText: "Do you have a fever today?" },
    {
      id: 4,
      question: "How would you rate your pain level?",
      type: "slider",
      audioText: "On a scale of zero to ten, how would you rate your pain level?",
    },
    {
      id: 5,
      question: "How many hours did you sleep last night?",
      type: "number",
      audioText: "How many hours did you sleep last night?",
    },
    {
      id: 6,
      question: "What is your current oxygen level (SPO2)?",
      type: "number",
      audioText: "What is your current oxygen level or SPO2?",
    },
    {
      id: 7,
      question: "Are you experiencing breathlessness?",
      type: "yesno",
      audioText: "Are you experiencing breathlessness or difficulty breathing?",
    },
    {
      id: 8,
      question: "What is your current heart rate?",
      type: "number",
      audioText: "What is your current heart rate in beats per minute?",
    },
  ],
  "hi-IN": [
    {
      id: 1,
      question: "आपकी प्राथमिक स्वास्थ्य स्थिति क्या है?",
      type: "text",
      audioText: "आपकी प्राथमिक स्वास्थ्य स्थिति क्या है?",
    },
    { id: 2, question: "अपनी वर्तमान दवाओं की सूची बनाएं", type: "text", audioText: "कृपया अपनी वर्तमान दवाओं की सूची बताएं" },
    { id: 3, question: "क्या आपको आज बुखार है?", type: "yesno", audioText: "क्या आपको आज बुखार है?" },
    {
      id: 4,
      question: "आप अपने दर्द के स्तर को कैसे रेट करेंगे?",
      type: "slider",
      audioText: "शून्य से दस के पैमाने पर, आप अपने दर्द के स्तर को कैसे रेट करेंगे?",
    },
    { id: 5, question: "आपने कल रात कितने घंटे सोए?", type: "number", audioText: "आपने कल रात कितने घंटे सोए?" },
    {
      id: 6,
      question: "आपका वर्तमान ऑक्सीजन स्तर क्या है?",
      type: "number",
      audioText: "आपका वर्तमान ऑक्सीजन स्तर या SPO2 क्या है?",
    },
    {
      id: 7,
      question: "क्या आपको सांस लेने में तकलीफ हो रही है?",
      type: "yesno",
      audioText: "क्या आपको सांस लेने में तकलीफ हो रही है?",
    },
    {
      id: 8,
      question: "आपकी वर्तमान हृदय गति क्या है?",
      type: "number",
      audioText: "आपकी वर्तमान हृदय गति प्रति मिनट कितनी धड़कन है?",
    },
  ],
  "mr-IN": [
    {
      id: 1,
      question: "तुमची प्राथमिक आरोग्य स्थिती काय आहे?",
      type: "text",
      audioText: "तुमची प्राथमिक आरोग्य स्थिती काय आहे?",
    },
    {
      id: 2,
      question: "तुमच्या सध्याच्या औषधांची यादी करा",
      type: "text",
      audioText: "कृपया तुमच्या सध्याच्या औषधांची यादी सांगा",
    },
    { id: 3, question: "तुम्हाला आज ताप आहे का?", type: "yesno", audioText: "तुम्हाला आज ताप आहे का?" },
    {
      id: 4,
      question: "तुम्ही तुमच्या वेदनांचा दर्जा कसा दराल?",
      type: "slider",
      audioText: "शून्य ते दहा च्या प्रमाणात, तुम्ही तुमच्या वेदनांचा दर्जा कसा दराल?",
    },
    {
      id: 5,
      question: "काल रात्री तुम्ही किती तास झोपलात?",
      type: "number",
      audioText: "काल रात्री तुम्ही किती तास झोपलात?",
    },
    {
      id: 6,
      question: "तुमची सध्याची ऑक्सिजन पातळी काय आहे?",
      type: "number",
      audioText: "तुमची सध्याची ऑक्सिजन पातळी किंवा SPO2 काय आहे?",
    },
    {
      id: 7,
      question: "तुम्हाला श्वास घेण्यात अडचण येत आहे का?",
      type: "yesno",
      audioText: "तुम्हाला श्वास घेण्यात अडचण येत आहे का?",
    },
    {
      id: 8,
      question: "तुमचा सध्याचा हृदयगती काय आहे?",
      type: "number",
      audioText: "तुमचा सध्याचा हृदयगती प्रति मिनिट किती धडधडते?",
    },
  ],
}

export default function InitialCheckup() {
  const router = useRouter()
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [sliderValue, setSliderValue] = useState(5)
  const [numberValue, setNumberValue] = useState("")
  const [textValue, setTextValue] = useState("")
  const [language, setLanguage] = useState("en-US")
  const [questions, setQuestions] = useState([])

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    if (role !== "patient") {
      router.push("/")
      return
    }

    const preferredLanguage = localStorage.getItem("preferredLanguage") || "en-US"
    const voicePref = localStorage.getItem("voiceEnabled") === "true"
    setLanguage(preferredLanguage)
    setVoiceEnabled(voicePref)
    setQuestions(questionsTranslations[preferredLanguage])
  }, [router])

  useEffect(() => {
    if (voiceEnabled && questions.length > 0) {
      speakQuestion(questions[currentQuestion].audioText)
    }
  }, [currentQuestion, voiceEnabled, questions])

  const speakQuestion = (text) => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel()
      const utterance = new SpeechSynthesisUtterance(text)
      utterance.lang = language
      utterance.rate = 0.9
      utterance.pitch = 1.1
      const voices = window.speechSynthesis.getVoices()
      const voice =
        voices.find((v) => v.lang === language) || voices.find((v) => v.lang.startsWith(language.split("-")[0]))
      if (voice) utterance.voice = voice
      window.speechSynthesis.speak(utterance)
    }
  }

  const handleLanguageChange = (newLang) => {
    setLanguage(newLang)
    localStorage.setItem("preferredLanguage", newLang)
    setQuestions(questionsTranslations[newLang])
    if (voiceEnabled) {
      window.speechSynthesis.cancel()
      setTimeout(() => speakQuestion(questionsTranslations[newLang][currentQuestion].audioText), 100)
    }
  }

  const handleAnswer = async (answer) => {
    const question = questions[currentQuestion]
    const newAnswers = { ...answers, [question.id]: answer }
    setAnswers(newAnswers)

    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1)
      setSliderValue(5)
      setNumberValue("")
      setTextValue("")
    } else {
      const patientCode = `PT-${Date.now().toString(36).toUpperCase()}-${Math.random().toString(36).substring(2, 6).toUpperCase()}`

      const riskAnalysis = calculateRiskWithAI(newAnswers)
      const userId = localStorage.getItem("userId")
      const doctorId = localStorage.getItem("doctorId")
      const userName = localStorage.getItem("userName")
      const batchId = localStorage.getItem("batchId")

      // Save patient code
      localStorage.setItem("patientCode", patientCode)

      const response = await fetch("/api/checkins/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          userName,
          doctorId,
          batchId,
          patientCode,
          answers: newAnswers,
          riskScore: riskAnalysis.riskScore,
          aiSummary: riskAnalysis.aiSummary,
          symptoms: riskAnalysis.symptoms,
          vitals: riskAnalysis.vitals,
          timestamp: new Date().toISOString(),
          language,
          isInitialCheckup: true,
          condition: newAnswers[1],
          medications: newAnswers[2],
        }),
      })

      if (response.ok) {
        router.push("/patient/home")
      }
    }
  }

  const calculateRiskWithAI = (answers) => {
    let score = 0
    const symptoms = []
    const vitals = {}

    if (answers[3] === "yes") {
      score += 2
      symptoms.push("Fever")
    }

    const painLevel = answers[4]
    vitals.painLevel = painLevel
    if (painLevel > 7) {
      score += 3
      symptoms.push("Severe Pain")
    } else if (painLevel > 4) {
      score += 1
      symptoms.push("Moderate Pain")
    }

    const sleepHours = answers[5]
    vitals.sleepHours = sleepHours
    if (sleepHours < 5) {
      score += 2
      symptoms.push("Poor Sleep")
    }

    const spo2 = answers[6]
    vitals.spo2 = spo2
    if (spo2 < 90) {
      score += 5
      symptoms.push("Critical Low Oxygen")
    } else if (spo2 < 95) {
      score += 2
      symptoms.push("Mild SPO2 Drop")
    }

    if (answers[7] === "yes") {
      score += 3
      symptoms.push("Breathlessness")
    }

    const heartRate = answers[8]
    vitals.heartRate = heartRate
    if (heartRate > 100 || heartRate < 60) {
      score += 2
      symptoms.push("Abnormal Heart Rate")
    }

    let riskScore = "low"
    let aiSummary = ""

    if (score >= 8) {
      riskScore = "high"
      aiSummary = `🚨 URGENT - Initial Assessment: Patient ${answers[1] || "condition not specified"}. Critical symptoms detected: ${symptoms.join(", ")}. ${spo2 < 90 ? "CRITICAL: Oxygen saturation dangerously low. " : ""}Immediate doctor review required within 2-4 hours.`
    } else if (score >= 4) {
      riskScore = "medium"
      aiSummary = `⚠️ MODERATE - Initial Assessment: Patient ${answers[1] || "condition not specified"}. Symptoms: ${symptoms.join(", ")}. Regular monitoring needed. Doctor review recommended within 24 hours.`
    } else {
      riskScore = "low"
      aiSummary = `✅ STABLE - Initial Assessment: Patient ${answers[1] || "condition not specified"}. ${symptoms.length > 0 ? `Minor symptoms: ${symptoms.join(", ")}.` : "No significant symptoms."} Vitals within acceptable range. Continue routine monitoring.`
    }

    return {
      riskScore,
      aiSummary,
      symptoms: symptoms.length > 0 ? symptoms : ["No Symptoms"],
      vitals,
    }
  }

  if (questions.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
  }

  const question = questions[currentQuestion]

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50 p-4 py-12">
      <div className="max-w-2xl mx-auto">
        <Card className="p-8 shadow-lg">
          <div className="flex justify-end mb-6">
            <Select value={language} onValueChange={handleLanguageChange}>
              <SelectTrigger className="w-[180px]">
                <SelectValue placeholder="Select Language" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="en-US">English</SelectItem>
                <SelectItem value="hi-IN">हिंदी (Hindi)</SelectItem>
                <SelectItem value="mr-IN">मराठी (Marathi)</SelectItem>
              </SelectContent>
            </Select>
          </div>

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
            <h1 className="text-2xl font-bold text-foreground mb-1">Initial Health Checkup</h1>
            <p className="text-sm text-muted-foreground">AI Nurse - Complete Assessment</p>
          </div>

          <div className="flex items-center justify-center gap-2 mb-6">
            <Button
              onClick={() => {
                const newVoice = !voiceEnabled
                setVoiceEnabled(newVoice)
                localStorage.setItem("voiceEnabled", newVoice ? "true" : "false")
                if (newVoice) {
                  speakQuestion(question.audioText)
                } else {
                  window.speechSynthesis.cancel()
                }
              }}
              size="sm"
              variant="outline"
              className="text-xs"
            >
              {voiceEnabled ? "🎙️ Voice On - Click to Turn Off" : "🔇 Voice Off - Click to Turn On"}
            </Button>
          </div>

          <div className="mb-6">
            <div className="flex justify-between text-sm text-muted-foreground mb-2">
              <span>
                Question {currentQuestion + 1} of {questions.length}
              </span>
              <span>{Math.round(((currentQuestion + 1) / questions.length) * 100)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-2">
              <div
                className="bg-blue-600 h-2 rounded-full transition-all"
                style={{ width: `${((currentQuestion + 1) / questions.length) * 100}%` }}
              />
            </div>
          </div>

          <div className="mb-8">
            <h2 className="text-2xl font-semibold text-center mb-8 text-balance">{question.question}</h2>

            {question.type === "text" && (
              <div className="space-y-4">
                <Input
                  type="text"
                  value={textValue}
                  onChange={(e) => setTextValue(e.target.value)}
                  placeholder="Type your answer..."
                  className="text-lg p-4"
                />
                <Button
                  onClick={() => handleAnswer(textValue)}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                  disabled={!textValue.trim()}
                >
                  Continue
                </Button>
              </div>
            )}

            {question.type === "yesno" && (
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => handleAnswer("yes")}
                  size="lg"
                  className="h-20 text-lg bg-green-600 hover:bg-green-700"
                >
                  ✓ Yes
                </Button>
                <Button onClick={() => handleAnswer("no")} size="lg" variant="destructive" className="h-20 text-lg">
                  ✗ No
                </Button>
              </div>
            )}

            {question.type === "slider" && (
              <div className="space-y-6">
                <div className="text-center">
                  <span className="text-5xl font-bold text-blue-600">{sliderValue}</span>
                  <span className="text-2xl text-muted-foreground">/10</span>
                </div>
                <input
                  type="range"
                  min="0"
                  max="10"
                  value={sliderValue}
                  onChange={(e) => setSliderValue(Number.parseInt(e.target.value))}
                  className="w-full h-3 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-blue-600"
                />
                <div className="flex justify-between text-xs text-muted-foreground">
                  <span>No Pain</span>
                  <span>Severe Pain</span>
                </div>
                <Button
                  onClick={() => handleAnswer(sliderValue)}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  Continue
                </Button>
              </div>
            )}

            {question.type === "number" && (
              <div className="space-y-4">
                <input
                  type="number"
                  min="0"
                  value={numberValue}
                  onChange={(e) => setNumberValue(e.target.value)}
                  className="w-full text-center text-4xl font-bold border-2 border-gray-300 rounded-lg p-4 focus:border-blue-600 focus:outline-none"
                  placeholder="0"
                />
                <Button
                  onClick={() => handleAnswer(Number.parseInt(numberValue) || 0)}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                  disabled={!numberValue}
                >
                  Continue
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
