"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import Image from "next/image"

const questionsTranslations = {
  "en-US": [
    {
      id: 1,
      question: "Do you have a fever today?",
      type: "yesno",
      audioText: "Do you have a fever today?",
    },
    {
      id: 2,
      question: "Did you take your medicines?",
      type: "yesno",
      audioText: "Did you take your medicines today?",
    },
    {
      id: 3,
      question: "How would you rate your pain level?",
      type: "slider",
      audioText: "On a scale of zero to ten, how would you rate your pain level?",
    },
    {
      id: 4,
      question: "Are you experiencing any nausea?",
      type: "yesno",
      audioText: "Are you experiencing any nausea?",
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
      question: "Are you experiencing breathlessness or difficulty breathing?",
      type: "yesno",
      audioText: "Are you experiencing breathlessness or difficulty breathing?",
    },
    {
      id: 8,
      question: "Are you experiencing any dizziness?",
      type: "yesno",
      audioText: "Are you experiencing any dizziness?",
    },
    {
      id: 9,
      question: "What is your current heart rate (beats per minute)?",
      type: "number",
      audioText: "What is your current heart rate in beats per minute?",
    },
    {
      id: 10,
      question: "How would you rate your overall energy level today?",
      type: "slider",
      audioText:
        "On a scale of zero to ten, with zero being very low energy and ten being very high energy, how would you rate your overall energy level today?",
    },
  ],
  "hi-IN": [
    {
      id: 1,
      question: "क्या आपको आज बुखार है?",
      type: "yesno",
      audioText: "क्या आपको आज बुखार है?",
    },
    {
      id: 2,
      question: "क्या आपने अपनी दवाएं ली हैं?",
      type: "yesno",
      audioText: "क्या आपने आज अपनी दवाएं ली हैं?",
    },
    {
      id: 3,
      question: "आप अपने दर्द के स्तर को कैसे रेट करेंगे?",
      type: "slider",
      audioText: "शून्य से दस के पैमाने पर, आप अपने दर्द के स्तर को कैसे रेट करेंगे?",
    },
    {
      id: 4,
      question: "क्या आप किसी मतली का अनुभव कर रहे हैं?",
      type: "yesno",
      audioText: "क्या आप किसी मतली का अनुभव कर रहे हैं?",
    },
    {
      id: 5,
      question: "आपने कल रात कितने घंटे सोए?",
      type: "number",
      audioText: "आपने कल रात कितने घंटे सोए?",
    },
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
      question: "क्या आपको चक्कर आ रहे हैं?",
      type: "yesno",
      audioText: "क्या आपको चक्कर आ रहे हैं?",
    },
    {
      id: 9,
      question: "आपकी वर्तमान हृदय गति क्या है?",
      type: "number",
      audioText: "आपकी वर्तमान हृदय गति प्रति मिनट कितनी धड़कन है?",
    },
    {
      id: 10,
      question: "आज आप अपनी ऊर्जा को कैसे रेट करेंगे?",
      type: "slider",
      audioText: "शून्य से दस के पैमाने पर, आज आप अपनी ऊर्जा को कैसे रेट करेंगे?",
    },
  ],
  "mr-IN": [
    {
      id: 1,
      question: "तुम्हाला आज ताप आहे का?",
      type: "yesno",
      audioText: "तुम्हाला आज ताप आहे का?",
    },
    {
      id: 2,
      question: "तुम्ही तुमची औषधे घेतलीत का?",
      type: "yesno",
      audioText: "तुम्ही आज तुमची औषधे घेतलीत का?",
    },
    {
      id: 3,
      question: "तुम्ही तुमच्या वेदनांचा दर्जा कसा दराल?",
      type: "slider",
      audioText: "शून्य ते दहा च्या प्रमाणात, तुम्ही तुमच्या वेदनांचा दर्जा कसा दराल?",
    },
    {
      id: 4,
      question: "तुम्हाला मळमळ जाणवते का?",
      type: "yesno",
      audioText: "तुम्हाला मळमळ जाणवते का?",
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
      question: "तुम्हाला चक्कर येत आहे का?",
      type: "yesno",
      audioText: "तुम्हाला चक्कर येत आहे का?",
    },
    {
      id: 9,
      question: "तुमचा सध्याचा हृदयगती काय आहे?",
      type: "number",
      audioText: "तुमचा सध्याचा हृदयगती प्रति मिनिट किती धडधडते?",
    },
    {
      id: 10,
      question: "आज तुम्ही तुमच्या ऊर्जेला कसे रेट कराल?",
      type: "slider",
      audioText: "शून्य ते दहा च्या प्रमाणात, आज तुम्ही तुमच्या ऊर्जेला कसे रेट कराल?",
    },
  ],
}

