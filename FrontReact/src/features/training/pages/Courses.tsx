import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function Courses() {

  const { t } = useTranslation();

  const visibility = t('courses', { returnObjects: true }) as any;

  const allColumns = [
    { field: "course_id", header: "Course ID" },
    { field: "course_name", header: "Course Name" },
    { field: "description", header: "Description" },
    { field: "duration_months", header: "Duration (Months)" },
    { field: "mode", header: "Mode" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [coursesData, setCoursesData] = useState<any[]>([]);

  useEffect(() => {
    const fetchCourses = async () => {
      try {
        const data = await getModelData("courses");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.course_id   // required for DataTable
          }));

          setCoursesData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching courses:", error);
      }
    };

    fetchCourses();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={coursesData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setCoursesData}
          headerTitle="Courses"
        />
      </div>
    </div>
  );
}
