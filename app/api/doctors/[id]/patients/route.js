import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

const FALLBACK_DEMO_PATIENTS = [
  {
    id: "patient-demo-1",
    name: "Rajesh Kumar",
    email: "rajesh.demo1@example.com",
    age: 45,
    batchId: "DEMO-CARDIAC-2024",
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    condition: "Cardiac Monitoring",
    riskScore: "medium",
    lastCheckin: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    symptoms: ["Chest tightness", "Mild breathlessness"],
    vitals: { spo2: 94, heartRate: 88, painLevel: 3 },
    aiSummary: "Patient reporting chest tightness. SPO2 at 94%. Requires consultation within 12 hours.",
    alerts: 1,
    totalCheckins: 2,
  },
  {
    id: "patient-demo-2",
    name: "Priya Sharma",
    email: "priya.demo2@example.com",
    age: 38,
    batchId: "DEMO-DIABETES-2024",
    createdAt: new Date(Date.now() - 48 * 60 * 60 * 1000).toISOString(),
    condition: "Diabetes Type 2",
    riskScore: "high",
    lastCheckin: new Date(Date.now() - 24 * 60 * 60 * 1000).toISOString(),
    symptoms: ["Excessive thirst", "Dizziness", "Frequent urination"],
    vitals: { spo2: 92, heartRate: 102, painLevel: 2 },
    aiSummary: "URGENT: Signs of hyperglycemia. Low SPO2 (92%), elevated heart rate. Immediate consultation required.",
    alerts: 1,
    totalCheckins: 2,
  },
]

export async function GET(request, { params }) {
  const { id: doctorId } = await params

  console.log("[v0] ===== PATIENTS API CALLED =====")
  console.log("[v0] Fetching patients for doctor:", doctorId)

  try {
    const allUsers = storage.users
    const allCheckins = storage.checkins

    console.log("[v0] Total users in storage:", allUsers.length)
    console.log("[v0] Total checkins in storage:", allCheckins.length)

    const doctorPatients = allUsers.filter((u) => u.role === "patient" && u.doctorId === doctorId)

    console.log("[v0] Patients for this doctor:", doctorPatients.length)

    let patients = doctorPatients.map((patient) => {
      const patientCheckins = allCheckins.filter((c) => c.patientId === patient.id)
      const latestCheckin = patientCheckins[patientCheckins.length - 1]

      return {
        id: patient.id,
        name: patient.name,
        email: patient.email,
        age: patient.age,
        batchId: patient.batchId,
        createdAt: patient.createdAt,
        condition: patient.condition || latestCheckin?.condition || "General Monitoring",
        riskScore: latestCheckin?.riskScore || "low",
        lastCheckin: latestCheckin?.timestamp || patient.createdAt,
        symptoms: latestCheckin?.symptoms || ["No check-in yet"],
        vitals: latestCheckin?.vitals || {},
        aiSummary: latestCheckin?.aiSummary || "No recent check-in",
        alerts: latestCheckin?.riskScore === "high" ? 1 : 0,
        totalCheckins: patientCheckins.length,
      }
    })

    if (patients.length === 0) {
      console.log("[v0] ⚠️ No patients found, returning hardcoded demo patients")
      patients = FALLBACK_DEMO_PATIENTS
    }

    patients.sort((a, b) => {
      const riskOrder = { high: 0, medium: 1, low: 2 }
      const riskDiff = riskOrder[a.riskScore] - riskOrder[b.riskScore]
      if (riskDiff !== 0) return riskDiff
      return new Date(b.lastCheckin) - new Date(a.lastCheckin)
    })

    console.log("[v0] Returning patients:", patients.length)

    return NextResponse.json(patients)
  } catch (error) {
    console.error("[v0] Error fetching patients:", error)
    return NextResponse.json([])
  }
}
