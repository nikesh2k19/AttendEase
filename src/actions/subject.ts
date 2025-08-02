'use server';

import { revalidatePath } from 'next/cache';
import { subjects } from '@/lib/data';

export async function addSubjectAction(formData: FormData) {
  const name = formData.get('name') as string;
  const branch = formData.get('branch') as string;

  if (!name || !branch) {
    return { error: 'Missing required fields.' };
  }

  const newSubject = {
    id: `subj-${Date.now()}`,
    name,
    branch,
  };

  subjects.push(newSubject);

  revalidatePath('/(app)/subjects');

  return { success: true, message: 'Subject added successfully!' };
}
