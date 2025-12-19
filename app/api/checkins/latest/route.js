export async function GET(request) {
  const { searchParams } = new URL(request.url)
  const userId = searchParams.get("userId")

  // In a real app, fetch from database
  // For now, return null (no check-ins)
  return Response.json(null)
}
