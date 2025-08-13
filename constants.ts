// Global constants for HealthSync app

export const HOSPITALS = [
  "City General Hospital",
  "Metro Medical Center",
  "Sunrise Clinic",
  "Green Valley Hospital",
];

export const DEPARTMENTS = [
  "Cardiology",
  "Neurology",
  "Pediatrics",
  "Orthopedics",
  "General Medicine",
];

export const ROLES = ["Patient", "Doctor", "Nurse"];

export const SIGNUP_LABELS = {
  firstName: "First Name",
  lastName: "Last Name",
  email: "Email",
  password: "Password",
  confirmPassword: "Confirm Password",
  dob: "Date of Birth",
  gender: "Gender",
  address: "Address",
  emergencyContact: "Emergency Contact (optional)",
  hospital: "Hospital Name",
  hospitalId: "Hospital ID",
  department: "Department",
  role: "Role",
};

export const GENDERS = ["Male", "Female", "Other"];

// Dashboard-specific constants
export const DASHBOARD_CARDS = {
  Patient: [
    'View your own reports and health data',
    'Accept/reject view requests from doctors',
    'Manage emergency contacts',
  ],
  Doctor: [
    'Request access to patient reports',
    'View reports for assigned patients',
    'Collaborate with nurses',
  ],
  Nurse: [
    'Assist doctors and patients',
    'Manage care schedules',
    'Coordinate with hospital staff',
  ],
};

export const DASHBOARD_DESCRIPTIONS = {
  Patient: `As a patient, you can securely view and manage your health records, track your medical history, and control who can access your data. Stay informed about your treatments and interact with your healthcare team for a seamless experience.`,
  Doctor: `As a doctor, you can request access to patient reports, review medical histories, and collaborate with nurses and hospital staff. Streamline your workflow and deliver better care with HealthSync's unified dashboard.`,
  Nurse: `As a nurse, you can assist doctors, manage care schedules, and coordinate with hospital staff to ensure patients receive timely and effective care. HealthSync keeps you organized and connected to your team.`
};

export const DASHBOARD_GET_STARTED_ROUTES = {
  Patient: '/profile',
  Doctor: '/doctor/patient-reports',
  Nurse: '/profile', // or another relevant route
};
