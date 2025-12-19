"use client"

import { useState, useEffect } from "react"
import { useRouter } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { Bell, User, Search, Copy, Check, Plus, AlertCircle } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"

export default function DoctorDashboard() {
  const router = useRouter()
  const [patients, setPatients] = useState([])
  const [batches, setBatches] = useState([])
  const [searchTerm, setSearchTerm] = useState("")
  const [filterRisk, setFilterRisk] = useState("all")
  const [doctorId, setDoctorId] = useState("")
  const [isLoadingPatients, setIsLoadingPatients] = useState(true)
  const [isLoadingBatches, setIsLoadingBatches] = useState(true)

  const [showBatchDialog, setShowBatchDialog] = useState(false)
  const [batchName, setBatchName] = useState("")
  const [createdBatch, setCreatedBatch] = useState(null)
  const [copiedBatch, setCopiedBatch] = useState(false)
  const [origin, setOrigin] = useState("")

  const [showCredentials, setShowCredentials] = useState(false)
  const [demoPatients, setDemoPatients] = useState([])
  const [notifications, setNotifications] = useState([])

  useEffect(() => {
    console.log("[v0] Dashboard useEffect triggered")
    const userRole = localStorage.getItem("userRole")
    const myDoctorId = localStorage.getItem("userId")

    console.log("[v0] Doctor dashboard accessed by:", { myDoctorId, userRole })

    if (!myDoctorId || userRole !== "doctor") {
      console.log("[v0] Not authorized, redirecting to home")
      router.push("/")
      return
    }

    // Set the origin for safe window access
    if (typeof window !== "undefined") {
      setOrigin(window.location.origin)
    }

    setDoctorId(myDoctorId)
    fetchPatients(myDoctorId)
    fetchBatches(myDoctorId)

    const interval = setInterval(() => {
      fetchPatients(myDoctorId)
      fetchBatches(myDoctorId)
    }, 30000)

    return () => clearInterval(interval)
  }, [router])

  const fetchBatches = async (id) => {
    setIsLoadingBatches(true)
    try {
      const response = await fetch(`/api/doctors/${id}/batches`)
      const data = await response.json()
      setBatches(data)
    } catch (error) {
      console.error("Error fetching batches:", error)
    } finally {
      setIsLoadingBatches(false)
    }
  }

  const fetchPatients = async (id) => {
    setIsLoadingPatients(true)
    try {
      const response = await fetch(`/api/doctors/${id}/patients`)
      const data = await response.json()
      setPatients(data)
      const demos = data.filter((p) => p.email.includes("demo") && p.id.includes("patient"))
      setDemoPatients(demos)
    } catch (error) {
      console.error("Error fetching patients:", error)
    } finally {
      setIsLoadingPatients(false)
    }
  }

  useEffect(() => {
    console.log("[v0] Batches state changed:", batches.length, batches)
  }, [batches])

  useEffect(() => {
    console.log("[v0] Patients state changed:", patients.length)
  }, [patients])

  useEffect(() => {
    const fetchNotifications = async () => {
      const highRiskPatients = patients.filter((p) => p.riskScore === "high")
      const notifs = highRiskPatients.map((p) => ({
        id: p.id,
        type: "high-risk",
        title: "High Risk Patient Alert",
        message: `${p.name} has been flagged as high risk. Review immediately.`,
        timestamp: new Date().toISOString(),
      }))
      setNotifications(notifs)
    }

    if (patients.length > 0) {
      fetchNotifications()
    }
  }, [patients])

  const createBatch = async () => {
    if (!batchName.trim()) {
      alert("Please enter a batch name")
      return
    }

    console.log("[v0] Creating batch:", { doctorId, batchName })

    const response = await fetch("/api/batches/create", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ doctorId, batchName }),
    })

    if (response.ok) {
      const batch = await response.json()
      console.log("[v0] Batch created:", batch)
      setCreatedBatch(batch)
      setBatchName("")
      setBatches([...batches, batch])
    } else {
      console.log("[v0] Batch creation failed")
      alert("Failed to create batch")
    }
  }

  const copyBatchLink = (batchId) => {
    console.log("[v0] Copy button clicked for batch:", batchId)
    
    if (typeof navigator === "undefined" || !navigator.clipboard) {
      console.error("[v0] Clipboard API not available")
      alert("Copy function not available in your browser")
      return
    }

    if (typeof window === "undefined") {
      console.error("[v0] Window object not available")
      alert("Copy function not available")
      return
    }
    
    const origin = window.location.origin
    const link = `${origin}/join/${batchId}`
    console.log("[v0] Full link to copy:", link)
    
    navigator.clipboard.writeText(link)
      .then(() => {
        console.log("[v0] ✓ Link copied successfully:", link)
        setCopiedBatch(batchId)
        setTimeout(() => {
          setCopiedBatch(false)
          console.log("[v0] Copied state reset")
        }, 2000)
      })
      .catch((err) => {
        console.error("[v0] ✗ Clipboard write failed:", err)
        alert("Failed to copy link. Error: " + err.message)
      })
  }

  const viewBatchDetails = (batchId) => {
    router.push(`/doctor/batch/${batchId}`)
  }

  const getRiskColor = (risk) => {
    switch (risk) {
      case "high":
        return "bg-rose-500"
      case "medium":
        return "bg-amber-500"
      default:
        return "bg-emerald-500"
    }
  }

  const getRiskBorderColor = (risk) => {
    switch (risk) {
      case "high":
        return "border-rose-200 bg-rose-50/30"
      case "medium":
        return "border-amber-200 bg-amber-50/30"
      default:
        return "border-emerald-200 bg-emerald-50/30"
    }
  }

  const filteredPatients = patients
    .filter((p) => {
      const matchesSearch =
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
        p.condition.toLowerCase().includes(searchTerm.toLowerCase())
      const matchesFilter = filterRisk === "all" || p.riskScore === filterRisk
      return matchesSearch && matchesFilter
    })
    .sort((a, b) => {
      const riskOrder = { high: 0, medium: 1, low: 2 }
      return riskOrder[a.riskScore] - riskOrder[b.riskScore]
    })

  const totalAlerts = patients.reduce((sum, p) => sum + p.alerts, 0)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-slate-100">
      <div className="bg-white/90 backdrop-blur-sm border-b border-slate-200 shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-blue-500 to-indigo-600 flex items-center justify-center shadow-md">
                <span className="text-white text-2xl">👨‍⚕️</span>
              </div>
              <div>
                <h1 className="text-2xl font-bold text-slate-800">Doctor Dashboard</h1>
                <p className="text-sm text-slate-600">Patient Monitoring & Care Management</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <Dialog open={showBatchDialog} onOpenChange={setShowBatchDialog}>
                <DialogTrigger asChild>
                  <Button className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 shadow-md">
                    <Plus className="h-4 w-4 mr-2" />
                    Create Patient Batch
                  </Button>
                </DialogTrigger>
                <DialogContent className="sm:max-w-md">
                  <DialogHeader>
                    <DialogTitle>Create New Patient Batch</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="batchName">Batch Name</Label>
                      <Input
                        id="batchName"
                        placeholder="e.g., Post-Surgery Group A"
                        value={batchName}
                        onChange={(e) => setBatchName(e.target.value)}
                        className="h-11"
                      />
                      <p className="text-xs text-slate-500">
                        Give your batch a descriptive name to identify the patient group
                      </p>
                    </div>
                    <Button onClick={createBatch} className="w-full bg-amber-600 hover:bg-amber-700 h-11">
                      Generate Join Link
                    </Button>
                    {createdBatch && (
                      <div className="mt-4 p-4 bg-emerald-50 border border-emerald-200 rounded-lg space-y-3">
                        <div className="flex items-center gap-2 text-emerald-700 font-medium">
                          <Check className="h-5 w-5" />
                          Batch Created Successfully
                        </div>
                        <div className="space-y-2">
                          <Label className="text-sm">Share this Link with Patients:</Label>
                          <div className="flex flex-col sm:flex-row gap-2">
                            <code className="flex-1 bg-white px-3 py-2 rounded border font-mono text-xs sm:text-sm break-all overflow-x-auto">
                              {origin ? `${origin}/join/${createdBatch.batchId}` : `/join/${createdBatch.batchId}`}
                            </code>
                            <Button
                              type="button"
                              size="default"
                              className="bg-emerald-600 hover:bg-emerald-700 self-end sm:self-auto"
                              onClick={() => copyBatchLink(createdBatch.batchId)}
                            >
                              {copiedBatch === createdBatch.batchId ? (
                                <>
                                  <Check className="h-4 w-4 mr-2 text-white" />
                                  Copied!
                                </>
                              ) : (
                                <>
                                  <Copy className="h-4 w-4 mr-2" />
                                  Copy Link
                                </>
                              )}
                            </Button>
                          </div>
                        </div>
                        <p className="text-xs text-slate-600">
                          Share this link with patients to join your care program
                        </p>
                      </div>
                    )}
                  </div>
                </DialogContent>
              </Dialog>

              <div className="relative">
                <Button variant="outline" size="icon" className="relative bg-white shadow-sm">
                  <Bell className="h-5 w-5 text-slate-700" />
                  {totalAlerts > 0 && (
                    <span className="absolute -top-1 -right-1 bg-rose-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center animate-pulse">
                      {totalAlerts}
                    </span>
                  )}
                </Button>
              </div>
              <Button
                variant="outline"
                className="shadow-sm bg-transparent"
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

      <div className="max-w-7xl mx-auto p-6 space-y-6">
        {notifications.length > 0 && (
          <Card className="p-4 bg-gradient-to-r from-rose-50 to-red-50 border-rose-300 shadow-sm">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-full bg-rose-100 flex items-center justify-center">
                <AlertCircle className="h-5 w-5 text-rose-600" />
              </div>
              <div className="flex-1">
                <p className="font-semibold text-rose-900">
                  {notifications.length} High Risk Alert{notifications.length > 1 ? "s" : ""}
                </p>
                <p className="text-sm text-rose-700">Patients requiring immediate attention</p>
              </div>
            </div>
          </Card>
        )}

        <Card className="p-6 shadow-md border border-slate-200 bg-white/80 backdrop-blur-sm">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-xl font-bold text-slate-800">Active Patient Batches</h2>
              <p className="text-sm text-slate-600 mt-1">Manage your patient groups and share join links</p>
            </div>
            <Badge variant="secondary" className="text-base px-3 py-1">
              {batches.length} {batches.length !== 1 ? "batches" : "batch"}
            </Badge>
          </div>

          {isLoadingBatches ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
              <p className="ml-3 text-slate-600">Loading batches...</p>
            </div>
          ) : batches.length === 0 ? (
            <div className="text-center py-12 text-slate-500 bg-slate-50 rounded-lg border-2 border-dashed border-slate-200">
              <div className="text-4xl mb-3">📋</div>
              <p className="font-medium mb-1">No batches created yet</p>
              <p className="text-sm">Create your first batch to start adding patients</p>
            </div>
          ) : (
            <div className="space-y-3">
              {batches.map((batch) => (
                <div
                  key={batch.batchId}
                  className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 p-5 bg-gradient-to-r from-blue-50 via-indigo-50 to-blue-50 border border-blue-200 rounded-xl hover:shadow-md transition-all"
                >
                  <div className="flex-1 w-full sm:w-auto">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="w-10 h-10 rounded-lg bg-blue-600 flex items-center justify-center text-white font-bold shadow-sm flex-shrink-0">
                        {batch.patientCount}
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-lg text-slate-800 truncate">{batch.batchName}</p>
                        <p className="text-sm text-slate-600">
                          Created{" "}
                          {new Date(batch.createdAt).toLocaleDateString("en-US", {
                            month: "short",
                            day: "numeric",
                            year: "numeric",
                          })}
                        </p>
                      </div>
                    </div>
                  </div>
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2 w-full sm:w-auto">
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => viewBatchDetails(batch.batchId)}
                      className="border-slate-300 hover:bg-slate-50 w-full sm:w-auto"
                    >
                      View Details
                    </Button>
                    <Button
                      size="sm"
                      className="bg-gradient-to-r from-emerald-500 to-green-600 hover:from-emerald-600 hover:to-green-700 shadow-sm w-full sm:w-auto"
                      onClick={() => copyBatchLink(batch.batchId)}
                    >
                      {copiedBatch === batch.batchId ? (
                        <>
                          <Check className="h-4 w-4 mr-2" />
                          Copied
                        </>
                      ) : (
                        <>
                          <Copy className="h-4 w-4 mr-2" />
                          Copy Link
                        </>
                      )}
                    </Button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </Card>

        {isLoadingPatients ? (
          <div className="flex items-center justify-center py-16">
            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600"></div>
            <p className="ml-3 text-lg text-slate-600">Loading patient data...</p>
          </div>
        ) : (
          <>
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
              <Card className="p-5 shadow-md bg-white/90 backdrop-blur-sm border border-slate-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-slate-600 mb-1">Total Patients</p>
                    <p className="text-3xl font-bold text-slate-800">{patients.length}</p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-blue-100 flex items-center justify-center">
                    <User className="h-6 w-6 text-blue-700" />
                  </div>
                </div>
              </Card>
              <Card className="p-5 shadow-md bg-gradient-to-br from-rose-50 to-red-50 border border-rose-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-rose-700 mb-1">High Risk</p>
                    <p className="text-3xl font-bold text-rose-700">
                      {patients.filter((p) => p.riskScore === "high").length}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-rose-100 flex items-center justify-center text-2xl">🚨</div>
                </div>
              </Card>
              <Card className="p-5 shadow-md bg-gradient-to-br from-amber-50 to-yellow-50 border border-amber-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-amber-700 mb-1">Medium Risk</p>
                    <p className="text-3xl font-bold text-amber-700">
                      {patients.filter((p) => p.riskScore === "medium").length}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-amber-100 flex items-center justify-center text-2xl">⚠️</div>
                </div>
              </Card>
              <Card className="p-5 shadow-md bg-gradient-to-br from-emerald-50 to-green-50 border border-emerald-200">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-sm text-emerald-700 mb-1">Low Risk</p>
                    <p className="text-3xl font-bold text-emerald-700">
                      {patients.filter((p) => p.riskScore === "low").length}
                    </p>
                  </div>
                  <div className="w-12 h-12 rounded-xl bg-emerald-100 flex items-center justify-center text-2xl">
                    ✅
                  </div>
                </div>
              </Card>
            </div>

            <Card className="p-6 shadow-md border border-slate-200 bg-white/80 backdrop-blur-sm">
              <div className="flex flex-col md:flex-row gap-4 mb-6">
                <div className="flex-1 relative">
                  <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-5 w-5 text-slate-400" />
                  <Input
                    placeholder="Search by patient name or condition..."
                    value={searchTerm}
                    onChange={(e) => setSearchTerm(e.target.value)}
                    className="pl-10 h-11 bg-white border-slate-200"
                  />
                </div>
                <div className="flex gap-2">
                  <Button
                    variant={filterRisk === "all" ? "default" : "outline"}
                    onClick={() => setFilterRisk("all")}
                    className={filterRisk === "all" ? "bg-slate-700 hover:bg-slate-800" : "border-slate-300"}
                  >
                    All
                  </Button>
                  <Button
                    variant={filterRisk === "high" ? "default" : "outline"}
                    onClick={() => setFilterRisk("high")}
                    className={filterRisk === "high" ? "bg-rose-600 hover:bg-rose-700" : "border-slate-300"}
                  >
                    High
                  </Button>
                  <Button
                    variant={filterRisk === "medium" ? "default" : "outline"}
                    onClick={() => setFilterRisk("medium")}
                    className={filterRisk === "medium" ? "bg-amber-600 hover:bg-amber-700" : "border-slate-300"}
                  >
                    Medium
                  </Button>
                  <Button
                    variant={filterRisk === "low" ? "default" : "outline"}
                    onClick={() => setFilterRisk("low")}
                    className={filterRisk === "low" ? "bg-emerald-600 hover:bg-emerald-700" : "border-slate-300"}
                  >
                    Low
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                {filteredPatients.length === 0 ? (
                  <div className="text-center py-12 text-slate-500">
                    <div className="text-4xl mb-3">🔍</div>
                    <p>No patients found matching your criteria</p>
                  </div>
                ) : (
                  filteredPatients.map((patient) => (
                    <Card
                      key={patient.id}
                      className={`p-5 border-2 cursor-pointer hover:shadow-lg transition-all ${getRiskBorderColor(patient.riskScore)}`}
                      onClick={() => router.push(`/doctor/patient/${patient.id}`)}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow">
                            {patient.name.charAt(0)}
                          </div>
                          <div>
                            <h3 className="font-semibold text-lg">{patient.name}</h3>
                            <p className="text-sm text-slate-600">Age: {patient.age}</p>
                          </div>
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <Badge className={`${getRiskColor(patient.riskScore)} text-white`}>
                            {patient.riskScore.toUpperCase()}
                          </Badge>
                          {patient.alerts > 0 && (
                            <Badge variant="destructive" className="text-xs">
                              {patient.alerts} {patient.alerts === 1 ? "Alert" : "Alerts"}
                            </Badge>
                          )}
                        </div>
                      </div>

                      <div className="space-y-2 mb-3">
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-medium">Condition:</span>
                          <span className="text-slate-600">{patient.condition}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <span className="font-medium">Last Check-in:</span>
                          <span className="text-slate-600">
                            {new Date(patient.lastCheckin).toLocaleString("en-US", {
                              month: "short",
                              day: "numeric",
                              hour: "2-digit",
                              minute: "2-digit",
                            })}
                          </span>
                        </div>
                      </div>

                      <div className="bg-muted/50 rounded-lg p-3">
                        <p className="text-xs font-medium mb-1">Recent Symptoms:</p>
                        <div className="flex flex-wrap gap-1">
                          {patient.symptoms.map((symptom, idx) => (
                            <span key={idx} className="text-xs bg-white px-2 py-1 rounded-full border">
                              {symptom}
                            </span>
                          ))}
                        </div>
                      </div>
                    </Card>
                  ))
                )}
              </div>
            </Card>
          </>
        )}
      </div>
    </div>
  )
}
