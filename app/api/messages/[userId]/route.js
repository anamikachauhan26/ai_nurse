import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function GET(request, { params }) {
  try {
    const { userId } = await params

    const userMessages = storage.messages.filter((msg) => msg.patientId === userId)

    return NextResponse.json(userMessages.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)))
  } catch (error) {
    console.error("[v0] Error fetching messages:", error)
    return NextResponse.json({ error: "Failed to fetch messages" }, { status: 500 })
  }
}

export async function PATCH(request, { params }) {
  try {
    const { userId } = await params
    const { messageId } = await request.json()

    const message = storage.messages.find((msg) => msg.id === messageId && msg.patientId === userId)

    if (message) {
      message.read = true
    }

    return NextResponse.json({ success: true })
  } catch (error) {
    console.error("[v0] Error marking message as read:", error)
    return NextResponse.json({ error: "Failed to update message" }, { status: 500 })
  }
}
