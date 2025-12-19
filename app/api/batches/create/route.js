import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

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
  console.log("[v0] Batch creation request received")

  const { doctorId, batchName } = await request.json()

  console.log("[v0] Creating batch:", { doctorId, batchName })

  const batchId = `${batchName.toUpperCase().replace(/\s+/g, "-")}-${Math.random().toString(36).substring(2, 6).toUpperCase()}-${Date.now().toString(36).substring(2, 6).toUpperCase()}`

  const batch = {
    batchId,
    batchName,
    doctorId,
    createdAt: new Date().toISOString(),
    patientCount: 0,
  }

  storage.batches.push(batch)

  console.log("[v0] Batch created successfully:", batch)
  console.log("[v0] Total batches:", storage.batches.length)
  console.log(
    "[v0] All batch IDs:",
    storage.batches.map((b) => b.batchId),
  )

  return NextResponse.json(batch)
}
