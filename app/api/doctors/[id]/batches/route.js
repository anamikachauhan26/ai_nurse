import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function GET(request, { params }) {
  const { id } = await params

  const allBatches = storage.batches
  const doctorBatches = allBatches.filter((b) => b.doctorId === id)

  return NextResponse.json(doctorBatches)
}
