import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function POST(request) {
  try {
    console.log("[v0] ===== REGISTRATION STARTED =====")
    console.log(
      "[v0] Current storage state - Users:",
      storage.users.length,
      "Batches:",
      storage.batches.length,
      "Patients:",
      storage.patients.length,
    )

    const body = await request.json()
    console.log("[v0] Parsed body:", { name: body.name, email: body.email, role: body.role })

    const { name, email, password, role, specialization } = body

    if (!name || !email || !password || !role) {
      console.log("[v0] Missing fields")
      return NextResponse.json({ error: "All fields are required" }, { status: 400 })
    }

    const existingUser = storage.users.find((u) => u.email === email)
    if (existingUser) {
      console.log("[v0] User exists")
      return NextResponse.json({ error: "Email already registered" }, { status: 400 })
    }

    const userId = `${role}-${Date.now()}`
    const user = {
      id: userId,
      name,
      email,
      password,
      role,
      ...(role === "doctor" && specialization && { specialization }),
      createdAt: new Date().toISOString(),
    }

    storage.users.push(user)
    console.log("[v0] ✅ User created:", userId)
    console.log("[v0] Storage after user creation - Users:", storage.users.length)

    if (role === "doctor") {
      const timestamp = Date.now()
      const batchId = `DEMO-BATCH-${timestamp}`

      console.log("[v0] 🏥 Creating demo batch for doctor:", userId)

      const batch = {
        batchId,
        batchName: "Demo Patients Batch",
        doctorId: userId,
        createdAt: new Date().toISOString(),
        patientCount: 2,
      }

      storage.batches.push(batch)
      console.log("[v0] ✅ Batch created and stored:", batchId)
      console.log("[v0] 📊 Storage after batch creation - Batches:", storage.batches.length)
      console.log(
        "[v0] 📋 All batches:",
        storage.batches.map((b) => ({ id: b.batchId, doctor: b.doctorId })),
      )

      const patient1Id = `patient-${timestamp}-1`
      const patient2Id = `patient-${timestamp}-2`

      const demoPatient1 = {
        id: patient1Id,
        name: "Rajesh Kumar (Demo)",
        email: `rajesh.demo.${timestamp}@example.com`,
        phone: "+91-9876543210",
        password: "demo123",
        age: 45,
        gender: "Male",
        role: "patient",
        doctorId: userId,
        batchId,
        condition: "Cardiac Monitoring",
        patientCode: `PC-${timestamp}-1`,
        language: "english",
        address: "123 Demo Street, Mumbai",
        emergencyContact: "+91-9876543211",
        createdAt: new Date().toISOString(),
      }

      const demoPatient2 = {
        id: patient2Id,
        name: "Priya Sharma (Demo)",
        email: `priya.demo.${timestamp}@example.com`,
        phone: "+91-9876543220",
        password: "demo123",
        age: 38,
        gender: "Female",
        role: "patient",
        doctorId: userId,
        batchId,
        condition: "Diabetes Type 2",
        patientCode: `PC-${timestamp}-2`,
        language: "hindi",
        address: "456 Demo Avenue, Delhi",
        emergencyContact: "+91-9876543221",
        createdAt: new Date().toISOString(),
      }

      storage.users.push(demoPatient1, demoPatient2)
      storage.patients.push(demoPatient1, demoPatient2)

      console.log("[v0] ✅ Created 2 demo patients")
      console.log("[v0] 📊 Storage after patients - Users:", storage.users.length, "Patients:", storage.patients.length)

      const now = new Date()
      const yesterday = new Date(now.getTime() - 24 * 60 * 60 * 1000)

      storage.checkins.push(
        {
          id: `checkin-${patient1Id}-1`,
          patientId: patient1Id,
          batchId,
          timestamp: yesterday.toISOString(),
          riskScore: "low",
          vitals: { spo2: 98, heartRate: 72, painLevel: 1, sleepHours: 7 },
          symptoms: ["Mild fatigue"],
          responses: { fever: false, breathlessness: false, chestPain: false, dizziness: false },
          aiSummary: "Patient shows stable cardiac indicators. Continue regular monitoring.",
          aiRecommendations: ["Continue medication", "Light physical activity", "Next check-in in 24 hours"],
        },
        {
          id: `checkin-${patient2Id}-1`,
          patientId: patient2Id,
          batchId,
          timestamp: yesterday.toISOString(),
          riskScore: "low",
          vitals: { spo2: 97, heartRate: 76, painLevel: 0, sleepHours: 8 },
          symptoms: [],
          responses: { fever: false, breathlessness: false, chestPain: false, dizziness: false },
          aiSummary: "Excellent diabetes management. All vitals stable.",
          aiRecommendations: ["Continue medication", "Maintain diet plan", "Next check-in in 24 hours"],
        },
      )

      console.log("[v0] ✅ Created 2 demo patients with check-in history")
      console.log(`[v0] 📧 Demo Patient 1: ${demoPatient1.email} / demo123`)
      console.log(`[v0] 📧 Demo Patient 2: ${demoPatient2.email} / demo123`)
      console.log(`[v0] 🏥 Batch ID: ${batchId}`)
      console.log(
        "[v0] 📊 Final storage state - Users:",
        storage.users.length,
        "Batches:",
        storage.batches.length,
        "Patients:",
        storage.patients.length,
        "Check-ins:",
        storage.checkins.length,
      )
    }

    console.log("[v0] ===== REGISTRATION COMPLETED =====")

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
    })
  } catch (error) {
    console.error("[v0] Register error:", error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
