"use client"

import { useEffect, useState } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Activity, Heart, Droplet, Moon, Settings, Calendar, Bell } from "lucide-react"
import Image from "next/image"

export default function PatientHome() {
  const router = useRouter()
  const [checkinHistory, setCheckinHistory] = useState([])
  const [appointments, setAppointments] = useState([])
  const [messages, setMessages] = useState([])
  const [userName, setUserName] = useState("")
  const [doctorInfo, setDoctorInfo] = useState(null)

  useEffect(() => {
    const name = localStorage.getItem("userName") || "Patient"
    const drId = localStorage.getItem("doctorId") || "Not assigned"
    const batchId = localStorage.getItem("batchId")
    const userId = localStorage.getItem("userId")

    setUserName(name)

    const fetchDoctorInfo = async () => {
      if (drId && drId !== "Not assigned") {
        const response = await fetch(`/api/doctors/info/${drId}`)
        if (response.ok) {
          const data = await response.json()
          setDoctorInfo(data)
        }
      }
    }

    const fetchCheckinHistory = async () => {
      const response = await fetch(`/api/checkins/history?userId=${userId}`)
      if (response.ok) {
        const data = await response.json()
        setCheckinHistory(data)
      }
    }

    const fetchAppointments = async () => {
      const response = await fetch(`/api/appointments/${userId}`)
      if (response.ok) {
        const data = await response.json()
        setAppointments(data.filter((apt) => new Date(apt.date) >= new Date()))
      }
    }

    const fetchMessages = async () => {
      const response = await fetch(`/api/messages/${userId}`)
      if (response.ok) {
        const data = await response.json()
        setMessages(data)
      }
    }

    fetchDoctorInfo()
    fetchCheckinHistory()
    fetchAppointments()
    fetchMessages()

    const interval = setInterval(() => {
      fetchMessages()
      fetchAppointments()
    }, 10000)

    return () => clearInterval(interval)
  }, [])

  const getRiskColor = (risk) => {
    switch (risk) {
      case "high":
        return "bg-red-500"
      case "medium":
        return "bg-yellow-500"
      default:
        return "bg-green-500"
    }
  }

  const getRiskBorderColor = (risk) => {
    switch (risk) {
      case "high":
        return "border-red-200 bg-red-50/50"
      case "medium":
        return "border-yellow-200 bg-yellow-50/50"
      default:
        return "border-green-200 bg-green-50/50"
    }
  }

  const formatDate = (timestamp) => {
    return new Date(timestamp).toLocaleDateString("en-US", {
      year: "numeric",
      month: "short",
      day: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    })
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-blue-50">
      <div className="bg-white/90 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="max-w-4xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="relative w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 p-2 shadow-md">
                <Image src="/images/ai-nurse.png" alt="AI Nurse" width={48} height={48} className="object-contain" />
              </div>
              <div>
                <h1 className="text-xl font-bold text-slate-800">Hello, {userName}</h1>
                <p className="text-sm text-slate-600">How are you feeling today?</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              <Button variant="outline" size="icon" onClick={() => router.push("/patient/profile")}>
                <Settings className="h-5 w-5" />
              </Button>
              <Button
                variant="outline"
                onClick={() => {
                  localStorage.clear()
                  router.push("/")
                }}
              >
                Sign Out
              </Button>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
        {doctorInfo && (
          <Card className="p-6 shadow-md bg-gradient-to-r from-blue-50 to-indigo-50 border border-blue-200">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-blue-600 to-indigo-600 flex items-center justify-center text-white font-bold text-2xl shadow-md">
                {doctorInfo.name.charAt(0)}
              </div>
              <div className="flex-1">
                <h2 className="text-xl font-semibold text-slate-800 mb-1">{doctorInfo.name}</h2>
                <p className="text-sm text-slate-600">{doctorInfo.specialization}</p>
              </div>
              <Badge className="bg-blue-600 text-white shadow-sm">Your Doctor</Badge>
            </div>
          </Card>
        )}

        {appointments.length > 0 && (
          <Card className="p-6 shadow-md bg-gradient-to-r from-violet-50 to-purple-50 border border-violet-200">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Calendar className="h-5 w-5 text-purple-600" />
              Upcoming Appointments
            </h3>
            <div className="space-y-2">
              {appointments.map((apt) => (
                <div key={apt.id} className="flex items-center justify-between p-3 bg-white rounded-lg border">
                  <div>
                    <p className="font-semibold">
                      {new Date(apt.date).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </p>
                    <p className="text-sm text-muted-foreground">
                      {apt.time} • {apt.reason}
                    </p>
                  </div>
                  <Badge className="bg-purple-600 text-white">Scheduled</Badge>
                </div>
              ))}
            </div>
          </Card>
        )}

        {messages.length > 0 && (
          <Card className="p-6 shadow-md bg-gradient-to-r from-sky-50 to-blue-50 border border-sky-200">
            <h3 className="font-semibold mb-3 flex items-center gap-2">
              <Bell className="h-5 w-5 text-blue-600" />
              Messages from Doctor
              {messages.filter((m) => !m.read).length > 0 && (
                <Badge className="bg-red-500 text-white ml-2">{messages.filter((m) => !m.read).length} New</Badge>
              )}
            </h3>
            <div className="space-y-2">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`p-4 rounded-lg border ${msg.read ? "bg-white/50" : "bg-white border-blue-300"}`}
                >
                  <div className="flex items-start justify-between mb-2">
                    <p className="font-semibold text-sm">{msg.title}</p>
                    {!msg.read && <Badge className="bg-blue-600 text-white text-xs">New</Badge>}
                  </div>
                  <p className="text-sm text-muted-foreground mb-2">{msg.content}</p>
                  <p className="text-xs text-muted-foreground">{new Date(msg.timestamp).toLocaleString()}</p>
                </div>
              ))}
            </div>
          </Card>
        )}

        <Card className="p-8 text-center shadow-md border border-slate-200 bg-white/90 backdrop-blur-sm">
          <div className="mb-6">
            <div className="text-5xl mb-4">💙</div>
            <h2 className="text-2xl font-bold text-slate-800 mb-2">Daily Check-in</h2>
            <p className="text-slate-600">
              {checkinHistory.length > 0
                ? "Ready for your next check-in?"
                : "Complete your first check-in with AI Nurse"}
            </p>
          </div>
          <Button
            onClick={() => router.push("/patient/checkin")}
            size="lg"
            className="bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 h-14 px-8 text-lg shadow-md"
          >
            Start Check-in
          </Button>
        </Card>

        {checkinHistory.length > 0 && (
          <Card className="p-6 shadow-sm">
            <h2 className="text-xl font-semibold mb-4">Check-in History</h2>
            <div className="space-y-4">
              {checkinHistory.map((checkin, index) => (
                <Card key={index} className={`p-5 border-2 ${getRiskBorderColor(checkin.riskScore)}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-lg">{formatDate(checkin.timestamp)}</p>
                      <p className="text-xs text-muted-foreground">Check-in completed</p>
                    </div>
                    <Badge className={`${getRiskColor(checkin.riskScore)} text-white`}>
                      {checkin.riskScore.toUpperCase()}
                    </Badge>
                  </div>

                  {checkin.aiSummary && (
                    <div className="mb-3 p-3 bg-white/50 rounded-lg">
                      <p className="text-sm leading-relaxed">{checkin.aiSummary}</p>
                    </div>
                  )}

                  {checkin.vitals && Object.keys(checkin.vitals).length > 0 && (
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-2 mb-3">
                      {checkin.vitals.spo2 && (
                        <div className="flex items-center gap-2 p-2 bg-white rounded">
                          <Droplet className="h-4 w-4 text-blue-600" />
                          <div>
                            <p className="text-xs text-muted-foreground">SPO2</p>
                            <p className="text-sm font-bold">{checkin.vitals.spo2}%</p>
                          </div>
                        </div>
                      )}
                      {checkin.vitals.heartRate && (
                        <div className="flex items-center gap-2 p-2 bg-white rounded">
                          <Heart className="h-4 w-4 text-red-600" />
                          <div>
                            <p className="text-xs text-muted-foreground">Heart</p>
                            <p className="text-sm font-bold">{checkin.vitals.heartRate}</p>
                          </div>
                        </div>
                      )}
                      {checkin.vitals.painLevel !== undefined && (
                        <div className="flex items-center gap-2 p-2 bg-white rounded">
                          <Activity className="h-4 w-4 text-orange-600" />
                          <div>
                            <p className="text-xs text-muted-foreground">Pain</p>
                            <p className="text-sm font-bold">{checkin.vitals.painLevel}/10</p>
                          </div>
                        </div>
                      )}
                      {checkin.vitals.sleepHours && (
                        <div className="flex items-center gap-2 p-2 bg-white rounded">
                          <Moon className="h-4 w-4 text-purple-600" />
                          <div>
                            <p className="text-xs text-muted-foreground">Sleep</p>
                            <p className="text-sm font-bold">{checkin.vitals.sleepHours}h</p>
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  {checkin.symptoms && checkin.symptoms.length > 0 && (
                    <div className="flex flex-wrap gap-1">
                      {checkin.symptoms.map((symptom, idx) => (
                        <span key={idx} className="text-xs bg-white px-2 py-1 rounded-full border">
                          {symptom}
                        </span>
                      ))}
                    </div>
                  )}
                </Card>
              ))}
            </div>
          </Card>
        )}

        <Card className="p-6 shadow-sm bg-blue-50/50 border-blue-200">
          <h3 className="font-semibold mb-3">Health Tips</h3>
          <ul className="space-y-2 text-sm">
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span>Take your medications at the same time each day</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span>Stay hydrated by drinking 8 glasses of water daily</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-blue-600">•</span>
              <span>Get at least 7-8 hours of sleep each night</span>
            </li>
          </ul>
        </Card>
      </div>
    </div>
  )
}
