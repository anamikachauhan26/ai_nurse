import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function GET(request, { params }) {
  try {
    const { userId } = await params

    const userAppointments = storage.appointments.filter((apt) => apt.patientId === userId || apt.doctorId === userId)

    console.log("[v0] Fetched appointments for user:", userId, "Count:", userAppointments.length)

    return NextResponse.json(userAppointments.sort((a, b) => new Date(b.date) - new Date(a.date)))
  } catch (error) {
    console.error("[v0] Error fetching appointments:", error)
    return NextResponse.json({ error: "Failed to fetch appointments" }, { status: 500 })
  }
}
