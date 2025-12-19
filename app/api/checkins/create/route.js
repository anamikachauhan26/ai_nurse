import { storage } from "@/lib/storage"

export async function POST(request) {
  const checkin = await request.json()

  const userId = checkin.userId

  const checkinData = {
    ...checkin,
    patientId: userId, // Add patientId to match history API filter
    id: `checkin-${Date.now()}`,
  }

  storage.checkins.push(checkinData)

  if (checkin.doctorId) {
    const existingPatientIndex = storage.patients.findIndex((p) => p.id === userId)
    const patientCheckins = storage.checkins.filter((c) => c.patientId === userId || c.userId === userId)

    const patientData = {
      id: userId,
      name: checkin.userName || "Patient",
      patientCode: checkin.patientCode || "N/A",
      batchId: checkin.batchId || "N/A",
      condition: checkin.condition || "Not specified",
      medications: checkin.medications || "Not specified",
      age: checkin.age || "N/A",
      email: checkin.email || "N/A",
      doctorId: checkin.doctorId,
      riskScore: checkin.riskScore,
      lastCheckin: checkin.timestamp,
      symptoms: checkin.symptoms || [],
      vitals: checkin.vitals || {},
      aiSummary: checkin.aiSummary || "",
      totalCheckins: patientCheckins.length,
      alerts: checkin.riskScore === "high" ? 1 : 0,
    }

    if (existingPatientIndex !== -1) {
      storage.patients[existingPatientIndex] = patientData
    } else {
      storage.patients.push(patientData)
    }

    const batch = storage.batches.find((b) => b.batchId === checkin.batchId)
    if (batch) {
      const uniquePatients = new Set(storage.patients.filter((p) => p.batchId === checkin.batchId).map((p) => p.id))
      batch.patientCount = uniquePatients.size
    }

    console.log("[v0] Updated patient data in centralized storage")
  }

  console.log("[v0] Checkin created and stored:", {
    userId,
    patientId: userId,
    patientCode: checkin.patientCode,
    isInitial: checkin.isInitialCheckup,
    risk: checkin.riskScore,
    totalCheckinsInStorage: storage.checkins.length,
  })

  return Response.json({ success: true, id: checkinData.id, checkin: checkinData })
}
