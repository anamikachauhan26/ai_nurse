import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function POST(request) {
  try {
    const appointment = await request.json()

    const newAppointment = {
      id: `appointment-${Date.now()}`,
      ...appointment,
      createdAt: new Date().toISOString(),
      status: "scheduled",
    }

    storage.appointments.push(newAppointment)

    const message = {
      id: `message-${Date.now()}`,
      patientId: appointment.patientId,
      doctorId: appointment.doctorId,
      type: "appointment",
      title: "Appointment Scheduled",
      content: `Your doctor has scheduled an appointment on ${new Date(appointment.date).toLocaleDateString()} at ${appointment.time}. Reason: ${appointment.reason}`,
      timestamp: new Date().toISOString(),
      read: false,
    }

    storage.messages.push(message)

    console.log("[v0] Appointment created:", newAppointment.id)
    console.log("[v0] Notification sent to patient:", appointment.patientId)

    return NextResponse.json({ success: true, appointment: newAppointment })
  } catch (error) {
    console.error("[v0] Error creating appointment:", error)
    return NextResponse.json({ error: "Failed to create appointment" }, { status: 500 })
  }
}
