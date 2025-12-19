import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  console.log("[v0] Fetching check-in history for user:", userId)

  const userCheckins = storage.checkins.filter((c) => c.patientId === userId || c.userId === userId)

  console.log("[v0] Found check-ins:", userCheckins.length)
  console.log("[v0] Total checkins in storage:", storage.checkins.length)

  return NextResponse.json(userCheckins.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp)))
}
