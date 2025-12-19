"use client"

import { useEffect, useState } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { ArrowLeft, Phone, Calendar, Activity, Heart, Droplet, Brain, Moon, X } from "lucide-react"

export default function PatientDetail() {
  const router = useRouter()
  const params = useParams()
  const patientId = params?.id
  
  const [patient, setPatient] = useState(null)
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [scheduleForm, setScheduleForm] = useState({
    date: "",
    time: "",
    reason: "",
  })
  const [scheduleSuccess, setScheduleSuccess] = useState(false)

  useEffect(() => {
    if (!patientId) return

    const fetchPatient = async () => {
      const response = await fetch(`/api/patients/${patientId}`)
      if (response.ok) {
        const data = await response.json()
        setPatient(data)
      }
    }

    fetchPatient()

    const interval = setInterval(fetchPatient, 5000)
    return () => clearInterval(interval)
  }, [patientId])

  const handleScheduleAppointment = async (e) => {
    e.preventDefault()

    const doctorId = localStorage.getItem("userId")
    const appointment = {
      patientId: patient.id,
      patientName: patient.name,
      doctorId,
      date: scheduleForm.date,
      time: scheduleForm.time,
      reason: scheduleForm.reason,
    }

    const response = await fetch("/api/appointments/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(appointment),
    })

    if (response.ok) {
      setScheduleSuccess(true)
      setTimeout(() => {
        setShowScheduleModal(false)
        setScheduleSuccess(false)
        setScheduleForm({ date: "", time: "", reason: "" })
      }, 2000)
    }
  }

  if (!patient) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <div className="text-5xl mb-4">🔍</div>
          <h2 className="text-xl font-semibold mb-2">Patient not found</h2>
          <Button onClick={() => router.push("/doctor/dashboard")}>Back to Dashboard</Button>
        </div>
      </div>
    )
  }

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
        return "border-red-300 bg-red-50"
      case "medium":
        return "border-yellow-300 bg-yellow-50"
      default:
        return "border-green-300 bg-green-50"
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-6xl mx-auto px-4 py-4">
          <Button variant="ghost" onClick={() => router.push("/doctor/dashboard")} className="mb-2">
            <ArrowLeft className="h-4 w-4 mr-2" />
            Back to Dashboard
          </Button>
        </div>
      </div>

      <div className="max-w-6xl mx-auto px-4 py-8 space-y-6">
        <Card className="p-6 shadow-sm">
          <div className="flex items-start justify-between mb-6">
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-2xl shadow">
                {patient.name.charAt(0)}
              </div>
              <div>
                <h1 className="text-3xl font-bold">{patient.name}</h1>
                <p className="text-muted-foreground">
                  Age: {patient.age} • {patient.condition}
                </p>
                {patient.phone && <p className="text-sm text-muted-foreground">📞 {patient.phone}</p>}
                {patient.email && <p className="text-sm text-muted-foreground">✉️ {patient.email}</p>}
              </div>
            </div>
            <Badge className={`${getRiskColor(patient.riskScore)} text-white text-lg px-4 py-1`}>
              {patient.riskScore?.toUpperCase() || "UNKNOWN"} RISK
            </Badge>
          </div>

          <div className="flex gap-3">
            <Button className="bg-blue-600 hover:bg-blue-700">
              <Phone className="h-4 w-4 mr-2" />
              Call Patient
            </Button>
            <Button variant="outline" onClick={() => setShowScheduleModal(true)}>
              <Calendar className="h-4 w-4 mr-2" />
              Schedule Visit
            </Button>
          </div>
        </Card>

        <Card className={`p-6 shadow-sm border-2 ${getRiskBorderColor(patient.riskScore)}`}>
          <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
            <Brain className="h-5 w-5" />
            AI Analysis Summary
          </h2>
          <p className="text-muted-foreground leading-relaxed">{patient.aiSummary}</p>
        </Card>

        {patient.vitals && Object.keys(patient.vitals).length > 0 && (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
            {patient.vitals.spo2 && (
              <Card className="p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-blue-100 flex items-center justify-center">
                    <Droplet className="h-5 w-5 text-blue-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Oxygen Level</p>
                    <p className="text-2xl font-bold">{patient.vitals.spo2}%</p>
                  </div>
                </div>
              </Card>
            )}
            {patient.vitals.heartRate && (
              <Card className="p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-red-100 flex items-center justify-center">
                    <Heart className="h-5 w-5 text-red-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Heart Rate</p>
                    <p className="text-2xl font-bold">{patient.vitals.heartRate} bpm</p>
                  </div>
                </div>
              </Card>
            )}
            {patient.vitals.painLevel !== undefined && (
              <Card className="p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-orange-100 flex items-center justify-center">
                    <Activity className="h-5 w-5 text-orange-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Pain Level</p>
                    <p className="text-2xl font-bold">{patient.vitals.painLevel}/10</p>
                  </div>
                </div>
              </Card>
            )}
            {patient.vitals.sleepHours && (
              <Card className="p-4 shadow-sm">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-full bg-purple-100 flex items-center justify-center">
                    <Moon className="h-5 w-5 text-purple-600" />
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground">Sleep Hours</p>
                    <p className="text-2xl font-bold">{patient.vitals.sleepHours}h</p>
                  </div>
                </div>
              </Card>
            )}
          </div>
        )}

        {patient.checkinHistory && patient.checkinHistory.length > 0 && patient.checkinHistory[0].aiRecommendations && (
          <Card className={`p-6 shadow-sm border-2 ${getRiskBorderColor(patient.riskScore)}`}>
            <h2 className="text-lg font-semibold mb-3 flex items-center gap-2">
              <Brain className="h-5 w-5" />
              AI Nurse Recommendations (Latest Check-in)
            </h2>
            <ul className="space-y-2">
              {patient.checkinHistory[0].aiRecommendations.map((recommendation, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-blue-600 font-bold mt-1">•</span>
                  <span className="flex-1">{recommendation}</span>
                </li>
              ))}
            </ul>
            <div className="mt-4 pt-4 border-t">
              <p className="text-sm text-muted-foreground">
                You can review and approve these AI recommendations or provide your own clinical guidance.
              </p>
            </div>
          </Card>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Current Symptoms</h2>
            <div className="flex flex-wrap gap-2">
              {patient.symptoms.map((symptom, idx) => (
                <span key={idx} className="bg-blue-50 px-3 py-1 rounded-full border text-sm">
                  {symptom}
                </span>
              ))}
            </div>
          </Card>

          <Card className="p-6 shadow-sm">
            <h2 className="text-lg font-semibold mb-4">Last Check-in</h2>
            <p className="text-2xl font-bold text-blue-600 mb-1">
              {new Date(patient.lastCheckin).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                hour: "2-digit",
                minute: "2-digit",
              })}
            </p>
            <p className="text-sm text-muted-foreground">
              {Math.round((Date.now() - new Date(patient.lastCheckin).getTime()) / (1000 * 60 * 60))} hours ago
            </p>
          </Card>
        </div>

        <Card className="p-6 shadow-sm">
          <h2 className="text-xl font-semibold mb-4">Complete Check-in History</h2>
          <div className="space-y-4">
            {patient.checkinHistory && patient.checkinHistory.length > 0 ? (
              patient.checkinHistory.map((checkin, index) => (
                <Card key={index} className={`p-5 border-2 ${getRiskBorderColor(checkin.riskScore)}`}>
                  <div className="flex items-start justify-between mb-3">
                    <div>
                      <p className="font-semibold text-lg">
                        {new Date(checkin.timestamp).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                      <p className="text-sm text-muted-foreground">
                        {new Date(checkin.timestamp).toLocaleTimeString("en-US", {
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </p>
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

                  <div className="grid grid-cols-2 md:grid-cols-4 gap-3 mb-3">
                    {checkin.vitals?.spo2 && (
                      <div className="text-center p-2 bg-white rounded">
                        <p className="text-xs text-muted-foreground">SPO2</p>
                        <p className="font-bold">{checkin.vitals.spo2}%</p>
                      </div>
                    )}
                    {checkin.vitals?.heartRate && (
                      <div className="text-center p-2 bg-white rounded">
                        <p className="text-xs text-muted-foreground">Heart Rate</p>
                        <p className="font-bold">{checkin.vitals.heartRate}</p>
                      </div>
                    )}
                    {checkin.vitals?.painLevel !== undefined && (
                      <div className="text-center p-2 bg-white rounded">
                        <p className="text-xs text-muted-foreground">Pain</p>
                        <p className="font-bold">{checkin.vitals.painLevel}/10</p>
                      </div>
                    )}
                    {checkin.vitals?.sleepHours && (
                      <div className="text-center p-2 bg-white rounded">
                        <p className="text-xs text-muted-foreground">Sleep</p>
                        <p className="font-bold">{checkin.vitals.sleepHours}h</p>
                      </div>
                    )}
                  </div>

                  {checkin.symptoms && checkin.symptoms.length > 0 && (
                    <div>
                      <p className="text-xs font-medium mb-2">Symptoms:</p>
                      <div className="flex flex-wrap gap-1">
                        {checkin.symptoms.map((symptom, idx) => (
                          <span key={idx} className="text-xs bg-white px-2 py-1 rounded-full border">
                            {symptom}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {checkin.aiRecommendations && checkin.aiRecommendations.length > 0 && (
                    <div className="mt-4 pt-4 border-t">
                      <p className="text-xs font-medium mb-2 flex items-center gap-2">
                        <Brain className="h-4 w-4" />
                        AI Recommendations:
                      </p>
                      <ul className="space-y-1">
                        {checkin.aiRecommendations.map((rec, idx) => (
                          <li key={idx} className="text-xs flex items-start gap-2">
                            <span className="text-blue-600 font-bold">•</span>
                            <span className="flex-1">{rec}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </Card>
              ))
            ) : (
              <p className="text-center text-muted-foreground py-8">No check-in history available</p>
            )}
          </div>
        </Card>
      </div>

      {showScheduleModal && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <Card className="w-full max-w-md p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-semibold">Schedule Appointment</h3>
              <Button variant="ghost" size="icon" onClick={() => setShowScheduleModal(false)}>
                <X className="h-5 w-5" />
              </Button>
            </div>

            {scheduleSuccess ? (
              <div className="text-center py-8">
                <div className="text-5xl mb-4">✅</div>
                <p className="text-lg font-semibold text-green-600">Appointment Scheduled!</p>
              </div>
            ) : (
              <form onSubmit={handleScheduleAppointment} className="space-y-4">
                <div className="space-y-2">
                  <Label htmlFor="date">Date</Label>
                  <Input
                    id="date"
                    type="date"
                    value={scheduleForm.date}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, date: e.target.value })}
                    min={new Date().toISOString().split("T")[0]}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="time">Time</Label>
                  <Input
                    id="time"
                    type="time"
                    value={scheduleForm.time}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, time: e.target.value })}
                    required
                  />
                </div>

                <div className="space-y-2">
                  <Label htmlFor="reason">Reason for Visit</Label>
                  <Input
                    id="reason"
                    value={scheduleForm.reason}
                    onChange={(e) => setScheduleForm({ ...scheduleForm, reason: e.target.value })}
                    placeholder="Follow-up, Review symptoms, etc."
                    required
                  />
                </div>

                <div className="flex gap-3 pt-4">
                  <Button type="submit" className="flex-1 bg-blue-600 hover:bg-blue-700">
                    <Calendar className="h-4 w-4 mr-2" />
                    Confirm Appointment
                  </Button>
                  <Button type="button" variant="outline" onClick={() => setShowScheduleModal(false)}>
                    Cancel
                  </Button>
                </div>
              </form>
            )}
          </Card>
        </div>
      )}
    </div>
  )
}