export default function DailyCheckin() {
  const router = useRouter()
  const [userRole, setUserRole] = useState(null)
  const [showVoicePrompt, setShowVoicePrompt] = useState(true)
  const [voiceEnabled, setVoiceEnabled] = useState(false)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [answers, setAnswers] = useState({})
  const [sliderValue, setSliderValue] = useState(5)
  const [numberValue, setNumberValue] = useState("")
  const [language, setLanguage] = useState("en-US")
  const [questions, setQuestions] = useState([])

  useEffect(() => {
    const role = localStorage.getItem("userRole")
    const doctorId = localStorage.getItem("doctorId")

    console.log("[v0] Checkin page accessed by role:", role)

    if (role === "doctor") {
      console.log("[v0] Doctor attempted to access patient check-in, redirecting")
      router.push("/doctor/dashboard")
      return
    }

    if (role !== "patient" || !doctorId) {
      console.log("[v0] Invalid user access to check-in, redirecting to home")
      router.push("/")
      return
    }

    setUserRole(role)

    const preferredLanguage = localStorage.getItem("preferredLanguage") || "en-US"
    setLanguage(preferredLanguage)
    setQuestions(questionsTranslations[preferredLanguage])
  }, [router])

  useEffect(() => {
    if (voiceEnabled && questions.length > 0 && !showVoicePrompt) {
      speakQuestion(questions[currentQuestion].audioText)
    }
  }, [currentQuestion, voiceEnabled, questions, showVoicePrompt])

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

  const handleVoiceChoice = (enabled) => {
    setVoiceEnabled(enabled)
    setShowVoicePrompt(false)
    if (enabled && questions.length > 0) {
      setTimeout(() => speakQuestion(questions[0].audioText), 500)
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
    } else {
      const riskAnalysis = calculateRiskWithAI(newAnswers)
      const userId = localStorage.getItem("userId")
      const doctorId = localStorage.getItem("doctorId")
      const userName = localStorage.getItem("userName")
      const batchId = localStorage.getItem("batchId")

      await fetch("/api/checkins/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          userId,
          userName,
          doctorId,
          batchId,
          answers: newAnswers,
          riskScore: riskAnalysis.riskScore,
          aiSummary: riskAnalysis.aiSummary,
          aiRecommendations: riskAnalysis.aiRecommendations,
          symptoms: riskAnalysis.symptoms,
          vitals: riskAnalysis.vitals,
          timestamp: new Date().toISOString(),
          language,
        }),
      })

      router.push("/patient/home")
    }
  }

  const calculateRiskWithAI = (answers) => {
    let score = 0
    const symptoms = []
    const vitals = {}
    const recommendations = []

    // Fever check
    if (answers[1] === "yes") {
      score += 2
      symptoms.push("Fever")
      recommendations.push("Monitor temperature every 4 hours and maintain hydration")
    }

    // Medication adherence
    if (answers[2] === "no") {
      score += 1
      symptoms.push("Missed Medication")
      recommendations.push("Take prescribed medications as scheduled to maintain treatment effectiveness")
    }

    // Pain level
    const painLevel = answers[3]
    vitals.painLevel = painLevel
    if (painLevel > 7) {
      score += 3
      symptoms.push("Severe Pain")
      recommendations.push("Contact doctor immediately for pain management review")
    } else if (painLevel > 4) {
      score += 1
      symptoms.push("Moderate Pain")
      recommendations.push("Use prescribed pain relief medication and rest")
    }

    // Nausea
    if (answers[4] === "yes") {
      score += 1
      symptoms.push("Nausea")
      recommendations.push("Avoid heavy meals, stay hydrated with small sips of water")
    }

    // Sleep hours
    const sleepHours = answers[5]
    vitals.sleepHours = sleepHours
    if (sleepHours < 5) {
      score += 2
      symptoms.push("Poor Sleep")
      recommendations.push("Establish regular sleep routine and discuss sleep issues with doctor")
    } else if (sleepHours < 6) {
      score += 1
      recommendations.push("Aim for 7-8 hours of sleep for better recovery")
    }

    // SPO2 level
    const spo2 = answers[6]
    vitals.spo2 = spo2
    if (spo2 < 90) {
      score += 5
      symptoms.push("Low Oxygen Level")
      recommendations.push("URGENT: Seek immediate medical attention for low oxygen levels")
    } else if (spo2 < 95) {
      score += 2
      symptoms.push("Mild SPO2 Drop")
      recommendations.push("Monitor oxygen levels closely and practice deep breathing exercises")
    }

    // Breathlessness
    if (answers[7] === "yes") {
      score += 3
      symptoms.push("Breathlessness")
      recommendations.push("Rest in comfortable position, practice slow breathing, contact doctor if worsening")
    }

    // Dizziness
    if (answers[8] === "yes") {
      score += 2
      symptoms.push("Dizziness")
      recommendations.push("Avoid sudden movements, stay hydrated, sit or lie down when dizzy")
    }

    // Heart rate
    const heartRate = answers[9]
    vitals.heartRate = heartRate
    if (heartRate > 100 || heartRate < 60) {
      score += 2
      symptoms.push("Abnormal Heart Rate")
      recommendations.push("Monitor heart rate regularly and inform doctor of persistent abnormalities")
    }

    // Energy level
    const energyLevel = answers[10]
    vitals.energyLevel = energyLevel
    if (energyLevel < 3) {
      score += 2
      symptoms.push("Low Energy")
      recommendations.push("Ensure adequate rest, nutrition, and gradual increase in activity")
    }

    // Determine risk score
    let riskScore = "low"
    let aiSummary = ""

    if (score >= 8) {
      riskScore = "high"
      aiSummary = `URGENT: Patient showing ${symptoms.length} critical symptoms including ${symptoms.slice(0, 3).join(", ")}. ${
        spo2 < 90 ? "Dangerously low oxygen saturation. " : ""
      }${answers[7] === "yes" ? "Experiencing breathlessness. " : ""}${
        answers[8] === "yes" ? "Dizziness present. " : ""
      }Immediate doctor review recommended within 2-4 hours.`
    } else if (score >= 4) {
      riskScore = "medium"
      aiSummary = `Moderate concern: Patient reporting ${symptoms.join(", ").toLowerCase()}. ${
        spo2 < 95 && spo2 >= 90 ? "Mild SPO2 drop with " : ""
      }${answers[7] === "yes" ? "breathlessness noted. " : ""}${
        answers[8] === "yes" ? "Dizziness present. " : ""
      }Recommend doctor review within 24 hours for assessment.`
    } else {
      riskScore = "low"
      aiSummary = `Patient stable. ${
        symptoms.length > 0
          ? `Minor symptoms: ${symptoms.join(", ").toLowerCase()}. `
          : "No significant symptoms reported. "
      }Vitals within acceptable range. Continue routine monitoring. Next check-in scheduled.`

      if (recommendations.length === 0) {
        recommendations.push("Continue current medication regimen")
        recommendations.push("Maintain regular sleep schedule of 7-8 hours")
        recommendations.push("Stay hydrated and follow prescribed diet")
      }
    }

    return {
      riskScore,
      aiSummary,
      aiRecommendations: recommendations,
      symptoms: symptoms.length > 0 ? symptoms : ["No Symptoms"],
      vitals,
    }
  }

  if (!userRole) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <Card className="p-8">
          <p className="text-muted-foreground">Verifying access...</p>
        </Card>
      </div>
    )
  }

  if (questions.length === 0) {
    return <div className="min-h-screen flex items-center justify-center">Loading...</div>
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
              Would you like to enable voice mode for your check-in?
            </p>
          </div>

          <div className="space-y-3">
            <Button
              onClick={() => handleVoiceChoice(true)}
              className="w-full bg-blue-600 hover:bg-blue-700 h-14 text-lg"
            >
              Yes, Enable Voice
            </Button>
            <Button onClick={() => handleVoiceChoice(false)} variant="outline" className="w-full h-14 text-lg">
              Continue Without Voice
            </Button>
          </div>
        </Card>
      </div>
    )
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
            <h1 className="text-2xl font-bold text-foreground mb-1">AI Nurse</h1>
            <p className="text-sm text-muted-foreground">Daily Check-in</p>
          </div>

          <div className="flex items-center justify-center gap-2 mb-6">
            {voiceEnabled ? (
              <Button
                onClick={() => {
                  setVoiceEnabled(false)
                  window.speechSynthesis.cancel()
                }}
                size="sm"
                variant="outline"
                className="text-xs"
              >
                Voice On - Click to Turn Off
              </Button>
            ) : (
              <Button
                onClick={() => {
                  setVoiceEnabled(true)
                  speakQuestion(question.audioText)
                }}
                size="sm"
                variant="outline"
                className="text-xs"
              >
                Voice Off - Click to Turn On
              </Button>
            )}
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

            {question.type === "yesno" && (
              <div className="grid grid-cols-2 gap-4">
                <Button
                  onClick={() => handleAnswer("yes")}
                  size="lg"
                  className="h-20 text-lg bg-green-600 hover:bg-green-700"
                >
                  {language === "en-US" ? "✓ Yes" : language === "hi-IN" ? "✓ हाँ" : "✓ होय"}
                </Button>
                <Button onClick={() => handleAnswer("no")} size="lg" variant="destructive" className="h-20 text-lg">
                  {language === "en-US" ? "✗ No" : language === "hi-IN" ? "✗ नहीं" : "✗ नाही"}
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
                  <span>{language === "en-US" ? "No Pain" : language === "hi-IN" ? "कोई दर्द नहीं" : "वेदना नाही"}</span>
                  <span>{language === "en-US" ? "Severe Pain" : language === "hi-IN" ? "गंभीर दर्द" : "तीव्र वेदना"}</span>
                </div>
                <Button
                  onClick={() => handleAnswer(sliderValue)}
                  className="w-full bg-blue-600 hover:bg-blue-700"
                  size="lg"
                >
                  {language === "en-US" ? "Continue" : language === "hi-IN" ? "जारी रखें" : "सुरू ठेवा"}
                </Button>
              </div>
            )}

            {question.type === "number" && (
              <div className="space-y-4">
                <input
                  type="number"
                  min="0"
                  max="24"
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
                  {language === "en-US" ? "Continue" : language === "hi-IN" ? "जारी रखें" : "सुरू ठेवा"}
                </Button>
              </div>
            )}
          </div>
        </Card>
      </div>
    </div>
  )
}
