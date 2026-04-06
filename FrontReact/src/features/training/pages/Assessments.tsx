import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function Assessments() {

  const { t } = useTranslation();

  const visibility = t('assessments', { returnObjects: true }) as any;

  const allColumns = [
    { field: "assessment_id", header: "Assessment ID" },
    { field: "batch_id", header: "Batch ID" },
    { field: "assessment_name", header: "Assessment Name" },
    { field: "assessment_type", header: "Assessment Type" },
    { field: "total_marks", header: "Total Marks" },
    { field: "start_date", header: "Start Date" },
    { field: "end_date", header: "End Date" },
    { field: "assessment_file_url", header: "Assessment File URL" },
    { field: "user_id", header: "User ID" },
    { field: "created_at", header: "Created At" },
    { field: "updated_at", header: "Updated At" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [assessmentsData, setAssessmentsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchAssessments = async () => {
      try {
        const data = await getModelData("assessments");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.assessment_id   // required for DataTable
          }));

          setAssessmentsData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching assessments:", error);
      }
    };

    fetchAssessments();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={assessmentsData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setAssessmentsData}
          headerTitle="Assessments"
        />
      </div>
    </div>
  );
}
