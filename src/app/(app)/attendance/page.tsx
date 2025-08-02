'use client';

import * as React from 'react';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { Calendar as CalendarIcon, Check, ChevronsUpDown } from 'lucide-react';
import { subjects, students as allStudents } from '@/lib/data';
import { Switch } from '@/components/ui/switch';
import { Label } from '@/components/ui/label';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar } from '@/components/ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { markAttendanceAction } from '@/actions/mark-attendance';
import { useToast } from '@/hooks/use-toast';

export default function AttendancePage() {
  const [date, setDate] = React.useState<Date | undefined>(new Date());
  const [selectedSubject, setSelectedSubject] = React.useState<string | undefined>(subjects[0]?.id);
  const [selectedTime, setSelectedTime] = React.useState<string>('10:00');
  const { toast } = useToast();

  const studentsForSubject = React.useMemo(() => {
    if (!selectedSubject) return [];
    return allStudents.filter(student => student.subjects.includes(selectedSubject));
  }, [selectedSubject]);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const studentIds = studentsForSubject.map((s) => s.id);
    const result = await markAttendanceAction(studentIds, formData);

    if (result.success) {
      toast({
        title: 'Success!',
        description: result.message,
      });
    } else if (result.error) {
       toast({
        title: 'Error!',
        description: result.error,
        variant: 'destructive',
      });
    }
  };

  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Mark Attendance</h1>
        <p className="text-muted-foreground">Select a date and subject to mark attendance.</p>
      </div>
      <Card>
        <form onSubmit={handleSubmit}>
        <CardHeader>
          <div className="flex flex-col md:flex-row gap-4">
            <div className="grid gap-2 flex-1">
                <Label>Date</Label>
                <Popover>
                    <PopoverTrigger asChild>
                    <Button
                        variant={'outline'}
                        className={cn(
                        'w-full justify-start text-left font-normal',
                        !date && 'text-muted-foreground'
                        )}
                    >
                        <CalendarIcon className="mr-2 h-4 w-4" />
                        {date ? format(date, 'PPP') : <span>Pick a date</span>}
                    </Button>
                    </PopoverTrigger>
                    <PopoverContent className="w-auto p-0">
                    <Calendar
                        mode="single"
                        selected={date}
                        onSelect={setDate}
                        initialFocus
                    />
                    </PopoverContent>
                </Popover>
                <input type="hidden" name="date" value={date?.toISOString()} />
            </div>
            <div className="grid gap-2 flex-1">
                <Label>Subject</Label>
                <Select name="subjectId" value={selectedSubject} onValueChange={setSelectedSubject}>
                    <SelectTrigger>
                        <SelectValue placeholder="Select a subject" />
                    </SelectTrigger>
                    <SelectContent>
                        {subjects.map(subject => (
                            <SelectItem key={subject.id} value={subject.id}>{subject.name}</SelectItem>
                        ))}
                    </SelectContent>
                </Select>
            </div>
             <div className="grid gap-2 flex-1">
                <Label>Time</Label>
                <Select name="time" value={selectedTime} onValueChange={setSelectedTime}>
                    <SelectTrigger>
                        <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                        <SelectItem value="09:00">09:00 AM</SelectItem>
                        <SelectItem value="10:00">10:00 AM</SelectItem>
                        <SelectItem value="11:00">11:00 AM</SelectItem>
                        <SelectItem value="14:00">02:00 PM</SelectItem>
                    </SelectContent>
                </Select>
            </div>
          </div>
        </CardHeader>
        <CardContent>
          {selectedSubject && date ? (
            <>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Student Name</TableHead>
                  <TableHead>Roll Number</TableHead>
                  <TableHead className="text-right">Status</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {studentsForSubject.map((student) => (
                  <TableRow key={student.id}>
                    <TableCell className="font-medium">{student.name}</TableCell>
                    <TableCell>{student.rollNumber}</TableCell>
                    <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                            <Label htmlFor={`attendance-${student.id}`} className="text-muted-foreground">Absent</Label>
                            <Switch name={`attendance-${student.id}`} id={`attendance-${student.id}`} defaultChecked />
                            <Label htmlFor={`attendance-${student.id}`}>Present</Label>
                        </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
            <div className="flex justify-end mt-6">
                <Button type="submit">Submit Attendance</Button>
            </div>
            </>
          ) : (
            <div className="text-center text-muted-foreground py-12">
                <p>Please select a date and subject to view students.</p>
            </div>
          )}
        </CardContent>
        </form>
      </Card>
    </div>
  );
}
