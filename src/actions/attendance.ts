'use server';

import { attendanceAnomalyDetection } from '@/ai/flows/attendance-anomaly-detection';
import { students, attendanceRecords as allAttendanceRecords } from '@/lib/data';

export async function detectAnomalyAction(formData: FormData) {
  const studentId = formData.get('studentId') as string;

  if (!studentId) {
    return { error: 'Student ID is required.' };
  }

  const student = students.find((s) => s.id === studentId);
  if (!student) {
    return { error: 'Student not found.' };
  }

  const studentAttendanceRecords = allAttendanceRecords
    .filter((r) => r.studentId === studentId)
    .map((r) => ({
      date: r.date,
      status: r.status,
    }));

  if (studentAttendanceRecords.length < 5) {
    return {
      hasAnomaly: false,
      anomalyDescription: 'Not enough attendance data to perform analysis.',
    };
  }

  try {
    const result = await attendanceAnomalyDetection({
      studentId: studentId,
      attendanceRecords: studentAttendanceRecords,
    });
    return result;
  } catch (e) {
    console.error(e);
    return { error: 'Failed to analyze attendance data.' };
  }
}
