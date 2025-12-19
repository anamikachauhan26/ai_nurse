// Centralized storage for demo purposes
// Uses globalThis to persist across API routes in the same execution context

const DEMO_DATA = {
  users: [
    {
      id: "demo-doctor-1",
      name: "Dr. Sarah Williams",
      email: "demo.doctor@hospital.com",
      password: "doctor123",
      role: "doctor",
      specialization: "Cardiology & Internal Medicine",
      createdAt: "2024-01-15T10:00:00.000Z",
    },
    {
      id: "patient-demo-1",
      name: "Rajesh Kumar",
      email: "rajesh.demo1@example.com",
      password: "demo123",
      phone: "+91-9876543210",
      age: 45,
      gender: "Male",
      role: "patient",
      doctorId: "demo-doctor-1",
      batchId: "DEMO-CARDIAC-2024",
      condition: "Cardiac Monitoring",
      patientCode: "PC-RAJ-001",
      language: "english",
      address: "123 Demo Street, Mumbai",
      emergencyContact: "+91-9876543211",
      createdAt: "2024-01-15T10:00:00.000Z",
    },
    {
      id: "patient-demo-2",
      name: "Priya Sharma",
      email: "priya.demo2@example.com",
      password: "demo123",
      phone: "+91-9876543220",
      age: 38,
      gender: "Female",
      role: "patient",
      doctorId: "demo-doctor-1",
      batchId: "DEMO-DIABETES-2024",
      condition: "Diabetes Type 2",
      patientCode: "PC-PRI-002",
      language: "hindi",
      address: "456 Demo Avenue, Delhi",
      emergencyContact: "+91-9876543221",
      createdAt: "2024-01-15T10:00:00.000Z",
    },
  ],
  batches: [
    {
      batchId: "DEMO-CARDIAC-2024",
      batchName: "Cardiac Care Demo",
      doctorId: "demo-doctor-1",
      createdAt: "2024-01-15T10:00:00.000Z",
      patientCount: 1,
    },
    {
      batchId: "DEMO-DIABETES-2024",
      batchName: "Diabetes Management Demo",
      doctorId: "demo-doctor-1",
      createdAt: "2024-01-15T10:00:00.000Z",
      patientCount: 1,
    },
  ],
  checkins: [
    {
      id: "checkin-demo-1-1",
      patientId: "patient-demo-1",
      batchId: "DEMO-CARDIAC-2024",
      timestamp: "2024-01-16T08:30:00.000Z",
      riskScore: "low",
      vitals: { spo2: 98, heartRate: 72, painLevel: 1, sleepHours: 7 },
      symptoms: ["Mild fatigue"],
      responses: { fever: false, breathlessness: false, chestPain: false, dizziness: false },
      aiSummary:
        "Patient shows stable cardiac indicators with normal vitals. SPO2 at 98% and heart rate at 72 bpm are within healthy ranges. Mild fatigue reported but no concerning symptoms. Continue regular monitoring.",
      aiRecommendations: [
        "Continue current medication schedule",
        "Maintain light physical activity - 20 min walks",
        "Monitor for any chest discomfort",
        "Next check-in recommended in 24 hours",
      ],
    },
    {
      id: "checkin-demo-1-2",
      patientId: "patient-demo-1",
      batchId: "DEMO-CARDIAC-2024",
      timestamp: "2024-01-17T09:15:00.000Z",
      riskScore: "medium",
      vitals: { spo2: 94, heartRate: 88, painLevel: 3, sleepHours: 5 },
      symptoms: ["Chest tightness", "Mild breathlessness", "Fatigue"],
      responses: { fever: false, breathlessness: true, chestPain: true, dizziness: false },
      aiSummary:
        "ATTENTION: Patient reporting chest tightness and breathlessness. SPO2 dropped to 94% and heart rate elevated to 88 bpm. Pain level increased to 3/10. These symptoms require medical evaluation within 12 hours.",
      aiRecommendations: [
        "⚠️ Schedule consultation within 12 hours",
        "Monitor vital signs every 4 hours",
        "Avoid strenuous activities",
        "Keep nitroglycerin accessible if prescribed",
        "Call emergency if symptoms worsen",
      ],
    },
    {
      id: "checkin-demo-2-1",
      patientId: "patient-demo-2",
      batchId: "DEMO-DIABETES-2024",
      timestamp: "2024-01-16T07:45:00.000Z",
      riskScore: "low",
      vitals: { spo2: 97, heartRate: 76, painLevel: 0, sleepHours: 8 },
      symptoms: [],
      responses: { fever: false, breathlessness: false, chestPain: false, dizziness: false },
      aiSummary:
        "Excellent diabetes management. All vitals stable, no symptoms reported. Patient appears to be maintaining good blood sugar control with adequate rest. Continue current treatment plan.",
      aiRecommendations: [
        "Continue current diabetes medication",
        "Maintain balanced diet plan",
        "Keep up with daily glucose monitoring",
        "Next routine check-in in 24 hours",
      ],
    },
    {
      id: "checkin-demo-2-2",
      patientId: "patient-demo-2",
      batchId: "DEMO-DIABETES-2024",
      timestamp: "2024-01-17T08:20:00.000Z",
      riskScore: "high",
      vitals: { spo2: 92, heartRate: 102, painLevel: 2, sleepHours: 4 },
      symptoms: ["Excessive thirst", "Dizziness", "Frequent urination", "Fatigue"],
      responses: { fever: true, breathlessness: false, chestPain: false, dizziness: true },
      aiSummary:
        "URGENT: Patient showing signs of hyperglycemia. Low SPO2 (92%), elevated heart rate (102 bpm), fever, dizziness, and classic diabetes symptoms. Requires immediate medical attention. Blood sugar levels likely elevated significantly.",
      aiRecommendations: [
        "🚨 IMMEDIATE consultation required - within 4 hours",
        "Check blood glucose levels immediately",
        "Increase fluid intake (water only)",
        "Do NOT skip insulin doses",
        "Monitor for diabetic ketoacidosis symptoms",
        "Emergency room if confusion or severe symptoms develop",
      ],
    },
  ],
  patients: [
    {
      id: "patient-demo-1",
      name: "Rajesh Kumar",
      email: "rajesh.demo1@example.com",
      phone: "+91-9876543210",
      age: 45,
      gender: "Male",
      role: "patient",
      doctorId: "demo-doctor-1",
      batchId: "DEMO-CARDIAC-2024",
      condition: "Cardiac Monitoring",
      patientCode: "PC-RAJ-001",
      language: "english",
      address: "123 Demo Street, Mumbai",
      emergencyContact: "+91-9876543211",
      createdAt: "2024-01-15T10:00:00.000Z",
    },
    {
      id: "patient-demo-2",
      name: "Priya Sharma",
      email: "priya.demo2@example.com",
      phone: "+91-9876543220",
      age: 38,
      gender: "Female",
      role: "patient",
      doctorId: "demo-doctor-1",
      batchId: "DEMO-DIABETES-2024",
      condition: "Diabetes Type 2",
      patientCode: "PC-PRI-002",
      language: "hindi",
      address: "456 Demo Avenue, Delhi",
      emergencyContact: "+91-9876543221",
      createdAt: "2024-01-15T10:00:00.000Z",
    },
  ],
  appointments: [],
  messages: [],
}

