'use server';

import { revalidatePath } from 'next/cache';
import { students } from '@/lib/data';

export async function addStudentAction(formData: FormData) {
  const name = formData.get('name') as string;
  const rollNumber = formData.get('rollNumber') as string;
  const branch = formData.get('branch') as string;
  const subjects = formData.getAll('subjects') as string[];

  if (!name || !rollNumber || !branch || !subjects) {
    return { error: 'Missing required fields.' };
  }

  const newStudent = {
    id: `stu-${Date.now()}`,
    name,
    rollNumber,
    branch,
    subjects,
  };

  students.push(newStudent);

  revalidatePath('/(app)/students');

  return { success: true, message: 'Student added successfully!' };
}
