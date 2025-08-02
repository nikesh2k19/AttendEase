'use client';

import * as React from 'react';
import { useFormState, useFormStatus } from 'react-dom';
import { detectAnomalyAction } from '@/actions/attendance';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { students } from '@/lib/data';
import { Label } from './ui/label';
import { AlertCircle, CheckCircle, Bot } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from './ui/alert';

const initialState = {
  hasAnomaly: undefined,
  anomalyDescription: '',
  error: undefined,
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <Button type="submit" disabled={pending}>
      {pending ? (
        <>
          <Bot className="mr-2 h-4 w-4 animate-spin" />
          Analyzing...
        </>
      ) : (
        <>
        <Bot className="mr-2 h-4 w-4" />
        Analyze Attendance
        </>
      )}
    </Button>
  );
}

export function AnomalyDetector() {
  const [state, formAction] = useFormState(detectAnomalyAction, initialState);

  return (
    <form action={formAction} className="space-y-6">
      <div className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="student-select">Select Student</Label>
          <Select name="studentId" required>
            <SelectTrigger id="student-select">
              <SelectValue placeholder="Select a student to analyze" />
            </SelectTrigger>
            <SelectContent>
              {students.map((student) => (
                <SelectItem key={student.id} value={student.id}>
                  {student.name} ({student.rollNumber})
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
      </div>
      <SubmitButton />

      {state.error && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Error</AlertTitle>
          <AlertDescription>{state.error}</AlertDescription>
        </Alert>
      )}
      
      {state.hasAnomaly === true && (
        <Alert variant="destructive">
          <AlertCircle className="h-4 w-4" />
          <AlertTitle>Anomaly Detected</AlertTitle>
          <AlertDescription>{state.anomalyDescription}</AlertDescription>
        </Alert>
      )}

      {state.hasAnomaly === false && (
        <Alert>
          <CheckCircle className="h-4 w-4" />
          <AlertTitle>No Anomaly Detected</AlertTitle>
          <AlertDescription>
            {state.anomalyDescription || "The student's attendance pattern appears normal."}
          </AlertDescription>
        </Alert>
      )}
    </form>
  );
}
