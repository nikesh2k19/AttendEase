'use client';

import * as React from 'react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { AnomalyDetector } from '@/components/anomaly-detector';
import { Button } from '@/components/ui/button';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { FileDown } from 'lucide-react';
import { attendanceRecords, students, subjects } from '@/lib/data';

function MonthlyReport() {
    const [reportFor, setReportFor] = React.useState('student');
    const [month, setMonth] = React.useState('10');
    const [year, setYear] = React.useState('2023');

    const handleExport = () => {
        // In a real app, you'd likely fetch this data from an API based on filters
        const filteredRecords = attendanceRecords.filter(record => {
            const recordDate = new Date(record.date);
            return recordDate.getMonth() === parseInt(month, 10) - 1 && recordDate.getFullYear() === parseInt(year, 10);
        });

        if (filteredRecords.length === 0) {
            alert('No data available for the selected period.');
            return;
        }

        const headers = ['Student Name', 'Roll Number', 'Subject', 'Date', 'Time', 'Status'];
        const csvRows = [headers.join(',')];

        for (const record of filteredRecords) {
            const student = students.find(s => s.id === record.studentId);
            const subject = subjects.find(s => s.id === record.subjectId);
            const row = [
                student?.name || 'N/A',
                student?.rollNumber || 'N/A',
                subject?.name || 'N/A',
                record.date,
                record.time,
                record.status,
            ];
            csvRows.push(row.join(','));
        }

        const csvContent = csvRows.join('\n');
        const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
        const link = document.createElement('a');
        if (link.href) {
            URL.revokeObjectURL(link.href);
        }
        link.href = URL.createObjectURL(blob);
        link.download = `attendance_report_${year}_${month}.csv`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
    }

    return (
        <Card>
            <CardHeader>
                <CardTitle>Monthly Report</CardTitle>
                <CardDescription>Generate and export monthly attendance reports.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="grid gap-2">
                        <Label htmlFor="report-type">Report For</Label>
                        <Select value={reportFor} onValueChange={setReportFor}>
                            <SelectTrigger id="report-type">
                                <SelectValue placeholder="Select type" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="student">Student</SelectItem>
                                <SelectItem value="branch">Branch</SelectItem>
                                <SelectItem value="subject">Subject</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="month">Month</Label>
                        <Select value={month} onValueChange={setMonth}>
                            <SelectTrigger id="month">
                                <SelectValue placeholder="Select month" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="9">September</SelectItem>
                                <SelectItem value="10">October</SelectItem>
                                <SelectItem value="11">November</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                     <div className="grid gap-2">
                        <Label htmlFor="year">Year</Label>
                        <Select value={year} onValueChange={setYear}>
                            <SelectTrigger id="year">
                                <SelectValue placeholder="Select year" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="2023">2023</SelectItem>
                                <SelectItem value="2024">2024</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>
                </div>
                 <div className="flex justify-between items-end">
                    <Button>Generate Report</Button>
                    <Button variant="outline" onClick={handleExport}>
                        <FileDown className="mr-2 h-4 w-4" />
                        Export to Excel
                    </Button>
                </div>
            </CardContent>
        </Card>
    );
}

export default function ReportsPage() {
  return (
    <div className="flex flex-col gap-8">
      <div>
        <h1 className="text-3xl font-bold font-headline">Reports & Analysis</h1>
        <p className="text-muted-foreground">
          Generate reports and analyze attendance patterns.
        </p>
      </div>
      <Tabs defaultValue="monthly" className="w-full">
        <TabsList className="grid w-full grid-cols-2">
          <TabsTrigger value="monthly">Monthly Reports</TabsTrigger>
          <TabsTrigger value="anomaly">Anomaly Detection</TabsTrigger>
        </TabsList>
        <TabsContent value="monthly">
          <MonthlyReport />
        </TabsContent>
        <TabsContent value="anomaly">
          <Card>
            <CardHeader>
              <CardTitle>Attendance Anomaly Detection</CardTitle>
              <CardDescription>
                Use AI to identify unusual attendance patterns for individual students.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <AnomalyDetector />
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
