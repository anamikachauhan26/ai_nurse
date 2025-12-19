import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function GET(request, { params }) {
  try {
    const { doctorId } = await params

    console.log("[v0] Fetching doctor info for:", doctorId)

    const doctor = storage.users.find((u) => u.id === doctorId && u.role === "doctor")

    if (!doctor) {
      return NextResponse.json({ error: "Doctor not found" }, { status: 404 })
    }

    // Return doctor info without sensitive data
    return NextResponse.json({
      id: doctor.id,
      name: doctor.name,
      specialization: doctor.specialization || "General Physician",
      email: doctor.email,
    })
  } catch (error) {
    console.error("[v0] Error fetching doctor info:", error)
    return NextResponse.json({ error: "Failed to fetch doctor info" }, { status: 500 })
  }
}
