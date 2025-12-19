# AI Nurse System - Complete Documentation

## System Overview

The AI Nurse system is a healthcare monitoring platform that connects doctors with patients through batch-based enrollment. The system features voice-enabled AI interactions, real-time health monitoring, and automatic risk assessment.

## Key Features

### 1. Batch-Based Patient Enrollment
- Doctors create discharge batches with unique IDs
- Patients receive join links from their doctors
- Automatic linking between doctor and patient
- No manual ID entry required

### 2. Patient Registration Flow
1. Patient receives batch join link from doctor
2. Opens link and fills registration form (name, age, email, password)
3. System checks if email is already registered
4. If registered: Shows "already registered" message, redirects to login
5. If new: Creates account and links to doctor automatically
6. Patient proceeds to language selection → initial checkup → dashboard

### 3. Doctor Dashboard
- View all active discharge batches
- See patient count per batch
- Click batch to view enrolled patients
- Monitor patient health status with risk levels (High/Medium/Low)
- Real-time alerts for high-risk patients
- Search and filter patients

### 4. Patient Portal
- Daily health check-ins with AI nurse
- Voice mode support (English, Hindi, Marathi)
- Check-in history with dates
- View doctor ID and batch information
- Health vitals tracking (SPO2, heart rate, pain level, sleep hours)
- AI-generated health summaries

### 5. Authentication System
- Separate login for doctors and patients
- New patient → Must use batch join link
- Existing patient → Email/password login
- Automatic role-based redirects

## User Flows

### Doctor Flow
1. Register as doctor
2. Login to dashboard
3. Create discharge batch with custom name
4. Copy and share batch join link with patients
5. Monitor patient enrollments in batch view
6. Review patient check-ins and health status
7. Receive notifications for new patients and high-risk alerts

### Patient Flow (New User)
1. Receive batch join link from doctor
2. Open link in browser
3. Fill registration form
4. Select preferred language
5. Complete initial health checkup
6. Get assigned unique Patient Code
7. Access patient dashboard
8. Perform daily check-ins
9. View check-in history

### Patient Flow (Existing User)
1. Go to homepage
2. Click "Patient Access"
3. Select "Existing Patient"
4. Enter email and password
5. Login to dashboard
6. Continue with check-ins

## Technical Architecture

### Storage
- globalThis.users - All user accounts (doctors + patients)
- globalThis.batches - All discharge batches
- globalThis.checkinsStore - Patient check-in history (indexed by userId)
- globalThis.notificationsStore - Doctor notifications (indexed by doctorId)

### API Routes
- `/api/auth/login` - User login
- `/api/auth/register` - Doctor registration
- `/api/batches/create` - Create discharge batch
- `/api/batches/[batchId]` - Get batch details
- `/api/batches/join` - Patient joins batch
- `/api/doctors/[id]/batches` - Get doctor's batches
- `/api/doctors/[id]/patients` - Get doctor's patients
- `/api/checkins/create` - Create health check-in
- `/api/checkins/history` - Get patient check-in history

### Pages
- `/` - Home page with login options
- `/auth/login` - Doctor login
- `/auth/register` - Doctor registration
- `/join/[batchId]` - Patient batch join page
- `/patient/language` - Language selection
- `/patient/initial-checkup` - First-time health assessment
- `/patient/home` - Patient dashboard
- `/patient/checkin` - Daily health check-in
- `/doctor/dashboard` - Doctor main dashboard
- `/doctor/batch/[batchId]` - Batch details and patients
- `/doctor/patient/[id]` - Individual patient details

## Key Validations

1. **Email Uniqueness**: System prevents duplicate email registrations
2. **Batch Verification**: Join links are validated before registration
3. **Role-Based Access**: Doctors cannot access patient check-ins
4. **Auto-Redirect**: Already logged-in users redirect to appropriate dashboard
5. **Doctor ID Assignment**: Patients automatically linked to doctor through batch

## Demo Data

The system includes 2 demo batches:
- DEMO-CARDIAC-2024 (Cardiac Care Demo)
- DEMO-DIABETES-2024 (Diabetes Management Demo)

These help demonstrate the system functionality without requiring initial setup.

## Important Notes

- Patient registration is ONLY possible through batch join links
- Patients cannot manually enter doctor IDs
- Email addresses must be unique across all users
- Check-in history is stored per patient
- Risk levels automatically calculated from check-in responses
- Doctor receives notifications for new patients and risk alerts
