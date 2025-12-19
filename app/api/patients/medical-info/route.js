import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function POST(request) {
  console.log("[v0] Saving medical info")

  const data = await request.json()
  const userId = data.userId

  const userIndex = storage.users.findIndex((u) => u.id === userId)

  if (userIndex !== -1) {
    storage.users[userIndex] = {
      ...storage.users[userIndex],
      age: data.age,
      conditions: data.conditions,
      medicines: data.medicines,
      baselinePain: data.baselinePain,
      medicalInfoCompleted: true,
    }
    console.log("[v0] Medical info saved for user:", userId)
  } else {
    console.log("[v0] User not found:", userId)
    return NextResponse.json({ error: "User not found" }, { status: 404 })
  }

  return NextResponse.json({ success: true })
}
