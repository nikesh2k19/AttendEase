'use server';

import { revalidatePath } from 'next/cache';
import { attendanceRecords } from '@/lib/data';
import type { AttendanceRecord } from '@/lib/types';

export async function markAttendanceAction(
  studentIds: string[],
  formData: FormData
) {
  const date = formData.get('date') as string;
  const subjectId = formData.get('subjectId') as string;
  const time = formData.get('time') as string;

  if (!date || !subjectId || !time || studentIds.length === 0) {
    return { error: 'Missing required fields.' };
  }

  const newRecords: AttendanceRecord[] = [];

  for (const studentId of studentIds) {
    const status =
      formData.get(`attendance-${studentId}`) === 'on' ? 'Present' : 'Absent';

    // Remove existing record for the same student, subject, date, and time to avoid duplicates
    const existingIndex = attendanceRecords.findIndex(
      (record) =>
        record.studentId === studentId &&
        record.subjectId === subjectId &&
        record.date === date &&
        record.time === time
    );

    if (existingIndex !== -1) {
      attendanceRecords.splice(existingIndex, 1);
    }

    newRecords.push({
      studentId,
      subjectId,
      date: new Date(date).toISOString().split('T')[0],
      status,
      time,
    });
  }

  // Add the new or updated records
  attendanceRecords.push(...newRecords);

  // In a real app, you would save this to a database.

  revalidatePath('/(app)/attendance');
  revalidatePath('/(app)'); // for dashboard updates

  return { success: true, message: 'Attendance submitted successfully!' };
}