if (typeof globalThis !== "undefined") {
  if (!globalThis.appStorage || !globalThis.appStorage.users || globalThis.appStorage.users.length === 0) {
    globalThis.appStorage = JSON.parse(JSON.stringify(DEMO_DATA))
  }
}

export const storage = {
  get users() {
    if (!globalThis.appStorage || !globalThis.appStorage.users || globalThis.appStorage.users.length === 0) {
      globalThis.appStorage = JSON.parse(JSON.stringify(DEMO_DATA))
    }
    return globalThis.appStorage.users
  },
  get batches() {
    if (!globalThis.appStorage || !globalThis.appStorage.batches || globalThis.appStorage.batches.length === 0) {
      globalThis.appStorage = JSON.parse(JSON.stringify(DEMO_DATA))
    }
    return globalThis.appStorage.batches
  },
  get checkins() {
    if (!globalThis.appStorage || !globalThis.appStorage.checkins) {
      globalThis.appStorage = JSON.parse(JSON.stringify(DEMO_DATA))
    }
    return globalThis.appStorage.checkins
  },
  get patients() {
    if (!globalThis.appStorage || !globalThis.appStorage.patients) {
      globalThis.appStorage = JSON.parse(JSON.stringify(DEMO_DATA))
    }
    return globalThis.appStorage.patients
  },
  get appointments() {
    if (!globalThis.appStorage || !globalThis.appStorage.appointments) {
      globalThis.appStorage = JSON.parse(JSON.stringify(DEMO_DATA))
    }
    return globalThis.appStorage.appointments
  },
  get messages() {
    if (!globalThis.appStorage || !globalThis.appStorage.messages) {
      globalThis.appStorage = JSON.parse(JSON.stringify(DEMO_DATA))
    }
    return globalThis.appStorage.messages
  },
}
