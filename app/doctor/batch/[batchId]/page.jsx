"use client"

import { useState, useEffect } from "react"
import { useRouter, useParams } from "next/navigation"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"
import { ArrowLeft, User, Mail, Calendar } from "lucide-react"

export default function BatchDetails() {
  const router = useRouter()
  const params = useParams()
  const batchId = params.batchId

  const [batch, setBatch] = useState(null)
  const [patients, setPatients] = useState([])
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const doctorId = localStorage.getItem("userId")

    const fetchBatchDetails = async () => {
      try {
        // Fetch batch info
        const batchRes = await fetch(`/api/batches/${batchId}`)
        if (batchRes.ok) {
          const batchData = await batchRes.json()
          setBatch(batchData)
        }

        // Fetch patients in this batch
        const patientsRes = await fetch(`/api/doctors/${doctorId}/patients`)
        if (patientsRes.ok) {
          const allPatients = await patientsRes.json()
          const batchPatients = allPatients.filter((p) => p.batchId === batchId)
          setPatients(batchPatients)
        }
      } catch (error) {
        console.error("[v0] Error fetching batch details:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchBatchDetails()
  }, [batchId])

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50">
        <Card className="p-12 text-center">
          <div className="text-5xl mb-4">⏳</div>
          <p className="text-muted-foreground">Loading batch details...</p>
        </Card>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="bg-white border-b shadow-sm">
        <div className="max-w-7xl mx-auto px-4 py-4">
          <div className="flex items-center gap-4">
            <Button variant="outline" size="icon" onClick={() => router.push("/doctor/dashboard")}>
              <ArrowLeft className="h-4 w-4" />
            </Button>
            <div>
              <h1 className="text-2xl font-bold">{batch?.batchName}</h1>
              <p className="text-sm text-muted-foreground">Batch ID: {batchId}</p>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 space-y-6">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-semibold">Enrolled Patients</h2>
            <Badge className="bg-blue-600 text-lg px-4 py-2">
              {patients.length} Patient{patients.length !== 1 ? "s" : ""}
            </Badge>
          </div>

          {patients.length === 0 ? (
            <div className="text-center py-12">
              <div className="text-5xl mb-4">👥</div>
              <h3 className="text-xl font-semibold mb-2">No patients yet</h3>
              <p className="text-muted-foreground mb-4">Share the batch link with patients to get them enrolled</p>
              <code className="inline-block bg-blue-50 px-4 py-2 rounded border font-mono text-sm">
                {typeof window !== "undefined" && `${window.location.origin}/join/${batchId}`}
              </code>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {patients.map((patient) => (
                <Card
                  key={patient.id}
                  className="p-5 shadow-sm border-2 hover:shadow-md transition-shadow cursor-pointer"
                  onClick={() => router.push(`/doctor/patient/${patient.id}`)}
                >
                  <div className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-blue-400 to-cyan-400 flex items-center justify-center text-white font-bold text-lg shadow flex-shrink-0">
                      {patient.name.charAt(0)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-semibold text-lg mb-1">{patient.name}</h3>
                      <div className="space-y-1">
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <User className="h-3 w-3" />
                          <span>Age: {patient.age}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Mail className="h-3 w-3" />
                          <span className="truncate">{patient.email}</span>
                        </div>
                        <div className="flex items-center gap-2 text-sm text-muted-foreground">
                          <Calendar className="h-3 w-3" />
                          <span>Joined: {new Date(patient.createdAt).toLocaleDateString()}</span>
                        </div>
                      </div>
                      {patient.condition && (
                        <Badge className="mt-2 bg-blue-100 text-blue-800">{patient.condition}</Badge>
                      )}
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          )}
        </Card>
      </div>
    </div>
  )
}
