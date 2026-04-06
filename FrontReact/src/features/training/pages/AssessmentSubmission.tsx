import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function AssessmentSubmission() {

  const { t } = useTranslation();

  const visibility = t('assessment_submission', { returnObjects: true }) as any;

  const allColumns = [
    { field: "submission_id", header: "Submission ID" },
    { field: "assessment_id", header: "Assessment ID" },
    { field: "enrollment_id", header: "Enrollment ID" },
    { field: "submission_file_url", header: "Submission File URL" },
    { field: "review_status", header: "Review Status" },
    { field: "feedback", header: "Feedback" },
    { field: "reviewed_by", header: "Reviewed By" },
    { field: "created_at", header: "Created At" },
    { field: "updated_at", header: "Updated At" }
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [assessmentSubmissionData, setAssessmentSubmissionData] = useState<any[]>([]);

  useEffect(() => {
    const fetchAssessmentSubmission = async () => {
      try {
        const data = await getModelData("assessment_submission");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.submission_id   // required for DataTable
          }));

          setAssessmentSubmissionData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching assessment submission:", error);
      }
    };

    fetchAssessmentSubmission();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={assessmentSubmissionData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setAssessmentSubmissionData}
          headerTitle="Assessment Submission"
        />
      </div>
    </div>
  );
}