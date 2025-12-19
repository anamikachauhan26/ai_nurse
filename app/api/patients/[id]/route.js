import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function GET(request, { params }) {
  const { id: patientId } = await params

  console.log("[v0] Fetching patient details:", patientId)

  const userCheckins = storage.checkins.filter((c) => c.patientId === patientId)
  const userData = storage.users.find((u) => u.id === patientId)

  if (userCheckins.length === 0 && !userData) {
    console.log("[v0] Patient not found")
    return NextResponse.json(null, { status: 404 })
  }

  const latestCheckin = userCheckins[userCheckins.length - 1]

  const patient = {
    id: patientId,
    name: userData?.name || latestCheckin?.userName || "Patient",
    age: userData?.age || "N/A",
    email: userData?.email || "",
    phone: userData?.phone || "",
    gender: userData?.gender || "",
    address: userData?.address || "",
    emergencyContact: userData?.emergencyContact || "",
    batchId: userData?.batchId || "",
    condition: userData?.condition || "General Monitoring",
    riskScore: latestCheckin?.riskScore || "low",
    lastCheckin: latestCheckin?.timestamp || userData?.createdAt,
    symptoms: latestCheckin?.symptoms || ["No symptoms"],
    vitals: latestCheckin?.vitals || {},
    aiSummary: latestCheckin?.aiSummary || "No recent check-in",
    alerts: latestCheckin?.riskScore === "high" ? 1 : 0,
    checkinHistory: userCheckins.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)),
  }

  console.log("[v0] Returning patient data with", patient.checkinHistory.length, "check-ins")

  return NextResponse.json(patient)
}

export async function PUT(request, { params }) {
  try {
    const { id: patientId } = await params
    const updates = await request.json()

    console.log("[v0] Updating patient profile:", patientId, updates)

    // Update in users array
    const userIndex = storage.users.findIndex((u) => u.id === patientId)
    if (userIndex !== -1) {
      storage.users[userIndex] = {
        ...storage.users[userIndex],
        ...updates,
      }
    }

    // Update in patients array
    const patientIndex = storage.patients.findIndex((p) => p.id === patientId)
    if (patientIndex !== -1) {
      storage.patients[patientIndex] = {
        ...storage.patients[patientIndex],
        ...updates,
      }
    }

    console.log("[v0] Patient profile updated successfully")

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Update error:", error)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
