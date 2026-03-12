import { useState } from "react";
import DataTable from "./../../../shared/components/DataTable";

export default function Training() {
  const columns = [
    { field: "courseName", header: "Course Name" },
    { field: "instructor", header: "Instructor" },
    { field: "startDate", header: "Start Date" },
    { field: "endDate", header: "End Date" },
    { field: "status", header: "Status" },
  ];

  const [trainingsData, setTrainingsData] = useState([
    { id: "1", courseName: "Advanced React", instructor: "John Doe", startDate: "2024-11-01", endDate: "2024-12-15", status: "Ongoing" },
    { id: "2", courseName: "Node.js Basics", instructor: "Jane Smith", startDate: "2024-10-15", endDate: "2024-11-20", status: "Completed" },
    { id: "3", courseName: "Python for Data Science", instructor: "Robert Brown", startDate: "2025-01-10", endDate: "2025-03-01", status: "Upcoming" },
    { id: "4", courseName: "System Design Prep", instructor: "Emily White", startDate: "2024-12-05", endDate: "2024-12-25", status: "Upcoming" },
    { id: "5", courseName: "DSA Bootcamp", instructor: "Michael Green", startDate: "2024-09-01", endDate: "2024-10-31", status: "Completed" },
  ]);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={trainingsData}
          columns={columns}
          onDataChange={setTrainingsData}
          headerTitle="Training"
        />
      </div>
    </div>
  );
}
