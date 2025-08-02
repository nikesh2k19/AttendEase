import type { Student, Subject, AttendanceRecord } from '@/lib/types';

export const subjects: Subject[] = [
  { id: 'subj-1', name: 'Mathematics', branch: 'CSE' },
  { id: 'subj-2', name: 'Physics', branch: 'CSE' },
  { id: 'subj-3', name: 'Computer Networks', branch: 'CSE' },
  { id: 'subj-4', name: 'Data Structures', branch: 'CSE' },
  { id: 'subj-5', name: 'Thermodynamics', branch: 'MECH' },
  { id: 'subj-6', name: 'Fluid Mechanics', branch: 'MECH' },
];

export const students: Student[] = [
  { id: 'stu-1', name: 'Alice Johnson', rollNumber: 'CSE101', branch: 'CSE', subjects: ['subj-1', 'subj-3', 'subj-4'] },
  { id: 'stu-2', name: 'Bob Smith', rollNumber: 'CSE102', branch: 'CSE', subjects: ['subj-1', 'subj-2', 'subj-3'] },
  { id: 'stu-3', name: 'Charlie Brown', rollNumber: 'MECH201', branch: 'MECH', subjects: ['subj-5', 'subj-6'] },
  { id: 'stu-4', name: 'Diana Prince', rollNumber: 'CSE103', branch: 'CSE', subjects: ['subj-2', 'subj-4'] },
  { id: 'stu-5', name: 'Ethan Hunt', rollNumber: 'MECH202', branch: 'MECH', subjects: ['subj-1', 'subj-5'] },
];

export const attendanceRecords: AttendanceRecord[] = [
  // Alice's attendance
  { studentId: 'stu-1', subjectId: 'subj-1', date: '2023-10-01', status: 'Present', time: '10:00' },
  { studentId: 'stu-1', subjectId: 'subj-3', date: '2023-10-01', status: 'Present', time: '11:00' },
  { studentId: 'stu-1', subjectId: 'subj-1', date: '2023-10-02', status: 'Present', time: '10:00' },
  { studentId: 'stu-1', subjectId: 'subj-3', date: '2023-10-02', status: 'Absent', time: '11:00' },
  { studentId: 'stu-1', subjectId: 'subj-1', date: '2023-10-03', status: 'Present', time: '10:00' },
  { studentId: 'stu-1', subjectId: 'subj-4', date: '2023-10-03', status: 'Present', time: '14:00' },

  // Bob's attendance (includes anomaly)
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-01', status: 'Present', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-02', status: 'Present', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-03', status: 'Present', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-04', status: 'Present', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-05', status: 'Present', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-06', status: 'Present', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-09', status: 'Absent', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-10', status: 'Absent', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-11', status: 'Absent', time: '10:00' },
  { studentId: 'stu-2', subjectId: 'subj-1', date: '2023-10-12', status: 'Absent', time: '10:00' },
  
  // Charlie's attendance
  { studentId: 'stu-3', subjectId: 'subj-5', date: '2023-10-01', status: 'Present', time: '09:00' },
  { studentId: 'stu-3', subjectId: 'subj-6', date: '2023-10-02', status: 'Present', time: '09:00' },
];
