import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function Attendance() {

  const { t } = useTranslation();

  const visibility = t('attendance', { returnObjects: true }) as any;

  const allColumns = [
    { field: "attendance_id", header: "Attendance ID" },
    { field: "batch_id", header: "Batch ID" },
    { field: "student_name", header: "Student Name" },
    { field: "course_name", header: "Course Name" },
    { field: "attendance_date", header: "Attendance Date" },
    { field: "check_in_time", header: "Check In Time" },
    { field: "check_out_time", header: "Check Out Time" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [attendanceData, setAttendanceData] = useState<any[]>([]);

  useEffect(() => {
    const fetchAttendance = async () => {
      try {
        const data = await getModelData("attendance");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.attendance_id   // required for DataTable
          }));

          setAttendanceData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching attendance:", error);
      }
    };

    fetchAttendance();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={attendanceData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setAttendanceData}
          headerTitle="Attendance"
        />
      </div>
    </div>
  );
}
