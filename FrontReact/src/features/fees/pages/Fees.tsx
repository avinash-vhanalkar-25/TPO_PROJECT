import { useState } from "react";
import DataTable from "./../../../shared/components/DataTable";

export default function Fees() {
  const columns = [
    { field: "studentName", header: "Student Name" },
    { field: "rollNumber", header: "Roll Number" },
    { field: "feeType", header: "Fee Type" },
    { field: "amount", header: "Amount (INR)" },
    { field: "paymentDate", header: "Payment Date" },
    { field: "status", header: "Status" },
  ];

  const [feesData, setFeesData] = useState([
    { id: "1", studentName: "Rahul Sharma", rollNumber: "CS-2021-001", feeType: "Tuition", amount: "75000", paymentDate: "2024-07-15", status: "Paid" },
    { id: "2", studentName: "Priya Patel", rollNumber: "IT-2021-042", feeType: "Hostel", amount: "45000", paymentDate: "2024-08-01", status: "Pending" },
    { id: "3", studentName: "Amit Kumar", rollNumber: "EC-2021-015", feeType: "Tuition", amount: "75000", paymentDate: "2024-07-20", status: "Paid" },
    { id: "4", studentName: "Neha Singh", rollNumber: "CS-2021-088", feeType: "Transport", amount: "15000", paymentDate: "2024-09-05", status: "Overdue" },
    { id: "5", studentName: "Vikram Reddy", rollNumber: "ME-2021-055", feeType: "Tuition", amount: "75000", paymentDate: "2024-07-22", status: "Paid" },
  ]);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={feesData}
          columns={columns}
          onDataChange={setFeesData}
          headerTitle="Fees"
        />
      </div>
    </div>
  );
}
