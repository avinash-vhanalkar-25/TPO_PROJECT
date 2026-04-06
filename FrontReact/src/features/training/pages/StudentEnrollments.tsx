import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function StudentEnrollments() {

  const { t } = useTranslation();

  const visibility = t('student_enrollments', { returnObjects: true }) as any;

  const allColumns = [
    { field: "enrollment_id", header: "Enrollment ID" },
    { field: "student_id", header: "Student ID" },
    { field: "batch_id", header: "Batch ID" },
    { field: "admission_date", header: "Admission Date" },
    { field: "is_active", header: "Is Active" },
    { field: "placement_status", header: "Placement Status" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [studentEnrollmentsData, setStudentEnrollmentsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchStudentEnrollments = async () => {
      try {
        const data = await getModelData("student_enrollments");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.enrollment_id   // required for DataTable
          }));

          setStudentEnrollmentsData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching student enrollments:", error);
      }
    };

    fetchStudentEnrollments();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={studentEnrollmentsData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setStudentEnrollmentsData}
          headerTitle="Student Enrollments"
        />
      </div>
    </div>
  );
}
