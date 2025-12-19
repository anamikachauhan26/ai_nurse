import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function POST(request) {
  try {
    const body = await request.json()
    const { email, password } = body

    if (!email || !password) {
      return NextResponse.json({ error: "Email and password required" }, { status: 400 })
    }

    const user = storage.users.find((u) => u.email === email)

    if (!user) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    if (user.password !== password) {
      return NextResponse.json({ error: "Invalid credentials" }, { status: 401 })
    }

    return NextResponse.json({
      id: user.id,
      name: user.name,
      email: user.email,
      role: user.role,
      doctorId: user.doctorId || null,
      batchId: user.batchId || null,
    })
  } catch (error) {
    console.error("[v0] Login error:", error.message)
    return NextResponse.json({ error: error.message }, { status: 500 })
  }
}
