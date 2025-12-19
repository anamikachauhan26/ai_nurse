import { NextResponse } from "next/server"
import { storage } from "@/lib/storage"

export async function GET(request, { params }) {
  const { batchId } = await params

  const allBatches = storage.batches
  const batch = allBatches.find((b) => b.batchId === batchId)

  if (!batch) {
    return NextResponse.json({ error: "Batch not found" }, { status: 404 })
  }

  return NextResponse.json(batch)
}
