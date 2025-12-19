export async function GET(request, { params }) {
  const { id: doctorId } = await params

  const notifications = globalThis.notificationsStore?.[doctorId] || []

  // Sort by timestamp, newest first
  notifications.sort((a, b) => new Date(b.timestamp) - new Date(a.timestamp))

  return Response.json(notifications)
}

export async function POST(request, { params }) {
  const { id: doctorId } = await params
  const { notificationId } = await request.json()

  if (globalThis.notificationsStore?.[doctorId]) {
    const notification = globalThis.notificationsStore[doctorId].find((n) => n.id === notificationId)
    if (notification) {
      notification.read = true
    }
  }

  return Response.json({ success: true })
}
