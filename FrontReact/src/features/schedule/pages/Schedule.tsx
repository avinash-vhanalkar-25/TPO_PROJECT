import { useState } from "react";
import DataTable from "./../../../shared/components/DataTable";

export default function Schedule() {
  const columns = [
    { field: "eventName", header: "Event Name" },
    { field: "eventType", header: "Event Type" },
    { field: "date", header: "Date" },
    { field: "time", header: "Time" },
    { field: "venue", header: "Venue" },
  ];

  const [scheduleData, setScheduleData] = useState([
    { id: "1", eventName: "TCS Pre-Placement Talk", eventType: "Placement", date: "2024-10-14", time: "10:00 AM", venue: "Main Auditorium" },
    { id: "2", eventName: "Node.js Workshop", eventType: "Training", date: "2024-10-15", time: "02:00 PM", venue: "Lab 3" },
    { id: "3", eventName: "Aptitude Test Round 1", eventType: "Evaluation", date: "2024-10-18", time: "09:00 AM", venue: "Exam Hall A" },
    { id: "4", eventName: "Resume Review Session", eventType: "Workshop", date: "2024-10-20", time: "11:30 AM", venue: "Seminar Room" },
    { id: "5", eventName: "Mock Interview Series", eventType: "Training", date: "2024-10-25", time: "10:00 AM", venue: "Conference Room" },
  ]);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={scheduleData}
          columns={columns}
          onDataChange={setScheduleData}
          headerTitle="Schedule"
        />
      </div>
    </div>
  );
}
