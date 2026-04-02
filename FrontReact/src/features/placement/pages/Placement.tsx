import { useState } from "react";
import DataTable from "./../../../shared/components/DataTable";

export default function Placement() {
  const columns = [
    { field: "companyName", header: "Company Name" },
    { field: "role", header: "Role" },
    { field: "package", header: "Package (LPA)" },
    { field: "driveDate", header: "Drive Date" },
    { field: "status", header: "Status" },
  ];

  const [placementsData, setPlacementsData] = useState([
    { id: "1", companyName: "TechNova Solutions", role: "Software Engineer", package: "8.5", driveDate: "2024-10-15", status: "Scheduled" },
    { id: "2", companyName: "Global Finance Inc.", role: "Data Analyst", package: "7.0", driveDate: "2024-10-18", status: "Completed" },
    { id: "3", companyName: "CloudWorks", role: "DevOps Engineer", package: "12.0", driveDate: "2024-10-20", status: "Ongoing" },
    { id: "4", companyName: "Apex Innovations", role: "Frontend Developer", package: "6.5", driveDate: "2024-10-22", status: "Scheduled" },
    { id: "5", companyName: "Nexus Systems", role: "Backend Developer", package: "10.0", driveDate: "2024-10-25", status: "Upcoming" },
  ]);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={placementsData}
          columns={columns}
          onDataChange={setPlacementsData}
          headerTitle="Placement"
        />
      </div>
    </div>
  );
}
