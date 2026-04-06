import { useState, useEffect } from "react";
import { useTranslation } from "react-i18next";
import DataTable from "./../../../shared/components/DataTable";
import { getModelData } from "../../../services/api";

export default function JobPostings() {

  const { t } = useTranslation();

  const visibility = t('job_postings', { returnObjects: true }) as any;

  const allColumns = [
    { field: "job_posting_id", header: "Job Posting ID" },
    { field: "company_name", header: "Company Name" },
    { field: "job_title", header: "Job Title" },
    { field: "job_type", header: "Job Type" },
    { field: "job_location", header: "Job Location" },
   { field: "work_mode", header: "Work Mode" },
    { field: "min_package", header: "Min Package" },
    { field: "max_package", header: "Max Package" },
    { field: "status", header: "Status" },
    { field: "posted_date", header: "Posted Date" },
    { field: "application_deadline", header: "Application Deadline" },
    
    
    
  ];

  const columns = allColumns.filter(
    col => visibility?.[col.field] !== false
  );

  const [jobPostingsData, setJobPostingsData] = useState<any[]>([]);

  useEffect(() => {
    const fetchJobPostings = async () => {
      try {
        const data = await getModelData("job_postings");

        if (data && data.status) {
          const formattedData = data.data.map((item: any) => ({
            ...item,
            id: item.job_posting_id   // required for DataTable
          }));

          setJobPostingsData(formattedData);
        }

      } catch (error) {
        console.error("Error fetching job postings:", error);
      }
    };

    fetchJobPostings();
  }, []);

  return (
    <div className="p-2">
      <div className="mt-4">
        <DataTable
          data={jobPostingsData}
          columns={columns}
          allColumns={allColumns}
          onDataChange={setJobPostingsData}
          headerTitle="Job Postings"
        />
      </div>
    </div>
  );
}
