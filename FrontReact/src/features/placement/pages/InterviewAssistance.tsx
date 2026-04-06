import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function InterviewAssistance() {

  const { t } = useTranslation();

  const visibility = t('interview_assistance', { returnObjects: true }) as any;

  const allColumns = [
    { field: "interview_assistance_id", header: "Interview Assistance ID" },
    { field: "placement_id", header: "Placement ID" },
    { field: "interview_id", header: "Interview ID" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [interviewAssistanceData, setInterviewAssistanceData] = useState<any[]>([]);

  useEffect(() => {
    const fetchInterviewAssistance = async () => {
      try {
        const data = await getModelData("interview_assistance");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.interview_assistance_id   // required for DataTable
          }));

          setInterviewAssistanceData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching interview assistance:", error);
      }
    };

    fetchInterviewAssistance();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={interviewAssistanceData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setInterviewAssistanceData}
          headerTitle="Interview Assistance"
        />
      </div>
    </div>
  );
}
