export interface Subject {
  id: string;
  name: string;
  branch: string;
}

export interface Student {
  id: string;
  name: string;
  rollNumber: string;
  branch: string;
  subjects: string[]; // Array of subject IDs
}

export interface AttendanceRecord {
  studentId: string;
  subjectId: string;
  date: string; // YYYY-MM-DD
  status: 'Present' | 'Absent';
  time: string; // HH:mm
}
