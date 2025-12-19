import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

if (!storage.users) {
  storage.users = []
}
if (!storage.batches) {
  storage.batches = [
    {
      batchId: "DEMO-CARDIAC-2024",
      batchName: "Cardiac Care Demo",
      doctorId: "demo-doctor-1",
      createdAt: "2024-01-15T10:00:00.000Z",
      patientCount: 3,
    },
    {
      batchId: "DEMO-DIABETES-2024",
      batchName: "Diabetes Management Demo",
      doctorId: "demo-doctor-1",
      createdAt: "2024-02-20T14:30:00.000Z",
      patientCount: 2,
    },
  ]
  console.log("[v0] Initialized batches storage with demo data")
}

export async function POST(request) {
  console.log("[v0] Join batch request received")

  const { batchId, name, age, email, password, doctorId } = await request.json()

  console.log("[v0] Joining batch:", batchId)
  console.log("[v0] Available batches:", storage.batches.length)
  console.log(
    "[v0] All batch IDs:",
    storage.batches.map((b) => b.batchId),
  )

  // Check if email already exists
  const existingUser = storage.users.find((u) => u.email === email)
  if (existingUser) {
    console.log("[v0] Email already exists")
    return NextResponse.json({ error: "Email already registered" }, { status: 400 })
  }

  // Verify batch exists
  const batch = storage.batches.find((b) => b.batchId === batchId)
  if (!batch) {
    console.log("[v0] Batch not found:", batchId)
    console.log("[v0] Searched in batches:", storage.batches)
    return NextResponse.json({ error: "Invalid batch" }, { status: 404 })
  }

  // Create new patient user
  const user = {
    id: `patient-${Date.now()}-${Math.random().toString(36).substring(7)}`,
    name,
    email,
    password,
    role: "patient",
    age,
    doctorId,
    batchId,
    createdAt: new Date().toISOString(),
  }

  storage.users.push(user)

  // Update batch patient count
  batch.patientCount++

  console.log("[v0] Patient created:", user.id)
  console.log("[v0] Batch updated, patient count:", batch.patientCount)

  return NextResponse.json({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    doctorId: user.doctorId,
    batchId: user.batchId,
  })
}
